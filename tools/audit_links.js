const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

const internalLinks = new Set();
const externalLinks = new Set();
const brokenLinks = new Set();

const validSlugs = new Set([
  '',
  '/',
  'index.html',
  'portfolio',
  'portfolio.html',
  'why-us',
  'why-us.html',
  'buy-land',
  'buy-land.html',
  'the-providence',
  'the-providence.html',
  'evc-blog',
  'evc-blog.html',
  'riyadh-golf-city',
  'riyadh-golf-city.html',
  'build-projects',
  'build-projects.html',
  'investment',
  'investment.html',
  'exchange',
  'exchange.html',
  'almond-garden',
  'almond-garden.html',
  'book-inspection',
  'book-inspection.html',
  'riyadh-tech-city',
  'riyadh-tech-city.html',
  'the-castle',
  'the-castle.html',
  'contact',
  'contact.html',
  'afonja-boulevard',
  'afonja-boulevard.html',
  'moniya',
  'moniya.html',
  'alabata',
  'alabata.html',
  'idera-farm-city',
  'idera-farm-city.html',
  'omu-epe',
  'omu-epe.html',
  'vision-smart-city',
  'vision-smart-city.html',
  'eden-crest',
  'eden-crest.html',
  'broadway-residentials',
  'broadway-residentials.html',
  'privacy-policy',
  'privacy-policy.html',
  '404',
  '404.html'
]);

for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(rootDir, file), 'utf8');
  const links = [...content.matchAll(/<a[^>]+href=["']([^"']+)["']/gi)].map(m => m[1]);

  for (const l of links) {
    if (l.startsWith('http://') || l.startsWith('https://') || l.startsWith('mailto:') || l.startsWith('tel:') || l.startsWith('#')) {
      externalLinks.add(l);
    } else {
      internalLinks.add(`${file} -> ${l}`);
      // Clean up relative path
      const clean = l.replace(/^\.\//, '').replace(/^\//, '').split('#')[0].split('?')[0];
      if (!validSlugs.has(clean)) {
        brokenLinks.add(`${file} -> ${l} (resolved: "${clean}")`);
      }
    }
  }
}

console.log('=== INTERNAL & EXTERNAL LINKS AUDIT ===');
console.log('Total internal link paths found:', internalLinks.size);
console.log('Total external link targets found:', externalLinks.size);
console.log('Broken internal links count:', brokenLinks.size);
if (brokenLinks.size > 0) {
  console.log('Broken internal links:');
  Array.from(brokenLinks).forEach(b => console.log(' [!]', b));
}
