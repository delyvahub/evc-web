const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { loadEnv, getSupabaseConfig, getResendConfig } = require('./lib/env');
const { getEcosystemConfig, buildSuiteCorsHeaders } = require('./lib/ecosystem');
const { deliverContactSubmission, deliverNewsletterSubmission, fetchSharedProjects } = require('./lib/integrations');

const ROOT_DIR = path.resolve(__dirname);
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');

// Load shared EVC .env (Supabase + Resend) without overriding explicit process env vars
loadEnv(ROOT_DIR);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8'
};

const COMPRESSIBLE_EXTS = new Set([
  '.html', '.css', '.js', '.mjs', '.json', '.svg', '.xml', '.txt', '.webmanifest'
]);

const IMMUTABLE_PREFIXES = ['/images/', '/assets/', '/sites/'];

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self)',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups'
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024;

function isInsideDir(baseDir, targetPath) {
  const resolved = path.resolve(targetPath);
  const rel = path.relative(baseDir, resolved);
  return rel !== '' && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function getAllowedHtmlPages() {
  const pages = new Set();
  for (const entry of fs.readdirSync(ROOT_DIR, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.html')) {
      pages.add(entry.name);
    }
  }
  return pages;
}

function normalizeRouteSlug(lookupPath) {
  const cleaned = lookupPath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleaned) return 'index';
  if (cleaned.includes('/') || cleaned.includes('\\') || cleaned.includes('..') || cleaned.startsWith('.')) {
    return null;
  }
  return cleaned.endsWith('.html') ? cleaned.slice(0, -5) : cleaned;
}

function readRequestBody(req, maxBytes = MAX_BODY_BYTES) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(Object.assign(new Error('Payload Too Large'), { statusCode: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function parseBody(raw, contentType = '') {
  const ct = contentType.toLowerCase();
  if (ct.includes('application/json')) {
    return JSON.parse(raw || '{}');
  }
  if (ct.includes('application/x-www-form-urlencoded')) {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
  if (ct.includes('multipart/form-data')) {
    const boundaryMatch = contentType.match(/boundary=([^;]+)/i);
    if (!boundaryMatch) return {};
    const boundary = boundaryMatch[1].trim().replace(/^"|"$/g, '');
    const result = {};
    const parts = raw.split(`--${boundary}`);
    for (const part of parts) {
      const nameMatch = part.match(/name="([^"]+)"/i);
      if (!nameMatch) continue;
      const splitIdx = part.indexOf('\r\n\r\n');
      if (splitIdx === -1) continue;
      const val = part.slice(splitIdx + 4).replace(/\r\n$/, '');
      result[nameMatch[1]] = val;
    }
    return result;
  }
  // Fallback: try JSON, then urlencoded
  try {
    return JSON.parse(raw || '{}');
  } catch {
    return Object.fromEntries(new URLSearchParams(raw).entries());
  }
}

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders
  });
  res.end(body);
}

function createSubmissionStore(dataDir) {
  const memory = { contacts: [], newsletters: [] };
  const filePath = dataDir ? path.join(dataDir, 'submissions.json') : null;

  function load() {
    if (!filePath) return memory;
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        return {
          contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
          newsletters: Array.isArray(parsed.newsletters) ? parsed.newsletters : []
        };
      }
    } catch {
      // Fall back to empty store on corrupt file
    }
    return { contacts: [], newsletters: [] };
  }

  function save(store) {
    if (!filePath) return;
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf8');
  }

  return {
    addContact(entry) {
      const store = load();
      store.contacts.push(entry);
      if (!filePath) memory.contacts = store.contacts;
      else save(store);
      return entry;
    },
    addNewsletter(entry) {
      const store = load();
      const exists = store.newsletters.some((x) => x.email.toLowerCase() === entry.email.toLowerCase());
      if (!exists) {
        store.newsletters.push(entry);
        if (!filePath) memory.newsletters = store.newsletters;
        else save(store);
      }
      return { entry, duplicate: exists };
    },
    getAll() {
      return load();
    }
  };
}

