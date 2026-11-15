const https = require('https');
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://framerusercontent.com/sites/11tGxjLCtxzr87GgU8XOsz/';
const visited = new Set();
const queue = ['script_main.eGDri4y_.mjs'];

function fetchUrl(name) {
  return new Promise((resolve, reject) => {
    https.get(baseUrl + name, (res) => {
      if (res.statusCode !== 200) {
        return resolve({ name, status: res.statusCode });
      }
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ name, status: 200, data }));
    }).on('error', reject);
  });
}

async function run() {
  const chunksDir = path.join(__dirname, 'framer_js_chunks');
  if (!fs.existsSync(chunksDir)) fs.mkdirSync(chunksDir);

  while (queue.length > 0) {
    const chunkName = queue.shift();
    if (visited.has(chunkName)) continue;
    visited.add(chunkName);

    try {
      const res = await fetchUrl(chunkName);
      if (res.status === 200) {
        fs.writeFileSync(path.join(chunksDir, chunkName), res.data);
        // Find imports with single quote, double quote, or backtick
        const imports = [...res.data.matchAll(/(?:import|from)\s*\(?[\s]*[`"']\.\/([^`"']+)[`"']/g)].map(m => m[1]);
        for (const imp of imports) {
          if (!visited.has(imp) && !queue.includes(imp)) {
            queue.push(imp);
          }
        }
      }
    } catch (e) {
      console.error('Error fetching', chunkName, e.message);
    }
  }
  console.log(`Finished! Downloaded ${visited.size} JS chunks.`);
}

run();
