// Usage: node tools/convert/parse.mjs <htmlDir> <outDir>
// Turns each saved live page into a JSON tree plus its raw stylesheets, for generate.mjs.
import fs from 'node:fs';
import { chromium } from '@playwright/test';
const [dir, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch(process.env.PARITY_BROWSER ? { executablePath: process.env.PARITY_BROWSER } : { channel: 'msedge' });
const page = await b.newPage();
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html') && !x.startsWith('sitemap'))) {
  const res = await page.evaluate((html) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const conv = (n) => {
      if (n.nodeType === 3) return n.textContent;
      if (n.nodeType !== 1) return null;
      if (n.tagName === 'SCRIPT') return null;
      return { t: n.tagName.toLowerCase() === 'svg' || n.namespaceURI.includes('svg') ? n.tagName : n.tagName.toLowerCase(), a: Object.fromEntries([...n.attributes].map((x) => [x.name, x.value])), k: [...n.childNodes].map(conv).filter((x) => x !== null) };
    };
    return {
      htmlAttrs: Object.fromEntries([...doc.documentElement.attributes].map((x) => [x.name, x.value])),
      title: doc.title,
      meta: [...doc.querySelectorAll('head meta, head link[rel=canonical]')].map((m) => Object.fromEntries([...m.attributes].map((x) => [x.name, x.value]))),
      styles: [...doc.querySelectorAll('style')].map((s) => ({ attrs: [...s.attributes].map((x) => x.name).join(' '), css: s.textContent })),
      appear: [...doc.querySelectorAll('script[type="framer/appear"]')].map((s) => s.textContent),
      body: [...doc.body.childNodes].map(conv).filter((x) => x && typeof x !== 'string')
    };
  }, fs.readFileSync(`${dir}/${f}`, 'utf8'));
  fs.writeFileSync(`${out}/${f.replace('.html', '.json')}`, JSON.stringify(res));
}
await b.close();
