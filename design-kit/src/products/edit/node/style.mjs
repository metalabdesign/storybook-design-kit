// Colour and spacing edits (Node only): put a design system token where one colour or spacing value is typed in the code.
// The value must be typed exactly once among the story file, the screen's own component file and the CSS files they
// import, under a property of that kind (color, fontSize, fontWeight, backgroundColor, padding, gap, borderRadius, or their CSS names). Each
// change gets a safety level first: safe (the story's own file), warn (a file other files use: how many), locked (it
// can't be placed, or comes from somewhere shared: says where). Nothing free is ever written: only a token's variable.
import { readdirSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { tsApi } from './csf.mjs';

// the names code writes each property under (JS style objects and component props), and in CSS
const JS_NAMES = {
  text: ['color'],
  size: ['fontSize'],
  weight: ['fontWeight'],
  background: ['backgroundColor', 'background', 'bg'],
  padding: ['padding', 'p'],
  gap: ['gap', 'rowGap', 'columnGap'],
  radius: ['borderRadius', 'radius', 'rounded']
};
const CSS_NAMES = {
  text: ['color'],
  size: ['font-size'],
  weight: ['font-weight'],
  background: ['background-color', 'background'],
  padding: ['padding'],
  gap: ['gap', 'row-gap', 'column-gap'],
  radius: ['border-radius']
};
const CSS_FILE = /\.(css|scss|sass|less)$/;

const low = (s) => String(s).trim().toLowerCase();
const isForm = (forms, v) => forms.some((f) => low(f) === low(v));

/** Every place the value is typed under the property in a JS/TS file, with what to put there instead. */
export const locateStyleJs = (source, prop, forms, write) => {
  const ts = tsApi();
  const names = new Set(JS_NAMES[prop] ?? []);
  const sf = ts.createSourceFile('file.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const hits = [];
  const quoted = (node, inAttr) => {
    if (inAttr) return `"${write.str.replace(/"/g, '&quot;')}"`;
    return source[node.getStart(sf)] === "'" ? `'${write.str.replace(/[\\']/g, (m) => `\\${m}`)}'` : JSON.stringify(write.str);
  };
  const take = (init, inAttr) => {
    if (!init) return;
    if (ts.isJsxExpression(init)) return take(init.expression, false);
    if (ts.isParenthesizedExpression(init) || ts.isAsExpression(init)) return take(init.expression, inAttr);
    if ((ts.isStringLiteral(init) || ts.isNoSubstitutionTemplateLiteral(init)) && isForm(forms, init.text))
      hits.push({ start: init.getStart(sf), end: init.getEnd(), with: quoted(init, inAttr) });
  };
  const nameOf = (n) => (ts.isIdentifier(n) || ts.isStringLiteral(n) ? n.text : ts.isJsxNamespacedName?.(n) ? '' : n.getText(sf));
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && names.has(nameOf(node.name))) take(node.initializer, false);
    else if (ts.isJsxAttribute(node) && names.has(nameOf(node.name))) take(node.initializer, true);
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return hits;
};

/** Every place the value is typed under the property in a CSS file. */
export const locateStyleCss = (source, prop, forms, write) => {
  const hits = [];
  for (const name of CSS_NAMES[prop] ?? []) {
    const re = new RegExp(`(^|[;{\\s])${name.replace(/-/g, '\\-')}\\s*:\\s*([^;{}!]+?)\\s*(!important\\s*)?(?=;|}|$)`, 'gm');
    for (const m of source.matchAll(re)) {
      const value = m[2] ?? '';
      if (!isForm(forms, value)) continue;
      const start = (m.index ?? 0) + m[0].indexOf(value, (m[1] ?? '').length + name.length);
      hits.push({ start, end: start + value.length, with: write.str });
    }
  }
  return hits;
};

const plain = (selector) => selector.replace(/\s*([>+~,])\s*/g, '$1').replace(/\s+/g, ' ').replace(/'/g, '"').trim().toLowerCase();
/** Every place the value is typed under the property in the rules with this selector (nested rules don't count). */
export const locateRule = (source, prop, rule, write) => {
  // comments, and braces inside quotes, out of the way at the same length
  const css = source.replace(/\/\*[\s\S]*?\*\/|"[^"\n]*[{}][^"\n]*"|'[^'\n]*[{}][^'\n]*'/g, (m) => ' '.repeat(m.length));
  const hits = [];
  const open = [];
  let from = 0;
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '{') {
      open.push({ name: css.slice(from, i).trim(), start: i + 1 });
      from = i + 1;
    } else if (css[i] === '}') {
      const block = open.pop();
      if (block && plain(block.name) === plain(rule.selector) && open.every((o) => o.name.startsWith('@'))) {
        let own = css.slice(block.start, i);
        while (own.includes('{') && own.includes('}')) own = own.replace(/\{[^{}]*\}/g, (m) => ';'.repeat(m.length));
        for (const h of locateStyleCss(own, prop, rule.forms, write)) hits.push({ ...h, start: h.start + block.start, end: h.end + block.start });
      }
      from = i + 1;
    } else if (css[i] === ';') from = i + 1;
  }
  return hits;
};

