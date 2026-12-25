import fs from 'fs';
import path from 'path';
import { verifySite } from './verify-site.mjs';

const ROOT = process.cwd();

function hardenTargetBlank(html) {
  return html.replace(/<a\b[^>]*target=["']_blank["'][^>]*>/gi, (tag) => {
    if (/\brel=["'][^"']*["']/i.test(tag)) {
      return tag.replace(/\brel=(["'])([^"']*)\1/i, (m, q, val) => {
        const tokens = new Set(val.split(/\s+/).filter(Boolean));
        tokens.add('noopener');
        tokens.add('noreferrer');
        return `rel=${q}${Array.from(tokens).join(' ')}${q}`;
      });
    }
    return tag.replace(/>$/, ' rel="noopener noreferrer">');
  });
}

function normalizeHtml(html, baseName) {
  let out = html;

  // 1. Canonical / OG / hreflang domain fix: evc-cloudflare-workers.framer.website -> www.evcng.com
  out = out.replace(/https:\/\/evc-cloudflare-workers\.framer\.website/g, 'https://www.evcng.com');

  // 2. Fix broken tell: scheme if any
  out = out.replace(/href=(["'])tell:/gi, 'href=$1tel:');

  // 3. Ensure 404 page is noindex, nofollow
  if (baseName === '404') {
    if (/<meta[^>]*name=["']robots["'][^>]*>/i.test(out)) {
      out = out.replace(/<meta[^>]*name=["']robots["'][^>]*>/i, '<meta name="robots" content="noindex, nofollow">');
    } else if (out.includes('</head>')) {
      out = out.replace('</head>', '    <meta name="robots" content="noindex, nofollow">\n</head>');
    }
  }

  // 4. Add rel="noopener noreferrer" to all target="_blank" anchors
  out = hardenTargetBlank(out);

  return out;
}

const rootHtmlFiles = fs.readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .sort();

let updatedRoot = 0;
let syncedMirrors = 0;

for (const file of rootHtmlFiles) {
  const fullPath = path.join(ROOT, file);
  const baseName = path.basename(file, '.html');
  const original = fs.readFileSync(fullPath, 'utf8');
  const normalized = normalizeHtml(original, baseName);

  if (normalized !== original) {
    fs.writeFileSync(fullPath, normalized, 'utf8');
    updatedRoot++;
  }

  if (baseName !== 'index') {
    const dirPath = path.join(ROOT, baseName);
    const mirrorPath = path.join(dirPath, 'index.html');
    fs.mkdirSync(dirPath, { recursive: true });
    const existingMirror = fs.existsSync(mirrorPath) ? fs.readFileSync(mirrorPath, 'utf8') : null;
    if (existingMirror !== normalized) {
      fs.writeFileSync(mirrorPath, normalized, 'utf8');
      syncedMirrors++;
    }
  }
}

console.log(`Build normalized ${updatedRoot} root HTML file(s) and synced ${syncedMirrors} route mirror(s).`);

const verification = verifySite();
if (!verification.ok) {
  console.error(`Build verification FAILED (${verification.errors.length} error(s)):`);
  for (const err of verification.errors.slice(0, 50)) {
    console.error('  -', err);
  }
  process.exit(1);
}

console.log(`Production build GREEN: ${verification.checkedHtml} pages, ${verification.checkedMjs} JS modules verified.`);
