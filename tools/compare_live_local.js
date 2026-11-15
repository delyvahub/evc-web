const fs = require('fs');
const https = require('https');

function fetchLive(slug) {
  return new Promise((resolve) => {
    https.get('https://www.evcng.com/' + slug, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    });
  });
}

async function comparePage(name, file) {
  const live = await fetchLive(name);
  const local = fs.readFileSync(file, 'utf8');

  // Compare headings
  const liveH = [...live.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);
  const localH = [...local.matchAll(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).filter(Boolean);

  // Compare images count
  const liveImgs = [...live.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m => m[1]);
  const localImgs = [...local.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map(m => m[1]);

  console.log(`Page [${name}]:`);
  console.log(` - Live headings count: ${liveH.length} | Local headings count: ${localH.length}`);
  console.log(` - Live img tags count: ${liveImgs.length} | Local img tags count: ${localImgs.length}`);

  const diffH = liveH.filter(h => !localH.includes(h));
  if (diffH.length > 0) {
    console.log(' - Missing headings in local:', diffH);
  } else {
    console.log(' - All live headings matched perfectly!');
  }
}

async function run() {
  await comparePage('portfolio', 'portfolio.html');
  await comparePage('why-us', 'why-us.html');
  await comparePage('buy-land', 'buy-land.html');
  await comparePage('contact', 'contact.html');
}

run();
