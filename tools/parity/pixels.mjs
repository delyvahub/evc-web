// Usage: node pixels.mjs <liveDir> <localDir>. Lists screenshot pairs by share of differing 8px blocks.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const [a, b] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.PARITY_BROWSER });
const out = [];
for (const file of fs.readdirSync(b).filter((f) => f.endsWith('.png'))) {
  if (!fs.existsSync(`${a}/${file}`)) continue;
  const page = await browser.newPage();
  const src = [a, b].map((d) => `data:image/png;base64,${fs.readFileSync(`${d}/${file}`).toString('base64')}`);
  const r = await page.evaluate(async (src) => {
    const [x, y] = await Promise.all(src.map(async (s) => createImageBitmap(await (await fetch(s)).blob())));
    const w = Math.ceil(x.width / 8), h = Math.ceil(Math.min(x.height, y.height, 16000) / 8);
    const data = [x, y].map((img) => { const c = new OffscreenCanvas(w, h).getContext('2d'); c.drawImage(img, 0, 0, img.width, h * 8, 0, 0, w, h); return c.getImageData(0, 0, w, h).data; });
    let n = 0; const rows = [];
    for (let i = 0; i < w * h; i++) {
      const d = Math.abs(data[0][i * 4] - data[1][i * 4]) + Math.abs(data[0][i * 4 + 1] - data[1][i * 4 + 1]) + Math.abs(data[0][i * 4 + 2] - data[1][i * 4 + 2]);
      if (d > 60) { n++; const band = Math.floor(Math.floor(i / w) * 8 / 500) * 500; rows[band / 500] = (rows[band / 500] || 0) + 1; }
    }
    const worst = rows.map((v, i) => [v || 0, i * 500]).sort((p, q) => q[0] - p[0]).slice(0, 3).map((p) => p[1]);
    return { pct: (100 * n) / (w * h), worst };
  }, src);
  out.push([file.replace('.png', ''), r.pct, r.worst]);
  await page.close();
}
await browser.close();
out.sort((p, q) => q[1] - p[1]);
for (const [n, p, w] of out.slice(0, 30)) console.log(n.padEnd(28), p.toFixed(1) + '%', 'worst at y', w.join(','));
console.log('pairs', out.length, 'over 2%:', out.filter((r) => r[1] > 2).length);
