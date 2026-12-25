// Usage: node tools/parity/capture.mjs <baseUrl> <outDir> <pages,csv> <widths,csv> [concurrency]
// Captures a settled full-page screenshot plus text/geometry metrics for each page and width.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';
const [base, out, pagesArg, widthsArg, conc = '5'] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const pages = pagesArg.split(',');
const widths = widthsArg.split(',').map(Number);
const jobs = pages.flatMap((p) => widths.map((w) => ({ p, w })));
const browser = await chromium.launch(process.env.PARITY_BROWSER ? { executablePath: process.env.PARITY_BROWSER } : { channel: 'msedge' });
// One context per width: keeps the HTTP cache warm between pages.
const contexts = new Map();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, hasTouch: w < 768, isMobile: w < 768 });
  await ctx.route(/events\.framer\.com|google-analytics|googletagmanager|youtube\.com|maps\.google|google\.com\/maps/, (r) => r.abort());
  contexts.set(w, ctx);
}
async function run({ p, w }) {
  const ctx = contexts.get(w);
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 200)));
  try {
    await page.goto(base.replace(/\/$/, '') + '/' + (p === 'index' ? '' : p), { waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(1000);
    // Walk the page so every in-view effect fires and lazy images load.
    await page.evaluate(async () => {
      const step = innerHeight * 0.6;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 110)); }
      scrollTo({ top: 0, behavior: 'instant' });
    });
    await page.waitForTimeout(900);
    const m = await page.evaluate(() => {
      const texts = [];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode, el = n.parentElement, t = n.textContent.replace(/\s+/g, ' ').trim();
        if (!t || !el || el.closest('script,style,noscript,iframe')) continue;
        const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect();
        if (!b.width || !b.height) continue;
        const s = getComputedStyle(el);
        texts.push({ t, x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height), f: s.fontFamily.split(',')[0].replace(/"/g, ''), z: s.fontSize, wt: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, c: s.color });
      }
      return { height: document.documentElement.scrollHeight, overflowX: document.documentElement.scrollWidth - innerWidth, texts };
    });
    fs.writeFileSync(path.join(out, `${p}-${w}.json`), JSON.stringify({ ...m, errors }));
    await page.screenshot({ path: path.join(out, `${p}-${w}.png`), fullPage: true, timeout: 40000 });
    console.log(p, w, 'height', m.height, 'texts', m.texts.length, errors.length ? 'ERR ' + errors[0] : '');
  } catch (e) { console.log(p, w, 'FAILED', e.message.slice(0, 160)); }
  await page.close();
}
await Promise.all(Array.from({ length: +conc }, async () => { while (jobs.length) await run(jobs.shift()); }));
await browser.close();
