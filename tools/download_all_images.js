const https = require('https');
const fs = require('fs');
const path = require('path');

const manifest = JSON.parse(fs.readFileSync('assets_manifest.json', 'utf8'));

// Extract unique base URLs
const imageUrlMap = new Map(); // cleanUrl -> filename

for (const rawUrl of manifest.images) {
  const cleanUrl = rawUrl.split('?')[0];
  const filename = path.basename(cleanUrl);
  if (filename && !imageUrlMap.has(cleanUrl)) {
    imageUrlMap.set(cleanUrl, filename);
  }
}

console.log(`Total unique images to download: ${imageUrlMap.size}`);

const imagesDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true });
}

function downloadImage(url, filename) {
  return new Promise((resolve) => {
    const dest = path.join(imagesDir, filename);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) {
      return resolve({ filename, status: 'already_exists' });
    }
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        fs.unlinkSync(dest);
        return resolve({ filename, status: res.statusCode, error: 'HTTP status ' + res.statusCode });
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve({ filename, status: 200 });
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(dest)) fs.unlinkSync(dest);
      resolve({ filename, status: 'error', error: err.message });
    });
  });
}

async function run() {
  const entries = Array.from(imageUrlMap.entries());
  const batchSize = 10;
  let completed = 0;

  for (let i = 0; i < entries.length; i += batchSize) {
    const batch = entries.slice(i, i + batchSize);
    const results = await Promise.all(batch.map(([url, fn]) => downloadImage(url, fn)));
    completed += batch.length;
    process.stdout.write(`Downloaded ${completed}/${entries.length} images...\r`);
  }
  console.log(`\nFinished downloading images! Saved to ${imagesDir}`);
}

run();
