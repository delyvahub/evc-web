const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');

// Keep process running even if stdin or console disconnects
if (process.stdin.isTTY) {
  process.stdin.resume();
}

const START_PORT = parseInt(process.env.PORT, 10) || 3000;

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
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  req.on('error', (err) => console.error('Req error:', err.message));
  res.on('error', (err) => console.error('Res error:', err.message));

  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/index.html';

  // 1. Check exact file in public/
  let candidatePath = path.join(__dirname, 'public', reqPath);
  if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    return serveFile(res, candidatePath);
  }

  // 2. Check exact file in root directory
  candidatePath = path.join(__dirname, reqPath);
  if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    return serveFile(res, candidatePath);
  }

  // 3. Check directory/index.html (clean URL / slug directory)
  candidatePath = path.join(__dirname, reqPath, 'index.html');
  if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    return serveFile(res, candidatePath);
  }

  // 4. Check slug.html (clean URL)
  candidatePath = path.join(__dirname, reqPath + '.html');
  if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    return serveFile(res, candidatePath);
  }

  // 5. Fallback 404
  const notFoundPath = path.join(__dirname, '404.html');
  if (fs.existsSync(notFoundPath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    const stream = fs.createReadStream(notFoundPath);
    stream.on('error', () => res.end());
    return stream.pipe(res);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('404 Not Found');
});

function serveFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = MIME_TYPES[ext] || 'application/octet-stream';

  const stream = fs.createReadStream(filePath);
  stream.on('open', () => {
    res.writeHead(200, {
      'Content-Type': mime,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-cache'
    });
    stream.pipe(res);
  });
  stream.on('error', (err) => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Server Error');
    }
  });
  res.on('close', () => {
    stream.destroy();
  });
}

function findAvailablePort(port, callback) {
  const tester = net.createServer();
  tester.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      findAvailablePort(port + 1, callback);
    } else {
      callback(err);
    }
  });
  tester.once('listening', () => {
    tester.close(() => callback(null, port));
  });
  tester.listen(port);
}

findAvailablePort(START_PORT, (err, freePort) => {
  if (err) {
    console.error('Failed to find free port:', err);
    process.exit(1);
  }
  server.listen(freePort, () => {
    console.log(`
=====================================================
  EVC Web Development Server Running!
  Local URL: http://localhost:${freePort}
  Edit any page in your editor and refresh your browser.
=====================================================
`);
  });
});
