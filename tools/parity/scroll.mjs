// Usage: node scroll.mjs <localBase> <pages,csv> <width>. Scrolls live and local in lockstep and compares visible text.
import { chromium } from '@playwright/test';
const [base, pages, width] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.PARITY_BROWSER });
const sample = () => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const t = w.currentNode.textContent.trim(); const el = w.currentNode.parentElement;
    if (t.length < 3 || !el || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue;
    const r = el.getBoundingClientRect();
    if (!r.height || r.bottom < 0 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) continue;
    let o = 1; for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.visibility === 'hidden') o = 0; o *= +s.opacity; }
    out.push({ t: t.slice(0, 40), y: Math.round(r.top), w: Math.round(r.width), o: Math.round(o * 100) / 100 });
  }
  return out;
};
async function run(url) {
  const page = await browser.newPage({ viewport: { width: +width, height: 850 } });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3500);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const steps = [];
  for (let y = 0; y < Math.min(height, 11000); y += 600) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);
    await page.waitForTimeout(150);
    const early = await page.evaluate(sample);
    await page.waitForTimeout(1600);
    steps.push({ y, early, late: await page.evaluate(sample) });
  }
  await page.close();
  return { height, steps };
}
for (const name of pages.split(',')) {
  try {
    const path = name === 'index' ? '/' : `/${name}`;
    const [live, local] = await Promise.all([run(`https://www.evcng.com${path}`), run(base + path)]);
    let checked = 0; const bad = { early: [], late: [] };
    live.steps.forEach((s, i) => {
      for (const phase of ['early', 'late']) {
        const pool = (local.steps[i]?.[phase] || []).slice();
        for (const a of s[phase]) {
          const same = pool.map((b, k) => [b, k]).filter(([b]) => b.t === a.t).sort((p, q) => Math.abs(p[0].y - a.y) - Math.abs(q[0].y - a.y))[0];
          if (!same) { if (a.o > 0.5) bad[phase].push(`@${s.y} absent "${a.t}" o=${a.o}`); continue; }
          const [b, k] = same; pool.splice(k, 1); if (phase === 'late') checked++;
          const tol = phase === 'early' ? 0.45 : 0.15, dy = phase === 'early' ? 40 : 8;
          if (Math.abs(a.o - b.o) > tol || (Math.abs(a.y - b.y) > dy && a.o + b.o > 0.3)) bad[phase].push(`@${s.y} "${a.t}" y ${a.y}/${b.y} o ${a.o}/${b.o}`);
        }
      }
    });
    console.log(`${name} ${width}: height ${live.height}/${local.height}, ${checked} settled matches, settled diffs ${bad.late.length}, early diffs ${bad.early.length}`);
    for (const l of bad.late.slice(0, 8)) console.log('   late ', l);
    for (const l of bad.early.slice(0, 5)) console.log('   early', l);
  } catch (e) { console.log(name, width, 'FAILED', e.message.split('\n')[0]); }
}
await browser.close();
