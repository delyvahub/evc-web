const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'sites', '11tGxjLCtxzr87GgU8XOsz');
const files = fs.readdirSync(dir);

let totalReplaced = 0;
for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  let modified = false;

  // Replace any framerusercontent.com/images references with /images/
  if (content.includes('https://framerusercontent.com/images/')) {
    content = content.replace(/https:\/\/framerusercontent\.com\/images\/([^"'\s`?)]+)(\?[^"'\s`)]*)?/g, '/images/$1');
    modified = true;
  }

  // Replace any framerusercontent.com/sites/... with /sites/...
  if (content.includes('https://framerusercontent.com/sites/11tGxjLCtxzr87GgU8XOsz/')) {
    content = content.replace(/https:\/\/framerusercontent\.com\/sites\/11tGxjLCtxzr87GgU8XOsz\//g, '/sites/11tGxjLCtxzr87GgU8XOsz/');
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    totalReplaced++;
  }
}

console.log(`Updated ${totalReplaced} JS chunks to use local image and chunk paths.`);