/** Whether a JS/TS file's new text still reads as code (never save a file that would break the build). */
export const parses = (text) => {
  const ts = tsApi();
  const sf = ts.createSourceFile('file.tsx', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  return !(sf.parseDiagnostics ?? []).length;
};

/**
 * Where one style change goes: { ok, file, text } or { ok: false, why }. `files`: [key, source] (JS/TS or CSS by the
 * key's ending); `elsewhere` says where the value comes from when it is in none of them.
 */
export const placeStyle = (files, prop, forms, write, elsewhere) => {
  if (!forms.length) return { ok: false, why: 'Set by the code' };
  const all = files.flatMap(([key, source]) =>
    (CSS_FILE.test(key) ? locateStyleCss : locateStyleJs)(source, prop, forms, write).map((h) => ({ key, source, h }))
  );
  if (all.length > 1) return { ok: false, why: `Typed in ${all.length} places` };
  if (!all.length) return { ok: false, why: elsewhere() };
  const [{ key, source, h }] = all;
  const text = source.slice(0, h.start) + h.with + source.slice(h.end);
  if (!CSS_FILE.test(key) && !parses(text)) return { ok: false, why: 'Would break the code' };
  return { ok: true, file: key, text };
};

const SKIP = /^(\..*|node_modules|dist|build|storybook-static|coverage)$/;
const CODE = /\.(?:[cm]?[jt]sx?|css|scss|sass|less|json)$/;
const walk = (root, each, max = 20000) => {
  let seen = 0;
  const go = (dir) => {
    let list = [];
    try {
      list = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of list) {
      if (seen > max) return;
      if (e.isSymbolicLink()) continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) {
        if (!SKIP.test(e.name)) go(p);
      } else if (CODE.test(e.name)) {
        seen++;
        if (each(p) === false) return;
      }
    }
  };
  go(root);
};

const TOKENS_FILE = /(^|[/\\])(tokens?|theme|themes|design-?system|ds)([/\\.]|$)/i;
/** The places in the project's style sheets where a rule types the value: [file, hit]. */
export const ruleInProject = (root, prop, rule, write, readText) => {
  const out = [];
  walk(root, (p) => {
    if (CSS_FILE.test(p)) for (const h of locateRule(readText(p) ?? '', prop, rule, write)) out.push([p, h]);
  });
  return out;
};
export const inDesignSystem = (root, file) => TOKENS_FILE.test(relative(root, file).split(sep).join('/'));

