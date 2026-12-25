import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');

function walk(dir, filterFn = () => true, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filterFn, out);
    else if (filterFn(full)) out.push(full);
  }
  return out;
}

function resolveLocalAsset(urlPath) {
  const clean = urlPath.split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) return false;
  const p1 = path.join(PUBLIC, clean);
  if (fs.existsSync(p1) && fs.statSync(p1).isFile()) return true;
  const p2 = path.join(ROOT, clean);
  if (fs.existsSync(p2) && fs.statSync(p2).isFile()) return true;
  return false;
}

function resolveInternalRoute(href) {
  const clean = href.split('?')[0].split('#')[0];
  if (!clean || clean === '/' || clean === '/en' || clean === '/en/') return true;
  let lookup = clean;
  if (lookup.startsWith('/en/')) lookup = lookup.slice(3);
  const trimmed = lookup.replace(/\/+$/, '');
  if (fs.existsSync(path.join(PUBLIC, lookup))) return true;
  if (fs.existsSync(path.join(ROOT, lookup))) return true;
  if (fs.existsSync(path.join(ROOT, trimmed + '.html'))) return true;
  if (fs.existsSync(path.join(ROOT, trimmed, 'index.html'))) return true;
  return false;
}

export function verifySite() {
  const errors = [];
  const rootHtmlFiles = fs.readdirSync(ROOT)
    .filter((f) => f.endsWith('.html'))
    .sort()
    .map((f) => path.join(ROOT, f));

  if (rootHtmlFiles.length !== 25) {
    errors.push(`Expected 25 root HTML files, found ${rootHtmlFiles.length}`);
  }

  for (const file of rootHtmlFiles) {
    const rel = path.relative(ROOT, file);
    const base = path.basename(file, '.html');
    const html = fs.readFileSync(file, 'utf8');

    // 1. Parity with directory mirror
    if (base !== 'index') {
      const dirFile = path.join(ROOT, base, 'index.html');
      if (!fs.existsSync(dirFile)) {
        errors.push(`Missing directory mirror: ${base}/index.html`);
      } else if (fs.readFileSync(dirFile, 'utf8') !== html) {
        errors.push(`Parity mismatch between ${rel} and ${base}/index.html`);
      }
    }

    // 2. No Framer staging domain references
    if (html.includes('evc-cloudflare-workers.framer.website')) {
      errors.push(`${rel}: still contains evc-cloudflare-workers.framer.website`);
    }
    if (html.includes('api.framer.com/forms')) {
      errors.push(`${rel}: still contains api.framer.com/forms`);
    }

    // 3. SEO tags
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`${rel}: missing or empty <title>`);
    }
    const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`${rel}: missing meta description`);
    }
    const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
    if (!canonicalMatch || !canonicalMatch[1].startsWith('https://www.evcng.com/')) {
      errors.push(`${rel}: invalid canonical URL (${canonicalMatch ? canonicalMatch[1] : 'missing'})`);
    }
    if (base === '404' && !/<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
      errors.push(`${rel}: 404 page must have noindex robots meta tag`);
    }

    // 4. Local asset check
    const assetRegex = /(?:src|href)=["'](\/(?:images|assets|sites|favicon\.ico|robots\.txt|sitemap\.xml)[^"' ]*)["']|url\(["']?(\/(?:images|assets|sites)[^"') ]*)["']?\)/gi;
    let m;
    while ((m = assetRegex.exec(html)) !== null) {
      const u = m[1] || m[2];
      if (!resolveLocalAsset(u)) {
        errors.push(`${rel}: missing local asset ${u}`);
      }
    }

    // 5. Internal links & target="_blank" security
    const aRegex = /<a\b[^>]*href=["']([^"']*)["'][^>]*>/gi;
    while ((m = aRegex.exec(html)) !== null) {
      const tag = m[0];
      const href = m[1].trim();
      if (/^tell:/i.test(href) || /^javascript:/i.test(href)) {
        errors.push(`${rel}: invalid link scheme ${href}`);
      } else if (href.startsWith('/') && !href.startsWith('//')) {
        if (!resolveInternalRoute(href)) {
          errors.push(`${rel}: broken internal link ${href}`);
        }
      } else if (href.startsWith('./') || href.startsWith('../')) {
        const norm = '/' + href.replace(/^\.+\//, '');
        if (!resolveInternalRoute(norm)) {
          errors.push(`${rel}: broken relative internal link ${href}`);
        }
      }
      if (/target=["']_blank["']/i.test(tag) && !/rel=["'][^"']*noopener/i.test(tag)) {
        errors.push(`${rel}: target="_blank" link missing rel="noopener"`);
      }
    }
  }

  // 6. JS/MJS assets & endpoint check
  const allMjs = walk(path.join(PUBLIC, 'sites'), (f) => f.endsWith('.mjs') || f.endsWith('.js'));
  for (const file of allMjs) {
    const rel = path.relative(ROOT, file);
    const code = fs.readFileSync(file, 'utf8');
    if (code.includes('api.framer.com/forms')) {
      errors.push(`${rel}: still points to api.framer.com/forms`);
    }
    const localRefRegex = /[`"'](\/(?:images|assets|sites)\/[^`"'\s),]+)[`"']/g;
    let m;
    while ((m = localRefRegex.exec(code)) !== null) {
      if (!resolveLocalAsset(m[1])) {
        errors.push(`${rel}: missing local asset ${m[1]}`);
      }
    }
  }

  // 7. Sitemap parity
  const sitemapPath = path.join(PUBLIC, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    errors.push('Missing public/sitemap.xml');
  } else {
    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const sitemapSlugs = new Set(locs.map((u) => new URL(u).pathname.replace(/\/+$/, '') || '/'));
    const diskSlugs = new Set(
      rootHtmlFiles
        .map((f) => path.basename(f, '.html'))
        .filter((b) => b !== '404')
        .map((b) => (b === 'index' ? '/' : '/' + b))
    );
    for (const s of sitemapSlugs) if (!diskSlugs.has(s)) errors.push(`sitemap.xml contains missing route: ${s}`);
    for (const s of diskSlugs) if (!sitemapSlugs.has(s)) errors.push(`sitemap.xml is missing route: ${s}`);
  }

  // 8. Syntax check server.js and lib modules
  for (const jsFile of ['server.js', 'lib/env.js', 'lib/ecosystem.js', 'lib/integrations.js']) {
    try {
      execFileSync(process.execPath, ['--check', path.join(ROOT, jsFile)], { stdio: 'pipe' });
    } catch (err) {
      errors.push(`${jsFile} syntax error: ${err.stderr?.toString() || err.message}`);
    }
  }

  return {
    ok: errors.length === 0,
    checkedHtml: rootHtmlFiles.length,
    checkedMjs: allMjs.length,
    errors
  };
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('verify-site.mjs')) {
  const result = verifySite();
  if (!result.ok) {
    console.error(`Site verification FAILED (${result.errors.length} error(s)):`);
    for (const e of result.errors.slice(0, 50)) {
      console.error('  -', e);
    }
    if (result.errors.length > 50) {
      console.error(`  ... and ${result.errors.length - 50} more.`);
    }
    process.exit(1);
  }
  console.log(`Site verification PASSED: ${result.checkedHtml} HTML pages (+24 dir mirrors), ${result.checkedMjs} JS modules, sitemap, SEO, links, security attributes, and server syntax all green.`);
}
