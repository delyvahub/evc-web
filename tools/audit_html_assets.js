const fs = require('fs');
const path = require('path');
const http = require('http');

const rootDir = __dirname;
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

const externalFramerUrls = new Set();
const localMissingFiles = new Set();
const allLocalImageRefs = new Set();
const allLocalAssetRefs = new Set();
const allLocalSiteRefs = new Set();

for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(rootDir, file), 'utf8');

  // Check if any framerusercontent or framer.com remains in the HTML
  const framerMatches = [...content.matchAll(/https?:\/\/[a-zA-Z0-9_\-\.]*framer(?:usercontent)?\.com[^\s"'>)]+/gi)].map(m => m[0]);
  framerMatches.forEach(u => externalFramerUrls.add(`${file}: ${u}`));

  // Check /images/ references
  const imgMatches = [...content.matchAll(/(?:\/images\/|images\/)([a-zA-Z0-9_\-]+\.(?:png|jpg|jpeg|gif|webp|svg|ico))/gi)].map(m => m[1]);
  imgMatches.forEach(img => {
    allLocalImageRefs.add(img);
    if (!fs.existsSync(path.join(rootDir, 'public', 'images', img))) {
      localMissingFiles.add(`Image missing: ${img} (in ${file})`);
    }
  });

  // Check /assets/ references
  const assetMatches = [...content.matchAll(/(?:\/assets\/|assets\/)([a-zA-Z0-9_\-]+\.(?:woff2?|ttf|otf|eot))/gi)].map(m => m[1]);
  assetMatches.forEach(a => {
    allLocalAssetRefs.add(a);
    if (!fs.existsSync(path.join(rootDir, 'public', 'assets', a))) {
      localMissingFiles.add(`Font missing: ${a} (in ${file})`);
    }
  });

  // Check /sites/ references
  const siteMatches = [...content.matchAll(/(?:\/sites\/11tGxjLCtxzr87GgU8XOsz\/|sites\/11tGxjLCtxzr87GgU8XOsz\/)([a-zA-Z0-9_\-\.]+\.mjs)/gi)].map(m => m[1]);
  siteMatches.forEach(s => {
    allLocalSiteRefs.add(s);
    if (!fs.existsSync(path.join(rootDir, 'public', 'sites', '11tGxjLCtxzr87GgU8XOsz', s))) {
      localMissingFiles.add(`JS chunk missing: ${s} (in ${file})`);
    }
  });
}

console.log('=== HTML ASSET AUDIT REPORT ===');
console.log('Total HTML files scanned:', htmlFiles.length);
console.log('Total unique local images referenced in HTML:', allLocalImageRefs.size);
console.log('Total unique local fonts referenced in HTML:', allLocalAssetRefs.size);
console.log('Total unique local JS modules referenced in HTML:', allLocalSiteRefs.size);
console.log('Total remaining Framer external URLs in HTML:', externalFramerUrls.size);
if (externalFramerUrls.size > 0) {
  console.log('Sample remaining Framer URLs:');
  Array.from(externalFramerUrls).slice(0, 10).forEach(u => console.log(' ', u));
}

console.log('Total missing local files referenced in HTML:', localMissingFiles.size);
if (localMissingFiles.size > 0) {
  Array.from(localMissingFiles).forEach(m => console.log(' ', m));
}
