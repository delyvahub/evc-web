const fs = require('fs');
const path = require('path');

const rawDir = path.join(__dirname, 'raw_pages');
const pages = [
  { slug: '', file: 'index.html' },
  { slug: 'portfolio', file: 'portfolio.html' },
  { slug: 'why-us', file: 'why-us.html' },
  { slug: 'buy-land', file: 'buy-land.html' },
  { slug: 'the-providence', file: 'the-providence.html' },
  { slug: 'evc-blog', file: 'evc-blog.html' },
  { slug: 'riyadh-golf-city', file: 'riyadh-golf-city.html' },
  { slug: 'build-projects', file: 'build-projects.html' },
  { slug: 'investment', file: 'investment.html' },
  { slug: 'exchange', file: 'exchange.html' },
  { slug: 'almond-garden', file: 'almond-garden.html' },
  { slug: 'book-inspection', file: 'book-inspection.html' },
  { slug: 'riyadh-tech-city', file: 'riyadh-tech-city.html' },
  { slug: 'the-castle', file: 'the-castle.html' },
  { slug: 'contact', file: 'contact.html' },
  { slug: 'afonja-boulevard', file: 'afonja-boulevard.html' },
  { slug: 'moniya', file: 'moniya.html' },
  { slug: 'alabata', file: 'alabata.html' },
  { slug: 'idera-farm-city', file: 'idera-farm-city.html' },
  { slug: 'omu-epe', file: 'omu-epe.html' },
  { slug: 'vision-smart-city', file: 'vision-smart-city.html' },
  { slug: 'eden-crest', file: 'eden-crest.html' },
  { slug: 'broadway-residentials', file: 'broadway-residentials.html' },
  { slug: 'privacy-policy', file: 'privacy-policy.html' },
  { slug: '404', file: '404.html' }
];

function transformHtml(html, depth = 0) {
  const prefix = depth === 0 ? '' : '../'.repeat(depth);
  const imgPrefix = prefix ? prefix + 'images/' : '/images/';
  const assetPrefix = prefix ? prefix + 'assets/' : '/assets/';
  const sitePrefix = prefix ? prefix + 'sites/11tGxjLCtxzr87GgU8XOsz/' : '/sites/11tGxjLCtxzr87GgU8XOsz/';

  // 1. Replace image URLs in src, srcset, href, and CSS url()
  // Pattern: https://framerusercontent.com/images/<filename>(?<query>)?
  html = html.replace(/https:\/\/framerusercontent\.com\/images\/([^"'\s`?)]+)(\?[^"'\s`)]*)?/g, `${imgPrefix}$1`);

  // 2. Replace custom font URLs in style and @font-face
  // Pattern: https://framerusercontent.com/assets/<filename>(?<query>)?
  html = html.replace(/https:\/\/framerusercontent\.com\/assets\/([^"'\s`?)]+)(\?[^"'\s`)]*)?/g, `${assetPrefix}$1`);

  // 3. Replace Framer site JS bundle
  html = html.replace(/https:\/\/framerusercontent\.com\/sites\/11tGxjLCtxzr87GgU8XOsz\//g, sitePrefix);

  // 4. Remove tracking and analytics scripts
  html = html.replace(/<script[^>]*src=["']https:\/\/events\.framer\.com\/script[^"']*["'][^>]*><\/script>/gi, '');
  html = html.replace(/<script[^>]*static\.cloudflareinsights\.com[^>]*><\/script>/gi, '');

  // 5. Hide Framer badge permanently
  const customStyles = `
  <style>
    #__framer-badge-container, .framer-badge, [data-framer-badge] {
      display: none !important;
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
    }
  </style>`;

  if (html.includes('</head>')) {
    html = html.replace('</head>', `${customStyles}\n</head>`);
  }

  return html;
}

for (const p of pages) {
  const srcPath = path.join(rawDir, p.file);
  if (!fs.existsSync(srcPath)) continue;

  const rawHtml = fs.readFileSync(srcPath, 'utf8');

  // Root file (e.g. index.html, portfolio.html)
  const rootProcessed = transformHtml(rawHtml, 0);
  fs.writeFileSync(path.join(__dirname, p.file), rootProcessed, 'utf8');

  // Subfolder file if slug exists (e.g. portfolio/index.html)
  if (p.slug) {
    const slugDir = path.join(__dirname, p.slug);
    if (!fs.existsSync(slugDir)) {
      fs.mkdirSync(slugDir, { recursive: true });
    }
    const slugProcessed = transformHtml(rawHtml, 1);
    fs.writeFileSync(path.join(slugDir, 'index.html'), slugProcessed, 'utf8');
  }

  console.log(`Processed ${p.file} -> Root and /${p.slug || ''}`);
}

console.log('All 25 pages successfully processed and generated!');
