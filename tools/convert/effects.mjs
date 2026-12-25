// Usage: node tools/convert/effects.mjs <moduleDir> <out.json>
// Reads the compiled page modules and maps each element class to the motion props it was authored with.
import fs from 'node:fs';
import ts from 'typescript';
const [dir, out] = process.argv.slice(2);
const result = {};
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mjs') && !/^(framer|motion|react|Particles)\./.test(x))) {
  const src = ts.createSourceFile(f, fs.readFileSync(`${dir}/${f}`, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const scope = new Map();
  const collect = (n) => {
    if (ts.isVariableDeclaration(n) && ts.isIdentifier(n.name) && n.initializer) { if (!scope.has(n.name.text)) scope.set(n.name.text, n.initializer); }
    if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.EqualsToken && ts.isIdentifier(n.left) && (ts.isObjectLiteralExpression(n.right) || ts.isArrayLiteralExpression(n.right))) { if (!scope.has(n.left.text)) scope.set(n.left.text, n.right); }
    ts.forEachChild(n, collect);
  };
  collect(src);
  const ev = (n, d = 0) => {
    if (!n || d > 8) return undefined;
    if (ts.isNumericLiteral(n)) return Number(n.text);
    if (ts.isStringLiteralLike(n)) return n.text;
    if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
    if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
    if (ts.isPrefixUnaryExpression(n)) { const v = ev(n.operand, d + 1); return n.operator === ts.SyntaxKind.MinusToken ? -v : n.operator === ts.SyntaxKind.ExclamationToken ? !v : v; }
    if (ts.isArrayLiteralExpression(n)) return n.elements.map((e) => ev(e, d + 1));
    if (ts.isIdentifier(n)) return scope.has(n.text) ? ev(scope.get(n.text), d + 1) : undefined;
    if (ts.isObjectLiteralExpression(n)) {
      const o = {};
      for (const p of n.properties) {
        if (ts.isPropertyAssignment(p)) { const v = ev(p.initializer, d + 1); if (v !== undefined) o[p.name.text ?? p.name.getText()] = v; }
        else if (ts.isSpreadAssignment(p)) Object.assign(o, ev(p.expression, d + 1) || {});
      }
      return o;
    }
  };
  const map = {}, overrides = {}, refs = {}, variantIds = {};
  // Scroll targets point at a React ref; remember which element class owns each ref.
  const findRefs = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      const p = Object.fromEntries(n.properties.filter(ts.isPropertyAssignment).map((x) => [x.name.text ?? x.name.getText(), x.initializer]));
      if (p.ref && ts.isIdentifier(p.ref) && p.className) { const c = clsOf(p.className); if (c) refs[p.ref.text] ??= c; }
      for (const [k, v] of Object.entries(p)) if (ts.isStringLiteralLike(v) && /^framer-v-/.test(v.text)) variantIds[v.text] = k;
    }
    ts.forEachChild(n, findRefs);
  };
  const clsOf = (n) => { const m = n && n.getText().match(/framer-[a-z0-9]{4,8}(?:-container)?(?![\w-])/); return m && m[0]; };
  findRefs(src);
  const visit = (n) => {
    if (ts.isObjectLiteralExpression(n)) {
      const props = n.properties.filter(ts.isPropertyAssignment);
      const get = (k) => props.find((p) => (p.name.text ?? p.name.getText()) === k)?.initializer;
      const names = props.map((p) => p.name.text ?? p.name.getText());
      const cls = clsOf(get('className'));
      const keep = names.filter((k) => /^__framer__|^while|^variants$|^transition$/.test(k));
      if (keep.length && cls) { const o = {}; for (const k of keep) { const v = ev(get(k)); if (v !== undefined) o[k.replace('__framer__', '')] = v; }
        const tt = get('__framer__transformTargets');
        if (tt && ts.isArrayLiteralExpression(tt)) o.targetRefs = tt.elements.map((e) => { const q = e.properties?.find((x) => x.name?.getText() === 'ref'); const off = e.properties?.find((x) => x.name?.getText() === 'offset'); return q ? { cls: refs[q.initializer.getText()] ?? null, offset: off ? ev(off.initializer) : 0 } : null; }); if (Object.keys(o).length) (map[cls] ??= []).push(o); }
      const ov = get('overrides');
      if (ov && ts.isObjectLiteralExpression(ov) && /__framer__/.test(ov.getText())) {
        let inner; const find = (m) => { if (!inner && ts.isObjectLiteralExpression(m)) inner = clsOf(m.properties.filter(ts.isPropertyAssignment).find((p) => p.name.getText() === 'className')?.initializer); if (!inner) ts.forEachChild(m, find); };
        const call = n.parent; if (call) { const kids = get('children'); if (kids) find(kids); }
        const v = ev(ov); if (inner) (overrides[inner] ??= []).push(v);
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(src);
  if (Object.keys(map).length || Object.keys(overrides).length) result[f.slice(0, -4)] = { map, overrides, variantIds };
}
fs.writeFileSync(out, JSON.stringify(result, null, 1));
