// Usage: node tools/convert/generate.mjs <treeDir> <effects.json>
// One-time migration tool. Emits, from the captured live pages:
//   src/sections/<page>/*.tsx   one component per page section
//   src/app/**/page.tsx         page composition and metadata
//   src/styles/site.css         rules shared by two or more pages
//   src/styles/pages/<page>.css rules used by one page
//   src/styles/text.css         deduplicated typography classes
//   src/styles/fonts.css        @font-face rules, served from /assets
//   src/components/site/*.generated.tsx  footer and icon data
import fs from 'node:fs';
import path from 'node:path';

const [treeDir, effectsFile] = process.argv.slice(2);
const effects = JSON.parse(fs.readFileSync(effectsFile, 'utf8'));
const SITE = 'https://www.evcng.com';
const pages = fs.readdirSync(treeDir).map((f) => f.replace('.json', ''));
const trees = Object.fromEntries(pages.map((p) => [p, JSON.parse(fs.readFileSync(`${treeDir}/${p}.json`, 'utf8'))]));

/* ---------------------------------------------------------------- helpers */
const rename = (s) => s.replace(/framerusercontent\.com\/[^\s"'()]*\/([\w-]+\.\w+)(\?[^\s"')]*)?/g, '$1').replace(/framer/g, 'evc');
const pascal = (s) => {
  const w = s.replace(/&/g, ' and ').replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).slice(0, 4);
  const n = w.map((x) => x[0].toUpperCase() + x.slice(1)).join('');
  return /^[A-Z]/.test(n) ? n : `Block${n}`;
};
const cls = (n) => (typeof n === 'string' ? '' : n.a.class || '');
const text = (n) => (typeof n === 'string' ? n : n.k.map(text).join(' '));
const find = (n, test) => {
  if (typeof n === 'string') return null;
  if (test(n)) return n;
  for (const k of n.k) { const r = find(k, test); if (r) return r; }
  return null;
};
const findAll = (n, test, out = []) => {
  if (typeof n === 'string') return out;
  if (test(n)) out.push(n);
  n.k.forEach((k) => findAll(k, test, out));
  return out;
};
const splitDecls = (css) => {
  const out = []; let depth = 0, q = '', cur = '';
  for (const c of css) {
    if (q) { if (c === q) q = ''; cur += c; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(') depth++; if (c === ')') depth--;
    if (c === ';' && !depth) { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
    cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.map((d) => { const i = d.indexOf(':'); return [d.slice(0, i).trim(), d.slice(i + 1).trim()]; });
};
const camel = (p) => p.replace(/^-(webkit|moz|ms)-/, (_, v) => v[0].toUpperCase() + v.slice(1) + '-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const round = (n) => Math.round(n * 1000) / 1000;

/* ------------------------------------------------------------- typography */
const textClasses = new Map();
const textClass = (decls) => {
  const key = decls.map(([k, v]) => `${k}:${rename(v)}`).join(';');
  if (!textClasses.has(key)) textClasses.set(key, `t-${textClasses.size + 1}`);
  return textClasses.get(key);
};

/* ---------------------------------------------------------------- effects */
const presets = new Map();
const clean = (t = {}) => Object.fromEntries(Object.entries(t).filter(([k, v]) => k !== 'transition' && !((k === 'opacity' || k === 'scale') ? v === 1 : v === 0) && k !== 'transformPerspective'));
const tidyTransition = (t) => { if (!t) return undefined; const { type, ...r } = t; if (r.delay === 0) delete r.delay; return type === 'spring' ? { type, stiffness: r.stiffness, damping: r.damping, mass: r.mass, ...(r.delay ? { delay: r.delay } : {}) } : { type: 'tween', ...r }; };
const usedPresetNames = new Set();
function presetName(e) {
  const def = { from: clean(e.enter), transition: tidyTransition(e.animate?.transition), once: e.animateOnce !== false, amount: e.threshold ?? 0, ...(e.enter?.transformPerspective ? { perspective: e.enter.transformPerspective } : {}), ...(e.animateOnce === false && e.exit ? { to: clean(e.exit), exitTransition: tidyTransition(e.exit.transition) } : {}) };
  const key = JSON.stringify(def);
  if (presets.has(key)) return presets.get(key).name;
  const base = `${def.from.y ? 'fadeUp' : def.from.x ? 'slideIn' : 'fadeIn'}${def.transition?.type === 'spring' ? 'Spring' : ''}${def.transition?.delay && def.transition.delay !== 0.1 ? 'Delay' + Math.round(def.transition.delay * 1000) : ''}${def.once ? '' : 'Repeat'}`;
  let name = base, i = 2; while (usedPresetNames.has(name)) name = `${base}${i++}`;
  usedPresetNames.add(name); presets.set(key, { name, def }); return name;
}
const allEffects = Object.entries(effects);
const moduleOf = {};
for (const [mod, v] of allEffects) for (const c of [...Object.keys(v.map), ...Object.keys(v.overrides)]) moduleOf[c] ??= mod;
const effectFor = (n) => {
  for (const c of cls(n).split(/\s+/)) {
    const mod = moduleOf[c]; if (!mod) continue;
    const e = (effects[mod].map[c] || []).find((x) => x.styleAppearEffectEnabled || x.styleTransformEffectEnabled);
    if (e) return e;
    for (const o of effects[mod].overrides[c] || []) for (const v of Object.values(o)) if (v?.__framer__styleAppearEffectEnabled) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k.replace('__framer__', ''), x]));
  }
};
const hoverRoots = {};
for (const v of Object.values(effects)) for (const [vc, id] of Object.entries(v.variantIds)) hoverRoots[vc] = id;
const hoverFor = (n, id) => {
  if (!id) return null;
  for (const c of cls(n).split(/\s+/)) { const mod = moduleOf[c]; for (const e of (mod && effects[mod].map[c]) || []) { const h = e.variants?.[`${id}-hover`]; if (h && Object.keys(h).length) return h; } }
  return null;
};
const allCss = pages.map((p) => trees[p].styles.map((s) => s.css).join('')).join('');
const hoverCss = new Set([...allCss.matchAll(/\.(framer-v-[a-z0-9]+)\.hover/g)].map((m) => m[1]));
const hoverable = (n) => {
  const vc = cls(n).split(/\s+/).find((c) => c.startsWith('framer-v-')); if (!vc) return null;
  const id = hoverRoots[vc]; const has = hoverCss.has(vc) || findAll(n, (x) => hoverFor(x, id)).length > 0;
  return has ? id : null;
};

/* ------------------------------------------------------------------ icons */
const icons = new Map();
const svgSource = (id) => { for (const p of pages) for (const b of trees[p].body) { const s = find(b, (n) => n.t === 'svg' && n.a.id === id); if (s) return s; } };
const serialize = (n) => (typeof n === 'string' ? n : `<${n.t}${Object.entries(n.a).map(([k, v]) => ` ${k}="${v.replace(/"/g, '&quot;')}"`).join('')}>${n.k.map(serialize).join('')}</${n.t}>`);
const iconName = (id) => {
  if (!icons.has(id)) { const s = svgSource(id); if (!s) throw new Error('icon ' + id); icons.set(id, { name: `icon${icons.size + 1}`, viewBox: s.a.viewBox, body: rename(s.k.map(serialize).join('')) }); }
  return icons.get(id).name;
};

/* -------------------------------------------------------------------- JSX */
const ATTR = { class: 'className', for: 'htmlFor', srcset: 'srcSet', tabindex: 'tabIndex', autocomplete: 'autoComplete', autocapitalize: 'autoCapitalize', autocorrect: 'autoCorrect', spellcheck: 'spellCheck', frameborder: 'frameBorder', viewbox: 'viewBox', allowfullscreen: 'allowFullScreen', 'fill-opacity': 'fillOpacity', 'stroke-width': 'strokeWidth', 'stroke-linecap': 'strokeLinecap', 'stroke-linejoin': 'strokeLinejoin', 'stroke-miterlimit': 'strokeMiterlimit', 'fill-rule': 'fillRule', 'clip-rule': 'clipRule', maxlength: 'maxLength', readonly: 'readOnly', 'xlink:href': 'xlinkHref' };
const DROP = new Set(['data-framer-name', 'data-highlight', 'data-framer-appear-id', 'data-framer-page-link-current', 'data-styles-preset', 'data-reset', 'data-framer-background-image-wrapper', 'dir', 'data-framer-original-sizes', 'data-code-component-plugin-id', 'rel', 'as', '_constraints', 'parentsize', 'rotation', 'shadows', 'layoutdependency', 'background']);
const VOID = new Set(['img', 'input', 'br', 'hr', 'source']);
const q = (raw) => qq(raw.replace(/(\d+\.\d+)\.98px/g, "$1px"));
const qq = (s) => (/["\\\n{}]/.test(s) ? `{${JSON.stringify(s)}}` : `"${s}"`);
const lit = (v, ind = '') => JSON.stringify(v, null, 1).replace(/\n\s*/g, ' ').replace(/"([A-Za-z_$][\w$]*)":/g, '$1:').replace(/"/g, "'") + ind;
const imgFile = (u) => u.split('?')[0].split('/').pop();
const href = (h) => {
  let x = h.replace(/^https?:\/\/(www\.)?evcng\.com/, '').replace(/^\.\//, '/').replace(/^tell:/, 'tel:');
  if (x === '' || x === '.') x = '/';
  return x;
};
const tidyDecls = (decls) => {
  const corners = decls.filter(([k]) => /^border-(top|bottom)-(left|right)-radius$/.test(k));
  const out = corners.length === 4 && new Set(corners.map((c) => c[1])).size === 1 ? [...decls.filter((d) => !corners.includes(d)), ['border-radius', corners[0][1]]] : decls;
  return out.map(([k, v]) => [k, v.replace(/\s*\/\*.*?\*\//g, '')]);
};
const styleProps = (input) => styleFrom(tidyDecls(input));
const styleFrom = (decls) => `{{ ${decls.map(([k, v]) => { const key = k.startsWith('--') ? `'${rename(k)}'` : camel(k); const val = /^-?[\d.]+$/.test(v) ? v : JSON.stringify(rename(v).replace(/url\(([^)]+)\)/g, (_, u) => `url(/images/${imgFile(u)})`)).replace(/^"([^'"\\]*)"$/, "'$1'"); return `${key}: ${val}`; }).join(', ')} }}`;

class Emitter {
  constructor(page) { this.page = page; this.files = new Map(); this.names = new Set(); this.appear = JSON.parse(trees[page].appear[0] || '{}'); }
  unique(base) { let n = base, i = 2; while (this.names.has(n)) n = `${base}${i++}`; this.names.add(n); return n; }

  jsx(n, ind, ctx) {
    if (typeof n === 'string') {
      if (!n) return '';
      return /^[^{}<>&"'\n]*$/.test(n) && n.trim() === n && !/ {2}/.test(n) && n ? ind + n : `${ind}{${JSON.stringify(n)}}`;
    }
    const c = cls(n);
    const special = this.special(n, ind, ctx);
    if (special !== undefined) return special;

    let tag = n.t;
    const props = [];
    let decls = splitDecls(n.a.style || '').filter(([k, v]) => !(k === 'transform' && v === 'none') && !k.startsWith('-moz-') && !k.startsWith('-corner') && k !== 'corner-shape' && k !== '--font-selector');
    let className = c.replace(/\s+/g, ' ').trim();
    // Typography variables become shared classes so the markup stays readable.
    const hoverKeys = new Set(Object.keys(hoverFor(n, hoverable(n) || ctx.hover) || {}));
    const vars = decls.filter(([k]) => k.startsWith('--') && !hoverKeys.has(k));
    if (vars.length) { decls = decls.filter((d) => !vars.includes(d)); className = `${className} ${textClass(vars)}`.trim(); }

    const offset = (n.a.style || '').match(/transform:\s*(translate[XY]?\([^)]*%[^)]*\))/)?.[1];
    const appearId = n.a['data-framer-appear-id'];
    const effect = !appearId && effectFor(n);
    const parentHover = ctx.hover;
    const ownHover = hoverable(n);
    const hoverId = ownHover || parentHover;
    const hover = hoverFor(n, hoverId);
    let cx = ownHover ? { ...ctx, hover: ownHover } : ctx;

    if (appearId && this.appear[appearId]) {
      const a = this.appear[appearId].default ?? Object.values(this.appear[appearId])[0];
      decls = decls.filter(([k]) => !['opacity', 'transform', 'will-change'].includes(k));
      ctx.use('EnterOnLoad', '@/components/motion/EnterOnLoad');
      props.push(`from={${lit(clean(a.initial))}}`, `transition={${lit(tidyTransition(a.animate.transition))}}`);
      const to = clean(a.animate); if (Object.keys(to).length) props.push(`to={${lit(to)}}`);
      if (offset) props.push(`offset="${offset}"`);
      if (a.initial.transformPerspective) props.push(`perspective={${a.initial.transformPerspective}}`);
      if (tag !== 'div') props.push(`as="${tag}"`);
      tag = 'EnterOnLoad';
    } else if (effect?.styleAppearEffectEnabled && /will-change/.test(n.a.style || '')) {
      decls = decls.filter(([k]) => !['opacity', 'transform', 'will-change'].includes(k));
      ctx.use('Reveal', '@/components/motion/Reveal');
      props.push(`effect="${presetName(effect)}"`);
      if (offset) props.push(`offset="${offset}"`);
      if (tag !== 'div') props.push(`as="${tag}"`);
      tag = 'Reveal';
    } else if (effect?.styleTransformEffectEnabled && /will-change/.test(n.a.style || '')) {
      decls = decls.filter(([k]) => !['opacity', 'transform', 'will-change'].includes(k));
      ctx.use('ScrollLinked', '@/components/motion/ScrollLinked');
      const s = effect.spring;
      props.push(`spring={{ stiffness: ${s.stiffness}, damping: ${s.damping}, mass: ${s.mass} }}`);
      if (effect.transformTrigger === 'onInView') props.push(`from={${lit(clean(effect.transformTargets[0].target))}}`);
      else {
        props.push(`threshold={${effect.transformViewportThreshold ?? 0}}`);
        props.push(`steps={[${effect.transformTargets.map((t, i) => { const r = effect.targetRefs[i]; return `{ ${r?.cls ? `target: '.${rename(r.cls)}', ` : ''}to: ${lit(clean(t.target))} }`; }).join(', ')}]}`);
      }
      if (tag !== 'div') props.push(`as="${tag}"`);
      tag = 'ScrollLinked';
    } else if (ownHover) {
      ctx.use('HoverGroup', '@/components/motion/Hover');
      if (hover) props.push(`hover={${lit(this.hoverStyle(hover))}}`);
      if (tag !== 'div') props.push(`as="${tag}"`);
      tag = 'HoverGroup';
    } else if (hover) {
      ctx.use('HoverPart', '@/components/motion/Hover');
      props.push(`hover={${lit(this.hoverStyle(hover))}}`);
      if (tag !== 'div') props.push(`as="${tag}"`);
      tag = 'HoverPart';
    }

    if (n.t === 'a' && tag === 'a') { ctx.use('SiteLink', '@/components/site/SiteLink'); tag = 'SiteLink'; }
    if (n.t === 'span' && n.a.href) { ctx.use('NestedLink', '@/components/site/NestedLink'); tag = 'NestedLink'; delete n.a.role; }
    if (n.t === 'img') { ctx.use('Img', '@/components/site/Img'); return this.img(n, ind, decls); }

    if (className) props.unshift(`className=${q(rename(className))}`);
    if (decls.length) props.push(`style=${styleProps(decls)}`);
    for (const [k, v] of Object.entries(n.a)) {
      if (k === 'class' || k === 'style' || DROP.has(k) || (k === 'tabindex' && v === '0' && n.t !== 'input')) continue;
      if (k === 'href') { props.push(`href=${q(href(v))}`); continue; }
      if ((k === 'id' && v.startsWith('undefined')) || (k === 'name' && !['input', 'textarea', 'select'].includes(n.t))) continue;
      if (k === 'data-framer-component-type' && v !== 'RichTextContainer') continue;
      if (k === 'target' && v !== '_blank') continue;
      if (k === 'value' && n.t === 'input' && v === '') continue;
      if (/^(borderradius|bottomleftradius|bottomrightradius|topleftradius|toprightradius|height|width)$/.test(k) && n.t === 'div') continue;
      const name = ATTR[k] ?? (k.startsWith('data-') || k.startsWith('aria-') ? rename(k) : k.replace(/-([a-z])/g, (_, x) => x.toUpperCase()));
      props.push(v === '' && ['required', 'selected', 'disabled'].includes(k) ? name : `${name}=${q(rename(v))}`);
    }
    const attrs = props.length ? (props.join(' ').length + ind.length + tag.length > 110 ? `\n${props.map((p) => `${ind}  ${p}`).join('\n')}\n${ind}` : ` ${props.join(' ')}`) : '';
    if (VOID.has(n.t)) return `${ind}<${tag}${attrs}${attrs.endsWith(ind) && attrs.includes('\n') ? '' : ' '}/>`;
    const kids = this.children(n, `${ind}  `, cx);
    if (!kids) return `${ind}<${tag}${attrs}${attrs.includes('\n') ? '' : ' '}/>`;
    // Inline text must not gain whitespace from line breaks.
    return `${ind}<${tag}${attrs}>\n${kids}\n${ind}</${tag}>`;
  }

  hoverStyle(h) {
    return Object.fromEntries(Object.entries(h).map(([k, v]) => [rename(k), typeof v === 'string' ? rename(v.replace(/\s*\/\*.*?\*\//g, '')) : v]));
  }

  children(n, ind, ctx) {
    const out = [];
    n.k.forEach((k, i) => {
      if (typeof k === 'string') {
        if (!k) return;
        // JSX trims line-edge whitespace, so keep meaningful spaces explicit.
        out.push(/^\s|\s$/.test(k) || n.k.length > 1 ? `${ind}{${JSON.stringify(k)}}` : this.jsx(k, ind, ctx));
      } else {
        const j = this.component(k, ind, ctx); if (j) out.push(j);
      }
    });
    return out.join('\n');
  }

  img(n, ind, decls) {
    const d = Object.fromEntries(decls);
    const p = [`src="/images/${imgFile(n.a.src)}"`, `width={${n.a.width || 0}}`, `height={${n.a.height || 0}}`];
    if (n.a.sizes) p.push(`sizes=${q(n.a.sizes)}`);
    if (n.a.alt) p.push(`alt=${q(n.a.alt)}`);
    if (n.a.loading === 'lazy') p.push('lazy');
    const st = decls.filter(([k]) => k !== 'corner-shape'); if (st.length) p.push(`style=${styleProps(st)}`);
    void d; return `${ind}<Img ${p.join(' ')} />`;
  }

  // Shared or interactive pieces that have hand-written components.
  special(n, ind, ctx) {
    const c = cls(n);
    if (/framer-(NJE4H|pnUN7|xg7aJ)\b/.test(c)) return ''; // off-canvas loader, never visible on live
    if ('data-framer-background-image-wrapper' in n.a) {
      if (n.k[0]?.t === 'img') {
        const im = n.k[0], d = Object.fromEntries(splitDecls(im.a.style || ''));
        ctx.use('CoverImage', '@/components/site/Img');
        const p = [`src="/images/${imgFile(im.a.src)}"`, `width={${im.a.width || 0}}`, `height={${im.a.height || 0}}`];
        if (im.a.sizes) p.push(`sizes=${q(im.a.sizes)}`);
        if (im.a.alt) p.push(`alt=${q(im.a.alt)}`);
        if (d['object-fit'] !== 'cover') p.push(`fit="${d['object-fit']}"`);
        if (d['object-position'] && d['object-position'] !== 'center') p.push(`position="${d['object-position']}"`);
        if (im.a.loading === 'lazy') p.push('lazy');
        return `${ind}<CoverImage ${p.join(' ')} />`;
      }
      delete n.a['data-framer-background-image-wrapper'];
    }
    if (n.t === 'nav' && c.includes('framer-wjTIE')) {
      ctx.use('SiteNav', '@/components/site/SiteNav');
      const l = c.includes('v-3hafos') ? 'desktop' : c.includes('v-13yc28r') ? 'phone' : 'tablet';
      return `${ind}<SiteNav layout="${l}" />`;
    }
    if (n.t === 'footer' && c.includes('framer-VBROR') && !ctx.footer) {
      ctx.use('SiteFooter', '@/components/site/SiteFooter');
      const l = c.includes('v-lkz044') ? 'desktop' : c.includes('v-12zkjhk') ? 'phone' : 'tablet';
      return `${ind}<SiteFooter layout="${l}" />`;
    }
    if (c.includes('framer-9krk4')) {
      ctx.use('GlowButton', '@/components/site/GlowButton');
      const bg = splitDecls(n.a.style || '').find(([k]) => k === 'background-color')?.[1] || '';
      const w = splitDecls(n.a.style || '').filter(([k]) => ['width', 'height'].includes(k));
      return `${ind}<GlowButton href=${q(href(n.a.href || '#'))}${n.a.target === '_blank' ? ' newTab' : ''}${/f57f25|245, 127, 37/.test(bg) ? '' : ` fill=${q(bg)}`}${w.length ? ` style=${styleProps(w)}` : ''}>${text(n).trim()}</GlowButton>`;
    }
    if (c.includes('framer-YpM38')) {
      ctx.use('MovingLight', '@/components/motion/MovingLight');
      const inner = n.k[1]; const g = (x, k) => splitDecls(x?.a.style || '').find(([a]) => a === k)?.[1];
      return `${ind}<MovingLight radius={${parseFloat(g(n, 'border-bottom-left-radius')) || 0}} background=${q(rename(g(inner, 'background-color') || ''))} light=${q(rename(g(n.k[0], 'background') || g(n.k[0], 'background-image') || ''))} base=${q(rename(g(n, 'background-color') || ''))} />`;
    }
    if (n.t === 'div' && n.k[0]?.k?.[0]?.t === 'canvas') {
      ctx.use('ParticleField', '@/components/motion/ParticleField');
      const bg = splitDecls(n.a.style).find(([k]) => k === 'background-color')?.[1];
      return `${ind}<ParticleField background=${q(bg)} />`;
    }
    if (n.t === 'div' && /touch-action:\s*none/.test(n.a.style || '') && /preserve-3d/.test(n.a.style)) {
      ctx.use('DragRotate', '@/components/motion/DragRotate');
      return `${ind}<DragRotate>\n${this.children(n, `${ind}  `, ctx)}\n${ind}</DragRotate>`;
    }
    if (/perspective:\s*1000px/.test(n.a.style || '')) {
      ctx.use('FlipCard', '@/components/site/FlipCard');
      const [front, back] = n.k[0].k; const g = (x, k) => splitDecls(x.a.style).find(([a]) => a === k)?.[1];
      return `${ind}<FlipCard front=${q(text(front))} back=${q(text(back))} icon=${q(text(n.k[1]).trim())} frontColor=${q(g(front, 'background-color'))} backColor=${q(g(back, 'background-color'))} textColor=${q(g(front, 'color'))} frontSize={${parseFloat(g(front, 'font-size'))}} backSize={${parseFloat(g(back, 'font-size'))}} />`;
    }
    if (c.includes('framer-6GXqk')) {
      ctx.use('ProjectTabs', '@/components/site/ProjectTabs');
      return `${ind}<ProjectTabs layout="${c.includes('v-1tyw1uh') ? 'desktop' : /v-(6tfr4t|jyspa7|1xfduip|1oqxtet)/.test(c) ? 'phone' : 'tablet'}" />`;
    }
    if (n.t === 'article') {
      ctx.use('VideoPlayer', '@/components/site/VideoPlayer');
      const src = find(n, (x) => x.t === 'iframe').a.src;
      return `${ind}<VideoPlayer videoId="${src.match(/embed\/([\w-]+)/)[1]}" radius={${parseFloat(splitDecls(n.a.style).find(([k]) => k === 'border-radius')?.[1]) || 0}} />`;
    }
    if (n.t === 'iframe') return `${ind}<iframe title="EVC office map" loading="lazy" style={{ height: '100%', width: '100%', border: 0 }} src=${q(n.a.src)} />`;
    if (n.t === 'svg' && n.k[0]?.t === 'use') {
      ctx.use('Icon', '@/components/site/Icon');
      return `${ind}<Icon name="${iconName(n.k[0].a.href.slice(1))}" />`;
    }
    if (n.t === 'form') {
      if (find(n, (x) => cls(x).includes('framer-custom-input'))) { ctx.use('NewsletterForm', '@/components/site/NewsletterForm'); return `${ind}<NewsletterForm${/flex-direction:\s*column/.test(n.a.style) ? ' stacked' : ''} />`; }
      if (c === 'form') return undefined;
      ctx.use('LeadForm', '@/components/site/LeadForm');
      const kids = { ...n, k: n.k.filter((k) => !(k.t === 'input' && k.a.tabindex === '-1')) };
      const id = n.a['data-framer-appear-id'];
      const a = id && this.appear[id]?.default;
      return `${ind}<LeadForm className="${rename(c)}" source="${this.page}"${a ? ` from={${lit(clean(a.initial))}} transition={${lit(tidyTransition(a.animate.transition))}}` : ''}>\n${this.children(kids, `${ind}  `, ctx)}\n${ind}</LeadForm>`;
    }
    if (c === 'form-container') { ctx.use('InspectionForm', '@/components/site/InspectionForm'); return `${ind}<InspectionForm />`; }
    if (n.t === 'button' && n.a.type === 'submit') {
      ctx.use('SubmitButton', '@/components/site/LeadForm');
      const decls = splitDecls(n.a.style || '').filter(([k]) => k !== 'opacity');
      const id = hoverRoots[c.split(/\s+/).find((x) => x.startsWith('framer-v-'))];
      const h = hoverFor(n, id);
      return `${ind}<SubmitButton className="${rename(c)}"${h ? ` hoverColor=${q(rename(h.backgroundColor))}` : ''} style=${styleProps(decls)}>\n${this.children(n, `${ind}  `, ctx)}\n${ind}</SubmitButton>`;
    }
    if (n.t === 'section' && find(n, (x) => x.t === 'fieldset')) {
      ctx.use('Slideshow', '@/components/motion/Slideshow');
      const ul = find(n, (x) => x.t === 'ul');
      const items = ul.k.slice(0, ul.k.length / 4).map((li) => li.k[0]);
      const w = splitDecls(items[0].a.style).find(([k]) => k === 'width')[1];
      const per = w === '100%' ? 1 : Math.round(100 / parseFloat(w.match(/([\d.]+)%/)[1]));
      const strip = ['flex-shrink', 'user-select', 'width', 'height', 'opacity', 'visibility', 'transform', 'transform-origin'];
      const body = items.map((it) => { it.a.style = splitDecls(it.a.style).filter(([k]) => !strip.includes(k)).map((x) => x.join(':')).join(';'); return this.jsx(it, `${ind}  `, ctx); }).join('\n');
      const start = per === 4 || per === 3 ? 4 : ctx.phone ? 1 : 2;
      return `${ind}<Slideshow perView={${per}} gap={${parseFloat(splitDecls(ul.a.style).find(([k]) => k === 'gap')[1])}} startFrom={${start}}${/mask-image/.test(n.a.style) ? ' fade' : ''}${/grab/.test(ul.a.style) ? ' draggable' : ''}>\n${body}\n${ind}</Slideshow>`;
    }
    if (n.t === 'section' && n.k[0]?.t === 'ul' && n.k.length === 1) {
      ctx.use('Ticker', '@/components/motion/Ticker');
      const ul = n.k[0]; const gap = parseFloat(splitDecls(ul.a.style).find(([k]) => k === 'gap')[1]);
      const pad = parseFloat(splitDecls(n.a.style).find(([k]) => k === 'padding')?.[1]) || 0;
      const lis = ul.k.filter((k) => k.a?.['aria-hidden'] !== 'true');
      const align = splitDecls(ul.a.style).find(([k]) => k === 'place-items')?.[1] || 'center';
      return `${ind}<Ticker speed={20} gap={${gap}} padding={${pad}} align="${align}"${/mask-image/.test(n.a.style) ? ' fade' : ''}>\n${lis.map((li) => this.children(li, `${ind}  `, ctx)).join('\n')}\n${ind}</Ticker>`;
    }
    if (n.t === 'link' || n.t === 'style') return '';
    if (c.trim() === '' && n.t === 'div' && !n.k.length && !n.a.style) return '';
    return undefined;
  }

  // Large blocks get their own file so no component becomes unreadable.
  component(n, ind, ctx) {
    if (/ssr-variant/.test(cls(n))) {
      const m = cls(n).match(/hidden-\w+/g) || [];
      const seen = this.hashes.map((h, i) => (m.includes(`hidden-${h}`) ? '' : i)).filter((x) => x !== '');
      const L = this.hashes.length;
      const suffix = !m.length || seen.length === L ? ctx.suffix || '' : seen.every((i) => i === L - 1) ? 'Phone' : seen.every((i) => i === L - 2) ? 'Tablet' : seen.every((i) => i >= L - 2) ? 'Compact' : seen.every((i) => i === 0) ? 'Wide' : 'Desktop';
      const inner = this.children(n, `${ind}  `, { ...ctx, suffix, phone: ctx.phone || m.length === 3 && !m.includes(`hidden-${this.phoneHash}`) });
      if (!inner.trim()) return '';
      if (!m.length) return inner.replace(/^ {2}/gm, '');
      return `${ind}<div className="${cls(n)}">\n${inner}\n${ind}</div>`;
    }
    const probe = { imports: new Map(), use(k, v) { this.imports.set(k, v); } };
    const code = this.jsx(n, ind, { ...ctx, use: probe.use.bind(probe) });
    if (!code.trim()) return '';
    const lines = code.split('\n').length;
    if (lines < 90 || ctx.root === n || ctx.hover) { for (const [k, v] of probe.imports) ctx.use(k, v); return code; }
    const heading = find(n, (x) => /^h[1-4]$/.test(x.t));
    const generic = /^(container|content|txt|text|frame|wrapper-filled|wrapped|desktop|phone|tablet|image|1|2|variant 1|vertical|horizontal|card|section|about|explore|experiences|projects|hero-container|testimonials|faq|process|header)$/i;
    const raw = n.a['data-framer-name'];
    const name = this.unique(this.label(n, raw && !generic.test(raw) && !/^(desktop|phone|tablet|mobile|framer)/i.test(raw) && raw.length < 26 ? raw : heading && text(heading)) + (ctx.suffix || ''));
    this.write(name, code.replace(new RegExp(`^${ind}`, 'gm'), '    '), probe.imports);
    ctx.use(name, `./${name}`);
    return `${ind}<${name} />`;
  }

  label(n, preferred) {
    if (preferred && preferred.trim()) return pascal(preferred);
    const first = find(n, (x) => x.t === 'p' && text(x).trim().length > 3);
    return first ? pascal(text(first)) : 'Media';
  }

  write(name, code, imports) {
    // A module that draws nothing but plain markup stays a server component.
    const imp = [...groupImports(imports)].join('\n');
    this.files.set(name, `${imp}${imp ? '\n\n' : ''}export function ${name}() {\n  return (\n${code}\n  );\n}\n`);
  }
}
function groupImports(m) {
  const by = {}; for (const [k, v] of m) (by[v] ??= []).push(k);
  return Object.entries(by).sort(([a], [b]) => (a.startsWith('.') ? 1 : 0) - (b.startsWith('.') ? 1 : 0) || a.localeCompare(b)).map(([v, k]) => `import { ${k.sort().join(', ')} } from '${v}';`);
}

/* ------------------------------------------------------------------ pages */
const out = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
fs.rmSync('src/sections', { recursive: true, force: true });
fs.rmSync('src/styles/pages', { recursive: true, force: true });

const sectionFiles = new Map(), pageFiles = new Map();
for (const p of pages) {
  const e = new Emitter(p), t = trees[p];
  const bps = t.appear[1] ? JSON.parse(t.appear[1]) : [];
  e.hashes = bps.map((b) => b.hash);
  e.phoneHash = bps.at(-1)?.hash;
  const root = find(t.body[0], (n) => 'data-framer-root' in n.a) ?? t.body.map((b) => find(b, (n) => 'data-framer-root' in n.a)).find(Boolean);
  const imports = new Map(); const ctx = { use: (k, v) => imports.set(k, v.startsWith('./') ? `@/sections/${p}/${v.slice(2)}` : v), root };
  const parts = root.k.map((k) => {
    const probe = new Map();
    if (typeof k === 'string') return '';
    const isChrome = find(k, (n) => (n.t === 'nav' && cls(n).includes('wjTIE')) || (n.t === 'footer' && cls(n).includes('VBROR')));
    if (isChrome || /ssr-variant/.test(cls(k))) return e.component(k, '      ', ctx);
    const code = e.jsx(k, '    ', { root: k, use: (a, b) => probe.set(a, b) });
    if (!code.trim() || !/<[A-Z]|[a-z]{3}/.test(code) || !text(k).trim() && !find(k, (n) => ['img', 'canvas', 'iframe', 'svg'].includes(n.t))) return '';
    if (code.split('\n').length < 6) { for (const [a, b] of probe) ctx.use(a, b); return code.replace(/^/gm, '  '); }
    const h = find(k, (x) => /^h[1-3]$/.test(x.t));
    const name = e.unique(e.label(k, h && text(h)));
    e.write(name, code, probe); ctx.use(name, `./${name}`);
    return `      <${name} />`;
  }).filter((x) => x.trim());
  sectionFiles.set(p, e.files);

  const bg = t.styles.find((s) => /html-style/.test(s.attrs))?.css.match(/background:\s*([^;]+);/)?.[1];
  const meta = (k) => t.meta.find((m) => m.name === k || m.property === k)?.content;
  const route = p === 'index' ? '/' : `/${p}`;
  const css = `import '@/styles/pages/${p}.css';`;
  const file = p === 'index' ? 'src/app/page.tsx' : p === '404' ? 'src/app/not-found.tsx' : `src/app/${p}/page.tsx`;
  imports.set('PageShell', '@/components/site/PageShell'); imports.set('pageMetadata', '@/lib/metadata');
  const fn = p === 'index' ? 'HomePage' : p === '404' ? 'NotFoundPage' : `${pascal(p)}Page`;
  pageFiles.set(p, { file, code: `${groupImports(imports).join('\n')}\n${css}\n\nexport const metadata = pageMetadata({\n  path: '${route}',\n  title: ${JSON.stringify((t.title || '').trim())},\n  description: ${JSON.stringify(meta('description') || '')}${p === '404' ? ',\n  noindex: true' : ''}\n});\n\n${/width=\d/.test(meta('viewport') || '') ? `export const viewport = { width: ${meta('viewport').split('=')[1]} };\n\n` : ''}export default function ${fn}() {\n  return (\n    <PageShell className="${rename(cls(root))}"${bg ? ` background=${q(bg)}` : ''}>\n${parts.join('\n')}\n    </PageShell>\n  );\n}\n` });
}

/* Identical sections used by several pages (or twice on one) live in src/sections/shared. */
{
  const shared = new Map(); const taken = new Set([...sectionFiles.values()].flatMap((files) => [...files.keys()]));
  const norm = (name, code) => code.replace(new RegExp(`export function ${name}\\(`), 'export function $(');
  for (let moved = true; moved; ) {
    moved = false;
    const groups = new Map();
    for (const [p, files] of sectionFiles) for (const [name, code] of files) if (!/from '\.\//.test(code)) { const k = norm(name, code); groups.set(k, [...(groups.get(k) || []), { p, name, code }]); }
    for (const list of groups.values()) {
      if (list.length < 2) continue;
      const base = list[0].name.replace(/\d+$/, ''); let name = base, i = 2; while (taken.has(name)) name = `${base}${i++}`; taken.add(name);
      shared.set(name, list[0].code.replace(`export function ${list[0].name}(`, `export function ${name}(`));
      for (const x of list) {
        const files = sectionFiles.get(x.p); files.delete(x.name);
        const swap = (code) => {
          const lines = code.split('\n'); const at = lines.findIndex((l) => l === `import { ${x.name} } from './${x.name}';` || l === `import { ${x.name} } from '@/sections/${x.p}/${x.name}';`);
          if (at < 0) return code;
          const line = `import { ${name} } from '@/sections/shared/${name}';`;
          if (lines.includes(line)) lines.splice(at, 1); else lines[at] = line;
          return lines.join('\n').replace(new RegExp(`<${x.name} />`, 'g'), `<${name} />`);
        };
        for (const [n, c] of files) files.set(n, swap(c));
        const page = pageFiles.get(x.p); page.code = swap(page.code);
      }
      moved = true;
    }
  }
  for (const [name, code] of shared) out(`src/sections/shared/${name}.tsx`, code);
  for (const [p, files] of sectionFiles) for (const [name, code] of files) out(`src/sections/${p}/${name}.tsx`, code);
  for (const { file, code } of pageFiles.values()) out(file, code);
}

/* ----------------------------------------------------------------- footer */
{
  const e = new Emitter('index'); e.hashes = []; const imports = new Map(); const blocks = {};
  for (const n of findAll(trees.index.body[0], (x) => x.t === 'footer')) {
    const l = cls(n).includes('v-lkz044') ? 'desktop' : cls(n).includes('v-12zkjhk') ? 'phone' : 'tablet';
    blocks[l] = e.jsx(n, '    ', { footer: true, root: n, hover: null, use: (k, v) => imports.set(k, v) });
  }
  const P = { desktop: 'DesktopFooter', tablet: 'TabletFooter', phone: 'PhoneFooter' };
  for (const [name, code] of e.files) out(`src/components/site/footer/${name}.tsx`, code);
  out('src/components/site/SiteFooter.tsx', `${groupImports(new Map([...imports].map(([k, v]) => [k, v.replace('./', './footer/')]))).join('\n')}\n\nexport function SiteFooter({ layout }: { layout: 'desktop' | 'tablet' | 'phone' }) {\n  if (layout === 'phone') return <PhoneFooter />;\n  if (layout === 'tablet') return <TabletFooter />;\n  return <DesktopFooter />;\n}\n\n${Object.entries(blocks).map(([l, c]) => `function ${P[l]}() {\n  return (\n${c}\n  );\n}\n`).join('\n')}`);
}

/* ------------------------------------------------------------------ icons */
out('src/components/site/icons.generated.ts', `// Vector artwork extracted from the original site.\nexport const ICONS = {\n${[...icons.values()].map((i) => `  ${i.name}: { viewBox: ${JSON.stringify(i.viewBox || '')}, body: ${JSON.stringify(i.body)} }`).join(',\n')}\n} as const;\n\nexport type IconName = keyof typeof ICONS;\n`);

/* ---------------------------------------------------------- motion presets */
out('src/components/motion/presets.ts', `// Timing values taken from the original site's published animation settings.\nimport type { TargetAndTransition, Transition } from 'framer-motion';\n\nexport interface RevealPreset {\n  from: TargetAndTransition;\n  transition?: Transition;\n  /** Play once, or again each time the element re-enters the viewport. */\n  once: boolean;\n  /** Share of the element (or viewport, if smaller) that must be visible. */\n  amount: number;\n  perspective?: number;\n  to?: TargetAndTransition;\n  exitTransition?: Transition;\n}\n\nexport const REVEAL = {\n${[...presets.values()].map(({ name, def }) => `  ${name}: ${lit(def)}`).join(',\n')}\n} satisfies Record<string, RevealPreset>;\n\nexport type RevealEffect = keyof typeof REVEAL;\n`);

/* -------------------------------------------------------------------- css */
const splitRules = (css) => {
  const r = []; let d = 0, s = 0, qq = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (qq) { if (c === qq && css[i - 1] !== '\\') qq = ''; continue; }
    if (c === '"' || c === "'") qq = c;
    else if (c === '{') d++;
    else if (c === '}' && !--d) { r.push(css.slice(s, i + 1).trim()); s = i + 1; }
    else if (c === ';' && !d) { r.push(css.slice(s, i + 1).trim()); s = i + 1; }
  }
  return r.filter(Boolean);
};
const count = new Map(), perPage = {};
for (const p of pages) {
  const css = trees[p].styles.filter((s) => /breakpoint-css|ssr-minified/.test(s.attrs)).map((s) => s.css).join('');
  // The source has an unparseable 1200-1224px query, so the widest layout takes over from 1200px.
  const broken = /1224\.81\.98px/.test(css);
  perPage[p] = splitRules(css).map((r) => (broken && /\{\s*\.hidden-/.test(r) ? r.replace('(min-width: 1225.81px)', '(min-width: 1200px)') : r)).filter((r) => !/__framer-badge|__framer-editorbar|^\.framer-(6jWyo|hcsc7|g7oZR|bmpgw8)/.test(r));
  for (const r of new Set(perPage[p])) count.set(r, (count.get(r) || 0) + 1);
}
const shared = []; const seen = new Set();
for (const p of ['index', ...pages.filter((x) => x !== 'index')]) for (const r of perPage[p]) if (count.get(r) > 1 && !seen.has(r)) { seen.add(r); shared.push(r); }
const localUrls = (s) => s.replace(/https:\/\/framerusercontent\.com\/images\/([\w-]+\.\w+)(\?[^)"']*)?/g, '/images/$1').replace(/https:\/\/framerusercontent\.com\/[^)"']*\/([\w-]+\.\w+)/g, '/assets/$1');
const pretty = (rs) => rename(localUrls(rs.join('\n'))) + '\n';
out('src/styles/site.css', `/* Layout and component rules shared by two or more pages. */\n${pretty(shared)}`);
for (const p of pages) out(`src/styles/pages/${p}.css`, pretty(perPage[p].filter((r) => count.get(r) === 1)));
out('src/styles/text.css', `/* Typography set per text block. !important mirrors the inline precedence it replaces. */\n${[...textClasses].map(([k, c]) => `.${c}{${splitDecls(k).map(([a, b]) => `${rename(a)}:${b.replace(/\s*\/\*.*?\*\//g, '')}!important`).join(';')}}`).join('\n')}\n`);

/* ------------------------------------------------------------------ fonts */
const fontCss = trees.index.styles.find((s) => /font-css/.test(s.attrs)).css;
const used = new Set([...[...textClasses.keys()].join(';').matchAll(/font-family[\w-]*:"([^"]+)"/g), ...allCss.matchAll(/font-family[\w-]*:\s*"([^"]+)"/g)].map((m) => m[1]));
for (const p of pages) for (const m of JSON.stringify(trees[p].body).matchAll(/font-family:\\"([^"\\]+)\\"/g)) used.add(m[1]);
['Inter', 'Rethink Sans'].forEach((f) => used.add(f)); used.forEach((f) => used.add(f.replace(/ Placeholder$/, '') + ' Placeholder'));
const faces = new Set(); const missing = new Set();
for (const p of pages) for (const r of splitRules(trees[p].styles.find((s) => /font-css/.test(s.attrs)).css.replace(/\/\*[\s\S]*?\*\//g, ''))) {
  const fam = r.match(/font-family:\s*["']?([^"';}]+)/)?.[1]; if (!r.startsWith('@font-face') || !used.has(fam)) continue;
  const local = r.replace(/https:\/\/[^)"']*\/([\w-]+\.woff2?)/g, (u, f) => { if (!fs.existsSync(`public/assets/${f}`)) { missing.add(u); return u; } return `/assets/${f}`; });
  faces.add(local.replace(/\s+/g, ' '));
}
void fontCss;
out('src/styles/fonts.css', `/* Self-hosted fonts. Browsers fetch only the files a page uses. */\n${[...faces].join('\n')}\n`);
fs.writeFileSync('.backup/missing-fonts.txt', [...missing].join('\n'));
console.log({ pages: pages.length, sections: fs.readdirSync('src/sections', { recursive: true }).filter((f) => f.endsWith('.tsx')).length, sharedRules: shared.length, textClasses: textClasses.size, icons: icons.size, presets: [...presets.values()].map((x) => x.name), faces: faces.size, missingFonts: missing.size, families: [...used].filter((f) => !/Placeholder/.test(f)) });
