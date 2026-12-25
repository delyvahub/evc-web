import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'tests', 'baseline-snapshots');
fs.mkdirSync(OUT_DIR, { recursive: true });

const htmlFiles = fs.readdirSync(ROOT)
  .filter((f) => f.endsWith('.html'))
  .sort();

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#x200d;|&zwj;/g, '');
}

function stripTags(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

const manifest = {};

for (const file of htmlFiles) {
  const slug = path.basename(file, '.html');
  const route = slug === 'index' ? '/' : `/${slug}`;
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');

  const title = decodeEntities((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ''])[1].trim());
  const description = decodeEntities((html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) || [, ''])[1].trim());
  const ogImage = (html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']*)["']/i) || [, ''])[1].trim();
  const canonical = (html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) || [, ''])[1].trim();

  // Extract headings in order
  const headings = [...html.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map((m) => ({ tag: m[1].toLowerCase(), text: stripTags(m[2]) }))
    .filter((h) => h.text.length > 0);

  // Extract unique paragraphs
  const paragraphs = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((m) => stripTags(m[1]))
    .filter((t) => t.length > 0);

  // Extract links (text + href)
  const links = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)]
    .map((m) => ({ href: m[1].trim(), text: stripTags(m[2]) }))
    .filter((l) => l.href !== '#');

  // Extract images (src + alt)
  const images = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => {
    const tag = m[0];
    const src = (tag.match(/\bsrc=["']([^"']+)["']/i) || [, ''])[1];
    const alt = decodeEntities((tag.match(/\balt=["']([^"']*)["']/i) || [, ''])[1]);
    return { src, alt };
  }).filter((i) => i.src);

  // Extract iframes
  const iframes = [...html.matchAll(/<iframe\b[^>]*src=["']([^"']+)["'][^>]*>/gi)]
    .map((m) => decodeEntities(m[1]));

  // Extract forms (inputs/textareas/buttons)
  const forms = [...html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/gi)].map((m) => {
    const inner = m[1];
    const inputs = [...inner.matchAll(/<(?:input|textarea|select)\b[^>]*>/gi)].map((im) => {
      const t = im[0];
      return {
        tag: t.match(/^<(\w+)/i)?.[1].toLowerCase(),
        type: (t.match(/\btype=["']([^"']+)["']/i) || [, 'text'])[1],
        name: (t.match(/\bname=["']([^"']+)["']/i) || [, ''])[1],
        placeholder: decodeEntities((t.match(/\bplaceholder=["']([^"']*)["']/i) || [, ''])[1]),
        value: decodeEntities((t.match(/\bvalue=["']([^"']*)["']/i) || [, ''])[1])
      };
    });
    return { inputs };
  });

  manifest[route] = {
    file,
    slug,
    route,
    meta: { title, description, ogImage, canonical },
    headingsCount: headings.length,
    headings,
    paragraphsCount: paragraphs.length,
    uniqueParagraphs: [...new Set(paragraphs)],
    linksCount: links.length,
    uniqueLinks: [...new Map(links.map((l) => [`${l.href}|${l.text}`, l])).values()],
    uniqueImages: [...new Map(images.map((i) => [i.src, i])).values()],
    iframes: [...new Set(iframes)],
    forms
  };
}

fs.writeFileSync(
  path.join(OUT_DIR, 'content-manifest.json'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);

console.log(`Extracted verified content manifest for ${Object.keys(manifest).length} routes -> tests/baseline-snapshots/content-manifest.json`);
