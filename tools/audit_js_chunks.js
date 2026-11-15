const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'sites', '11tGxjLCtxzr87GgU8XOsz');
const files = fs.readdirSync(dir);

const framerUrls = new Set();
for (const file of files) {
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const matches = [...content.matchAll(/https?:\/\/[a-zA-Z0-9_\-\.]*framer(?:usercontent)?\.com[^\s"'>)`]+/gi)].map(m => m[0]);
  matches.forEach(u => framerUrls.add(`${file}: ${u}`));
}

console.log('=== JS CHUNKS FRAMER URL AUDIT ===');
console.log('Remaining Framer URLs in JS chunks count:', framerUrls.size);
Array.from(framerUrls).forEach(u => console.log(' ', u));
