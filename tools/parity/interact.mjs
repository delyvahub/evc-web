// Usage: node interact.mjs <localBase> <outDir>. Performs the same actions on live and local and saves side-by-side screenshots.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
const [base, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.PARITY_BROWSER, timeout: 420000 });
const show = async (p, text) => {
  await p.evaluate((text) => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const el = w.currentNode.parentElement; if (w.currentNode.textContent.trim() === text && el.getClientRects().length) { el.scrollIntoView({ block: 'center' }); return; } }
  }, text);
  await p.waitForTimeout(2000);
  const box = await p.evaluate((text) => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const el = w.currentNode.parentElement; const r = el.getBoundingClientRect(); if (w.currentNode.textContent.trim() === text && r.width && r.top > 0 && r.top < innerHeight) return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }
    return null;
  }, text);
  if (!box) throw new Error('not found: ' + text);
  return box;
};
const cases = [
  ['menu', '/', 1440, async (p) => p.mouse.move(412, 50)],
  ['button-hover', '/', 1440, async (p) => p.mouse.move(248, 557)],
  ['phone-menu', '/', 390, async (p) => p.mouse.click(358, 36)],
  ['tab', '/portfolio', 1440, async (p) => { const c = await show(p, 'Build Projects'); await p.mouse.click(c.x, c.y); }],
  ['flip', '/book-inspection', 1440, async (p) => { const c = await show(p, '→'); await p.mouse.click(c.x, c.y); }],
  ['slide-next', '/afonja-boulevard', 1440, async (p) => p.mouse.click(1320, 640)],
  ['ring-drag', '/build-projects', 1440, async (p) => { await p.evaluate(() => scrollTo({ top: 500, behavior: 'instant' })); await p.waitForTimeout(1500); await p.mouse.move(900, 450); await p.mouse.down(); await p.mouse.move(500, 450, { steps: 12 }); await p.mouse.up(); }]
];
const only = process.argv[4]?.split(',');
for (const [name, path, width, act] of cases.filter((c) => !only || only.includes(c[0]))) {
  const shots = [];
  for (const origin of ['https://www.evcng.com', base]) shots.push(await (async () => {
    const p = await b.newPage({ viewport: { width, height: 850 } });
    try {
      await p.goto(origin + path, { waitUntil: 'load', timeout: 60000 }); await p.waitForTimeout(3500);
      await act(p); await p.waitForTimeout(1500);
      return (await p.screenshot()).toString('base64');
    } catch (e) { console.log(name, origin, e.message.split('\n')[0]); return ''; } finally { await p.close(); }
  })());
  const s = await b.newPage({ viewport: { width: width * 2 + 16, height: 850 } });
  await s.setContent(`<body style="margin:0;display:flex;gap:16px;background:red">${shots.map((d) => `<img width="${width}" src="data:image/png;base64,${d}">`).join('')}</body>`);
  await s.screenshot({ path: `${out}/${name}.png` }); await s.close();
  console.log('done', name);
}
await b.close();