function createAppServer(options = {}) {
  const allowedHtml = getAllowedHtmlPages();
  const env = options.env || process.env;
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const dataDir = options.dataDir !== undefined ? options.dataDir : env.EVC_DATA_DIR || '';
  const store = createSubmissionStore(dataDir);

  function getCacheControl(reqPath, ext) {
    if (ext === '.html' || ext === '.xml' || ext === '.txt' || ext === '.json') {
      return 'public, max-age=0, must-revalidate';
    }
    if (IMMUTABLE_PREFIXES.some((p) => reqPath.startsWith(p))) {
      return 'public, max-age=31536000, immutable';
    }
    return 'public, max-age=3600';
  }

  function detectMime(filePath, ext) {
    if (ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.webp' || ext === '.gif' || ext === '.ico') {
      try {
        const fd = fs.openSync(filePath, 'r');
        const header = Buffer.alloc(12);
        const bytesRead = fs.readSync(fd, header, 0, 12, 0);
        fs.closeSync(fd);
        if (bytesRead >= 4) {
          if (header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4E && header[3] === 0x47) return 'image/png';
          if (header[0] === 0xFF && header[1] === 0xD8 && header[2] === 0xFF) return 'image/jpeg';
          if (bytesRead >= 12 && header.slice(0, 4).toString('ascii') === 'RIFF' && header.slice(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
          if (header.slice(0, 3).toString('ascii') === 'GIF') return 'image/gif';
        }
      } catch (_) {}
    }
    return MIME_TYPES[ext] || 'application/octet-stream';
  }

  function serveFile(req, res, filePath, reqPath, statusCode = 200) {
    const ext = path.extname(filePath).toLowerCase();
    const mime = detectMime(filePath, ext);
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const shouldGzip = COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/i.test(acceptEncoding);

    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': mime,
      'Cache-Control': statusCode === 404 ? 'no-store' : getCacheControl(reqPath, ext),
      ...(statusCode === 404 ? { 'X-Robots-Tag': 'noindex, nofollow' } : {})
    };
    if (shouldGzip) {
      headers['Content-Encoding'] = 'gzip';
      headers['Vary'] = 'Accept-Encoding';
    }

    if (req.method === 'HEAD') {
      res.writeHead(statusCode, headers);
      return res.end();
    }

    const stream = fs.createReadStream(filePath);
    stream.on('open', () => {
      res.writeHead(statusCode, headers);
      if (shouldGzip) {
        const gzip = zlib.createGzip();
        gzip.on('error', () => res.end());
        stream.pipe(gzip).pipe(res);
      } else {
        stream.pipe(res);
      }
    });
    stream.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
      }
    });
    res.on('close', () => {
      stream.destroy();
    });
  }

  function serve404(req, res) {
    const notFoundPath = path.join(ROOT_DIR, '404.html');
    if (fs.existsSync(notFoundPath)) {
      return serveFile(req, res, notFoundPath, '/404.html', 404);
    }
    res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }

  const server = http.createServer(async (req, res) => {
    req.on('error', (err) => console.error('Req error:', err.message));
    res.on('error', (err) => console.error('Res error:', err.message));

    const method = (req.method || 'GET').toUpperCase();
    const rawUrl = (req.url || '/').split('?')[0];

    let reqPath;
    try {
      reqPath = decodeURIComponent(rawUrl);
    } catch {
      res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('400 Bad Request');
    }

    // Reject null bytes and obvious traversal attempts
    if (reqPath.includes('\0') || reqPath.includes('\\')) {
      res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('400 Bad Request');
    }

    // API endpoints (shared across EVC Web, Client Portal, ERP, Marketplace)
    const corsHeaders = reqPath.startsWith('/api/') ? buildSuiteCorsHeaders(req, env) : {};

    if (reqPath === '/api/health') {
      if (method === 'OPTIONS') {
        res.writeHead(204, { ...SECURITY_HEADERS, ...corsHeaders });
        return res.end();
      }
      if (method !== 'GET' && method !== 'HEAD') {
        return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' }, { ...corsHeaders, Allow: 'GET, HEAD, OPTIONS' });
      }
      if (method === 'HEAD') {
        res.writeHead(200, { ...SECURITY_HEADERS, ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
        return res.end();
      }
      const supa = getSupabaseConfig(env);
      const resend = getResendConfig(env);
      return sendJson(res, 200, {
        ok: true,
        status: 'healthy',
        uptime: Math.round(process.uptime()),
        integrations: {
          supabaseConfigured: supa.configured,
          resendConfigured: resend.configured
        },
        timestamp: new Date().toISOString()
      }, corsHeaders);
    }

    if (reqPath === '/api/ecosystem') {
      if (method === 'OPTIONS') {
        res.writeHead(204, { ...SECURITY_HEADERS, ...corsHeaders });
        return res.end();
      }
      if (method !== 'GET' && method !== 'HEAD') {
        return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' }, { ...corsHeaders, Allow: 'GET, HEAD, OPTIONS' });
      }
      if (method === 'HEAD') {
        res.writeHead(200, { ...SECURITY_HEADERS, ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
        return res.end();
      }
      return sendJson(res, 200, { ok: true, ...getEcosystemConfig(env) }, corsHeaders);
    }

    if (reqPath === '/api/projects') {
      if (method === 'OPTIONS') {
        res.writeHead(204, { ...SECURITY_HEADERS, ...corsHeaders });
        return res.end();
      }
      if (method !== 'GET' && method !== 'HEAD') {
        return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' }, { ...corsHeaders, Allow: 'GET, HEAD, OPTIONS' });
      }
      if (method === 'HEAD') {
        res.writeHead(200, { ...SECURITY_HEADERS, ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' });
        return res.end();
      }
      const catalog = await fetchSharedProjects({ env, fetchImpl });
      return sendJson(res, 200, { ok: true, ...catalog }, corsHeaders);
    }

    if (reqPath === '/api/contact' || reqPath === '/api/newsletter') {
      if (method === 'OPTIONS') {
        res.writeHead(204, {
          ...SECURITY_HEADERS,
          ...corsHeaders,
          Allow: 'POST, OPTIONS'
        });
        return res.end();
      }
      if (method !== 'POST') {
        return sendJson(res, 405, { ok: false, error: 'Method Not Allowed' }, { ...corsHeaders, Allow: 'POST, OPTIONS' });
      }
      try {
        const rawBody = await readRequestBody(req);
        const data = parseBody(rawBody, req.headers['content-type'] || '');
        const source = String(data.source || req.headers['x-evc-source'] || 'evc-web').trim().slice(0, 50) || 'evc-web';

        if (reqPath === '/api/contact') {
          const name = String(data.Name || data.name || '').trim();
          const email = String(data.Email || data.email || '').trim();
          const message = String(data.Message || data.message || '').trim();
          const projectSlug = String(data.projectSlug || data.project_slug || '').trim().slice(0, 100);

          if (!email || !EMAIL_RE.test(email)) {
            return sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' }, corsHeaders);
          }
          if (!name && !message) {
            return sendJson(res, 400, { ok: false, error: 'Please provide your name or message.' }, corsHeaders);
          }

          const record = store.addContact({
            id: `contact_${Date.now()}`,
            name: name.slice(0, 200),
            email: email.slice(0, 254),
            message: message.slice(0, 5000),
            source,
            ...(projectSlug ? { projectSlug } : {}),
            receivedAt: new Date().toISOString()
          });
          const delivery = await deliverContactSubmission(record, { env, fetchImpl });
          return sendJson(res, 200, {
            ok: true,
            id: record.id,
            delivery: {
              supabase: Boolean(delivery.supabase?.ok),
              resend: Boolean(delivery.resend?.ok)
            },
            message: 'Thank you for contacting EVC.'
          }, corsHeaders);
        }

        if (reqPath === '/api/newsletter') {
          const email = String(data.email || data.Email || '').trim();
          const userGroup = String(data.userGroup || '').trim();

          if (!email || !EMAIL_RE.test(email)) {
            return sendJson(res, 400, { ok: false, error: 'Please provide a valid email address.' }, corsHeaders);
          }

          const { entry, duplicate } = store.addNewsletter({
            id: `sub_${Date.now()}`,
            email: email.slice(0, 254),
            userGroup: userGroup.slice(0, 100),
            source,
            subscribedAt: new Date().toISOString()
          });
          const delivery = await deliverNewsletterSubmission(entry, duplicate, { env, fetchImpl });
          return sendJson(res, 200, {
            ok: true,
            id: entry.id,
            duplicate,
            delivery: {
              supabase: Boolean(delivery.supabase?.ok),
              resend: Boolean(delivery.resend?.ok)
            },
            message: 'Confirmed! You are now subscribed to EVC updates.'
          }, corsHeaders);
        }
      } catch (err) {
        const code = err.statusCode || 400;
        return sendJson(res, code, { ok: false, error: code === 413 ? 'Payload Too Large' : 'Invalid request body.' }, corsHeaders);
      }
    }

    if (method !== 'GET' && method !== 'HEAD') {
      res.writeHead(405, { ...SECURITY_HEADERS, Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('405 Method Not Allowed');
    }

    // Support /en and /en/... locale prefix just like live evcng.com (en-ZA)
    let lookupPath = reqPath;
    if (lookupPath === '/' || lookupPath === '/en' || lookupPath === '/en/') {
      lookupPath = '/index.html';
    } else if (lookupPath.startsWith('/en/')) {
      lookupPath = lookupPath.slice(3);
    }

    // Block hidden files/dotfiles (e.g. /.git, /.env)
    if (lookupPath.split('/').some((seg) => seg.startsWith('.'))) {
      return serve404(req, res);
    }

    // 1. Check strictly inside public/
    const publicCandidate = path.resolve(PUBLIC_DIR, '.' + lookupPath);
    if (isInsideDir(PUBLIC_DIR, publicCandidate) && fs.existsSync(publicCandidate) && fs.statSync(publicCandidate).isFile()) {
      return serveFile(req, res, publicCandidate, lookupPath);
    }

    // 2. Check strictly against allowlisted root HTML pages (clean URL, trailing slash, or .html)
    const slug = normalizeRouteSlug(lookupPath);
    if (slug) {
      const htmlFile = slug + '.html';
      if (allowedHtml.has(htmlFile)) {
        const htmlPath = path.join(ROOT_DIR, htmlFile);
        return serveFile(req, res, htmlPath, '/' + htmlFile, slug === '404' ? 404 : 200);
      }
    }

    // 3. Fallback 404
    return serve404(req, res);
  });

  return { server, store };
}

function findAvailablePort(port, host, callback) {
  const tester = net.createServer();
  tester.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      findAvailablePort(port + 1, host, callback);
    } else {
      callback(err);
    }
  });
  tester.once('listening', () => {
    tester.close(() => callback(null, port));
  });
  tester.listen(port, host);
}

if (require.main === module) {
  if (process.stdin.isTTY) {
    process.stdin.resume();
  }

  const START_PORT = parseInt(process.env.PORT, 10) || 3000;
  const HOST = process.env.HOST || '0.0.0.0';
  const STRICT_PORT = process.env.STRICT_PORT === '1' || process.env.NODE_ENV === 'production';

  const { server } = createAppServer();

  const onStarted = (boundPort) => {
    const displayHost = HOST === '0.0.0.0' ? 'localhost' : HOST;
    console.log(`
=====================================================
  EVC Web Server Running (${process.env.NODE_ENV || 'development'})
  Local URL: http://${displayHost}:${boundPort}
  Healthcheck: http://${displayHost}:${boundPort}/api/health
=====================================================
`);
  };

  if (STRICT_PORT) {
    server.listen(START_PORT, HOST, () => onStarted(START_PORT));
  } else {
    findAvailablePort(START_PORT, HOST, (err, freePort) => {
      if (err) {
        console.error('Failed to find free port:', err);
        process.exit(1);
      }
      server.listen(freePort, HOST, () => onStarted(freePort));
    });
  }

  const shutdown = (signal) => {
    console.log(`Received ${signal}, shutting down gracefully...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 5000).unref();
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

module.exports = { createAppServer };
