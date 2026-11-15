const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html'));

console.log('=== AUDITING META TAGS & SEO ACROSS ALL 25 PAGES ===');

let totalIssues = 0;
for (const file of htmlFiles) {
  const content = fs.readFileSync(path.join(rootDir, file), 'utf8');

  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : 'MISSING';

  const descMatch = content.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i);
  const desc = descMatch ? descMatch[1].trim() : 'NONE';

  const ogTitleMatch = content.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
  const ogTitle = ogTitleMatch ? ogTitleMatch[1].trim() : 'NONE';

  const ogImageMatch = content.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
  const ogImage = ogImageMatch ? ogImageMatch[1].trim() : 'NONE';

  const canonicalMatch = content.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  const canonical = canonicalMatch ? canonicalMatch[1].trim() : 'NONE';

  if (title === 'MISSING') {
    console.log(`[!] ${file}: Missing title!`);
    totalIssues++;
  }

  // Check if og:image still points to framerusercontent
  if (ogImage.includes('framerusercontent.com')) {
    console.log(`[!] ${file}: og:image still points to framerusercontent: ${ogImage}`);
    totalIssues++;
  }
}

console.log(`Finished meta audit. Found ${totalIssues} issues.`);