/** A few words on why a value can't be changed here, naming where it comes from when that can be found. */
export const whyStyle = (root, prop, forms, readText, mine) => {
  const found = [];
  const probe = { str: 'x' };
  walk(root, (p) => {
    const rel = relative(root, p).split(sep).join('/');
    if (mine.includes(rel)) return;
    const t = readText(p);
    if (!t) return;
    const lowered = t.toLowerCase();
    if (!forms.some((f) => String(f).length > 1 && lowered.includes(low(f)))) return;
    // only a file that sets this property to this value counts
    const hits = CSS_FILE.test(p) ? locateStyleCss(t, prop, forms, probe) : /\.json$/.test(p) ? [] : locateStyleJs(t, prop, forms, probe);
    if (hits.length || (/\.json$/.test(p) && TOKENS_FILE.test(rel))) found.push(rel);
    if (found.length >= 6) return false;
  });
  // the screen's own files don't set it: a tokens file or a style sheet is the likely source before another component
  const f = found.find((x) => TOKENS_FILE.test(x)) ?? found.find((x) => CSS_FILE.test(x)) ?? found[0];
  if (!f) return 'Set by a library or the code';
  if (TOKENS_FILE.test(f)) return 'Set in the design system';
  return `Set in ${f}, outside this screen`;
};

const noExt = (p) => p.replace(/\.(?:[cm]?[jt]sx?)$/, '').replace(/[/\\]index$/, '');
/** Where an import points: a relative path, or one of the project's package.json `imports` (#lib/*); null for a package. */
const importTarget = (root, readText) => {
  let subpaths = {};
  try {
    subpaths = JSON.parse(readText(join(root, 'package.json')) ?? '{}').imports ?? {};
  } catch {
    // no package.json: relative imports only
  }
  return (from, spec) => {
    if (spec.startsWith('.')) return resolve(dirname(from), spec);
    for (const [key, to] of Object.entries(subpaths)) {
      if (typeof to !== 'string') continue;
      const star = key.indexOf('*');
      if (star < 0 ? spec === key : spec.startsWith(key.slice(0, star)) && spec.endsWith(key.slice(star + 1)))
        return resolve(root, star < 0 ? to : to.replaceAll('*', spec.slice(star, spec.length - (key.length - star - 1))));
    }
    return null;
  };
};
const IMPORTS = /(?:from\s+|import\s*\(\s*|import\s+|require\s*\(\s*|@import\s+(?:url\()?)['"]([.#][^'"]+)['"]/g;

/** How many other files import this one (relative and package.json `imports`): the reach of a change to it. */
export const importersOf = (root, file, readText, except = []) => {
  const target = CSS_FILE.test(file) ? file : noExt(file);
  const to = importTarget(root, readText);
  let n = 0;
  walk(root, (p) => {
    if (p === file || except.includes(p) || !/\.(?:[cm]?[jt]sx?|css|scss|less)$/.test(p)) return;
    const t = readText(p);
    if (!t) return;
    for (const m of t.matchAll(IMPORTS)) {
      const abs = to(p, m[1] ?? '');
      if (abs && (CSS_FILE.test(file) ? abs : noExt(abs)) === target) {
        n++;
        break;
      }
    }
  });
  return n;
};

const CODE_EXT = ['', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '/index.ts', '/index.tsx', '/index.js', '/index.jsx'];
/** The code files a file reaches through its imports, itself included. An element on a story's screen can only come from one of these. */
export const importClosure = (root, file, readText, max = 2000) => {
  const to = importTarget(root, readText);
  const seen = new Set();
  const visit = (p) => {
    if (seen.has(p) || seen.size >= max) return;
    const t = readText(p);
    if (t === null || t === undefined) return;
    seen.add(p);
    for (const m of t.matchAll(IMPORTS)) {
      const abs = to(p, m[1] ?? '');
      const hit = abs && CODE_EXT.map((ext) => abs + ext).find((c) => !CSS_FILE.test(c) && readText(c) != null);
      if (hit) visit(hit);
    }
  };
  visit(file);
  return seen;
};

/** The CSS files a code file imports with a relative path. */
export const cssOf = (source, file) =>
  [...source.matchAll(/import\s+(?:[\w*{}\s,]+\s+from\s+)?['"](\.{1,2}\/[^'"]+\.(?:css|scss|sass|less))['"]/g)].map((m) => resolve(dirname(file), m[1] ?? ''));

