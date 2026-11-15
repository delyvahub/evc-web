const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'sites', '11tGxjLCtxzr87GgU8XOsz');
const files = fs.readdirSync(dir);

let count = 0;
for (const file of files) {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');
  if (content.includes('framerusercontent.com/assets/')) {
    content = content.replace(/https:\/\/framerusercontent\.com\/assets\//g, '/assets/');
    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    count++;
  }
}

console.log(`Updated ${count} JS chunks to use local /assets/ font paths.`);
