/**
 * Adds dark-mode colours to the converted styles. Each colour that must change is wrapped as
 * var(--{bg|fg|bd}-xxxx, original), and src/styles/dark.css gives those names their dark values.
 * Light mode is unchanged because the variables only exist under html[data-theme="dark"].
 * Safe to run again: wrapped colours are skipped. Run: node tools/theme/darken.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'src/styles/dark.css';
const NAMED = { white: [255, 255, 255, 1], black: [0, 0, 0, 1], navy: [0, 0, 128, 1] };
const LITERAL = String.raw`#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|rgba?\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*(?:,\s*[\d.]+\s*)?\)|(?<![\w.-])(?:white|black|navy)(?![\w-])`;
const COLOR = new RegExp(String.raw`(var\(--(?:bg|fg|bd)-[\w]+,\s*(?:var\(--token-[\w-]+,\s*(?:${LITERAL})\)|${LITERAL})\))|var\(--token-[\w-]+,\s*(${LITERAL})\)|(${LITERAL})`, 'g');

function rgba(text) {
  if (NAMED[text]) return NAMED[text];
  if (text[0] === '#') {
    let h = text.slice(1);
    if (h.length < 6) h = [...h].map((c) => c + c).join('');
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1);
  }
  const [r, g, b, a = 1] = text.match(/[\d.]+/g).map(Number);
  return [r, g, b, a];
}

function hsl([r, g, b]) {
  const [x, y, z] = [r, g, b].map((v) => v / 255);
  const max = Math.max(x, y, z), min = Math.min(x, y, z), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return [h * 60, d / (1 - Math.abs(2 * l - 1)), l];
}

/** Dark value for a colour in a role, or null when it should stay as it is. */
function darkValue(role, [r, g, b, a]) {
  const [h, s, l] = hsl([r, g, b]);
  const neutral = s < 0.2 || l > 0.93 || (h >= 200 && h <= 260);
  const css = (hue, sat, light) => `hsl(${Math.round(hue)} ${Math.round(sat * 100)}% ${Math.round(light * 100)}%${a < 1 ? ` / ${+a.toFixed(3)}` : ''})`;
  if (role === 'fg') {
    if (l >= 0.5) return null;
    return neutral ? css(38, 0.28, 0.94 - l * 0.55) : css(h, Math.min(s + 0.1, 0.85), 0.7);
  }
  if (role === 'bd') return l > 0.7 ? css(226, 0.3, 0.22) : null;
  if (l <= 0.6) return null;
  const light = l >= 0.85 ? 0.08 + Math.max(0, l - 0.9) * 0.6 : 0.13 + (0.85 - l) * 0.4;
  // Black ground; white cards become a deep navy so they lift off it.
  if (neutral) return l >= 0.97 ? css(224, 0.34, 0.11) : css(226, l >= 0.85 ? 0.14 : 0.28, l >= 0.85 ? 0.035 + Math.max(0, l - 0.9) * 0.5 : light);
  return css(h, Math.min(s, 0.55), light + 0.035);
}

/** Which role a property name gives the colours in its value. */
export function roleOf(name) {
  const n = name.toLowerCase();
  if (/shadow|filter|mask|token-/.test(n)) return null;
  if (/variable-reference/.test(n)) return 'fg';
  if (/background|backcolor|frontcolor|hovercolor/.test(n)) return 'bg';
  if (/border|outline/.test(n)) return 'bd';
  if (/color$|colour$|^fill$|^stroke$|extracted|text-fill/.test(n)) return 'fg';
  return null;
}

const used = new Map();
function wrap(role, value) {
  return value.replace(COLOR, (match, done, tokenColor, literal) => {
    if (done) {
      const [, r, name] = done.match(/var\(--(bg|fg|bd)-(\w+)/);
      used.set(`--${r}-${name}`, darkValue(r, rgba(done.match(new RegExp(LITERAL))[0])));
      return done;
    }
    const color = rgba(tokenColor ?? literal);
    const dark = darkValue(role, color);
    if (!dark) return match;
    const key = color.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('') + (color[3] < 1 ? Math.round(color[3] * 100) : '');
    used.set(`--${role}-${key}`, dark);
    return `var(--${role}-${key}, ${match})`;
  });
}

const css = (text) => text.replace(/(?<=[{;]\s*)([-\w]+)(\s*:\s*)([^;{}]+)/g, (m, name, sep, value) => (roleOf(name) ? name + sep + wrap(roleOf(name), value) : m));
const tsx = (text) =>
  text.replace(/(['"]?)(--[\w-]+|[A-Za-z]+)\1(\s*[:=]\s*\{?)(['"`])((?:(?!\4)[^\n])*)\4/g, (m, q, name, sep, quote, value) =>
    roleOf(name) ? `${q}${name}${q}${sep}${quote}${wrap(roleOf(name), value)}${quote}` : m
  );

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}

const SKIP = /(dark|season|dusk|footer|fonts|contact-desk|system|footer-site)\.css$|DisplaySettings|SiteFooter|ContactDesk|DuskLayer|api[\\/]/;
let changed = 0;
for (const file of walk('src')) {
  if (SKIP.test(file) || !/\.(css|tsx)$/.test(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  const after = file.endsWith('.css') ? css(before) : tsx(before);
  if (after !== before) { fs.writeFileSync(file, after); changed++; }
}

const lines = [...used].filter(([, v]) => v).sort().map(([k, v]) => `  ${k}: ${v};`);
fs.writeFileSync(OUT, `/* Written by tools/theme/darken.mjs. Do not edit; put hand fixes in season.css. */\nhtml[data-theme="dark"] {\n  color-scheme: dark;\n${lines.join('\n')}\n}\n`);
console.log(`${changed} files, ${lines.length} dark colours`);
