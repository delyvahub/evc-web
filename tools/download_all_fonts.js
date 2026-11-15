const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'raw_pages');
const files = fs.readdirSync(dir);

const fontUrls = new Set();
for (const f of files) {
  const content = fs.readFileSync(path.join(dir, f), 'utf8');
  const matches = [...content.matchAll(/https:\/\/framerusercontent\.com\/assets\/([^"'\s`?)]+)/g)].map(m => m[0]);
  matches.forEach(m => fontUrls.add(m));
}

console.log(`Downloading ${fontUrls.size} font files...`);
const outDir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function downloadFont(url) {
  return new Promise((resolve) => {
    const filename = path.basename(url.split('?')[0]);
    const dest = path.join(outDir, filename);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      return resolve({ filename, status: 'exists' });
    }
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        if (fs.existsSync(dest)) fs.unlinkSync(dest);
        return resolve({ filename, status: res.statusCode });
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve({ filename, status: 200 });
      });
    }).on('error', () => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      resolve({ filename, status: 'error' });
    });
  });
}

async function run() {
  const urlList = Array.from(fontUrls);
  const batchSize = 15;
  let done = 0;
  for (let i = 0; i < urlList.length; i += batchSize) {
    const batch = urlList.slice(i, i + batchSize);
    await Promise.all(batch.map(u => downloadFont(u)));
    done += batch.length;
    process.stdout.write(`Downloaded ${done}/${urlList.length} fonts...\r`);
  }
  console.log(`\nAll fonts saved to ${outDir}`);
}

run();
