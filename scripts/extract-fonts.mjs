import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const seen = new Set();
const blocks = [];

for (const m of html.matchAll(/@font-face\s*\{[^}]+\}/g)) {
  const block = m[0];
  if (block.includes('Placeholder')) continue;
  const urlMatch = block.match(/url\(["']?(\/assets\/[^"')]+)["']?\)/);
  if (!urlMatch) continue;
  const assetPath = path.join(ROOT, 'public', urlMatch[1]);
  if (!fs.existsSync(assetPath)) continue;
  const key = block.replace(/\s+/g, ' ').trim();
  if (seen.has(key)) continue;
  seen.add(key);
  blocks.push(block);
}

fs.mkdirSync(path.join(ROOT, 'src', 'styles'), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, 'src', 'styles', 'fonts.css'),
  `/* Auto-extracted self-hosted @font-face declarations (${blocks.length} rules, 0 external font CDN calls) */\n\n${blocks.join('\n\n')}\n`,
  'utf8'
);
console.log(`Generated src/styles/fonts.css with ${blocks.length} verified local @font-face rules.`);
