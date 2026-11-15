const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'raw_pages');
const files = fs.readdirSync(dir);

const allImages = new Set();
const allFonts = new Set();
const allScripts = new Set();
const allStyles = new Set();
const otherUrls = new Set();

for (const f of files) {
  const content = fs.readFileSync(path.join(dir, f), 'utf8');

  // Match all src="..."
  const srcs = [...content.matchAll(/src=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const s of srcs) {
    if (s.includes('framerusercontent.com/images') || s.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(\?.*)?$/i)) {
      allImages.add(s);
    } else if (s.endsWith('.js') || s.endsWith('.mjs') || s.includes('script')) {
      allScripts.add(s);
    } else {
      otherUrls.add(s);
    }
  }

  // Match all href="..."
  const hrefs = [...content.matchAll(/href=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const h of hrefs) {
    if (h.includes('framerusercontent.com/images') || h.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(\?.*)?$/i)) {
      allImages.add(h);
    } else if (h.includes('fonts.gstatic.com') || h.includes('fonts.googleapis.com') || h.match(/\.(woff2?|ttf|otf|eot)(\?.*)?$/i) || h.includes('framerusercontent.com/assets')) {
      allFonts.add(h);
    } else if (h.endsWith('.css')) {
      allStyles.add(h);
    }
  }

  // Match all srcset="..."
  const srcsets = [...content.matchAll(/srcset=["']([^"']+)["']/gi)].map(m => m[1]);
  for (const ss of srcsets) {
    const parts = ss.split(',').map(p => p.trim().split(' ')[0]);
    for (const p of parts) {
      if (p) allImages.add(p);
    }
  }

  // Match all url(...) in style and CSS
  const cssUrls = [...content.matchAll(/url\((?:['"]?)(https?:\/\/[^'")]+)(?:['"]?)\)/gi)].map(m => m[1]);
  for (const u of cssUrls) {
    if (u.includes('framerusercontent.com/images') || u.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(\?.*)?$/i)) {
      allImages.add(u);
    } else if (u.includes('fonts.gstatic.com') || u.includes('framerusercontent.com/assets') || u.match(/\.(woff2?|ttf|otf)(\?.*)?$/i)) {
      allFonts.add(u);
    } else {
      otherUrls.add(u);
    }
  }
}

console.log('Unique Images found:', allImages.size);
console.log('Unique Fonts found:', allFonts.size);
console.log('Unique Scripts found:', allScripts.size);
console.log('Unique Styles found:', allStyles.size);
console.log('Other URLs found:', otherUrls.size);

// Save manifest
fs.writeFileSync('assets_manifest.json', JSON.stringify({
  images: Array.from(allImages),
  fonts: Array.from(allFonts),
  scripts: Array.from(allScripts),
  styles: Array.from(allStyles),
  other: Array.from(otherUrls)
}, null, 2));

console.log('Saved assets_manifest.json');
