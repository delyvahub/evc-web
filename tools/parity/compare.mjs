// Usage: node tools/parity/compare.mjs <liveDir> <localDir> [--detail]
// Matches every visible text run on live to the same run locally and compares style and geometry.
import fs from 'node:fs';
const [live, local, detail] = process.argv.slice(2);
const load = (d, f) => { try { return JSON.parse(fs.readFileSync(`${d}/${f}`)); } catch { return null; } };
let worst = 0;
for (const f of fs.readdirSync(live).filter((x) => x.endsWith('.json')).sort()) {
  const a = load(live, f), b = load(local, f);
  if (!b) continue;
  const pool = new Map();
  for (const t of b.texts) { const k = t.t.toLowerCase(); if (!pool.has(k)) pool.set(k, []); pool.get(k).push(t); }
  let missing = [], style = [], geo = [];
  for (const t of a.texts) {
    const c = pool.get(t.t.toLowerCase());
    if (!c?.length) { missing.push(t.t); continue; }
    c.sort((p, q) => Math.abs(p.y - t.y) + Math.abs(p.x - t.x) - Math.abs(q.y - t.y) - Math.abs(q.x - t.x));
    const m = c.shift();
    const d = ['f', 'z', 'wt', 'lh', 'ls', 'c'].filter((k) => m[k] !== t[k] && !(k === 'f' && m.f.replace(/ (Placeholder|Fallback)$/, '') === t.f));
    if (d.length) style.push(`${t.t.slice(0, 40)}: ` + d.map((k) => `${k} ${t[k]}→${m[k]}`).join(', '));
    const dx = m.x - t.x, dy = m.y - t.y, dw = m.w - t.w;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2 || Math.abs(dw) > 2) geo.push(`${t.t.slice(0, 40)}: dx ${dx} dy ${dy} dw ${dw}`);
  }
  const extra = [...pool.values()].flat().map((t) => t.t);
  const n = a.texts.length || 1;
  worst = Math.max(worst, missing.length + style.length + geo.length);
  console.log(`${f.replace('.json', '').padEnd(28)} height ${a.height}→${b.height} (${b.height - a.height >= 0 ? '+' : ''}${b.height - a.height})  missing ${missing.length}/${n}  extra ${extra.length}  style ${style.length}  moved ${geo.length}  overflowX ${b.overflowX}${b.errors.length ? '  JS ERRORS ' + b.errors.length : ''}`);
  if (detail) { for (const x of missing.slice(0, 12)) console.log('   - missing:', x.slice(0, 90)); for (const x of extra.slice(0, 8)) console.log('   + extra:', x.slice(0, 90)); for (const x of style.slice(0, 12)) console.log('   ~', x); for (const x of geo.slice(0, 12)) console.log('   >', x); }
}
process.exitCode = worst ? 1 : 0;
