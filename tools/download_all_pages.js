const https = require('https');
const fs = require('fs');
const path = require('path');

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

const outDir = path.join(__dirname, 'raw_pages');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function fetchPage(slug) {
  return new Promise((resolve, reject) => {
    const url = 'https://www.evcng.com/' + slug;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function run() {
  for (const p of pages) {
    process.stdout.write(`Fetching ${p.slug || '/'}... `);
    const html = await fetchPage(p.slug);
    const dest = path.join(outDir, p.file);
    fs.writeFileSync(dest, html, 'utf8');
    console.log(`Saved ${p.file} (${html.length} bytes)`);
  }
  console.log('All 25 pages downloaded successfully!');
}

run();
