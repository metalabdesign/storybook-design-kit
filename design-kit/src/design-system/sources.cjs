// Token sources, Node side: the kit option `tokens: { kind, files }` says how the design system's tokens are written, and the
// reader for that kind reads them (when Storybook starts). A string is a tokens JSON file or folder; no option finds one in the
// project (find.cjs). Reads only. To read another kind: one reader below, returning what the page reads (design-system/page.ts).
// Plain JavaScript: the kit's type check has no Node types.
const fs = require('node:fs');
const path = require('node:path');
const { findTokens, fromOption } = require('./find.cjs');
const { readThemeCss } = require('./theme-css.cjs');

const MAX_FILES = 60;

const inside = (root, p) => {
  const r = path.relative(root, p);
  return !r.startsWith('..') && !path.isAbsolute(r);
};

/** W3C design tokens (DTCG), Tokens Studio or Style Dictionary JSON: each file or folder one set (or its own sets and themes). */
const readDtcg = (root, files) => {
  const sets = {};
  const themes = [];
  for (const f of files) {
    const read = fromOption(root, f);
    if (read.error) return read;
    for (const [name, set] of Object.entries(read.sets)) sets[name || read.from] = set;
    themes.push(...read.themes);
  }
  return { source: 'option', from: files.join(', '), sets, themes };
};

/**
 * CSS variables: every rule of the files (and their relative @imports) that sets custom properties, with its selector and
 * whether a dark colour scheme media query holds it. The page works out each rule's theme (design-system/tokens.ts themeOf).
 */
const readCssVars = (root, files) => {
  const base = path.resolve(root);
  const rules = [];
  const seen = new Set();
  const visit = (file) => {
    if (seen.has(file) || seen.size >= MAX_FILES) return;
    seen.add(file);
    let text;
    try {
      text = fs.readFileSync(file, 'utf8');
    } catch {
      return;
    }
    const css = text.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));
    for (const m of css.matchAll(/@import\s+(?:url\(\s*)?['"](\.\.?\/[^'"]+)['"]/g)) {
      const next = path.resolve(path.dirname(file), m[1]);
      if (inside(base, next)) visit(next);
    }
    const open = [];
    let from = 0;
    for (let i = 0; i < css.length; i++) {
      if (css[i] === '{') {
        open.push({ prelude: css.slice(from, i).trim(), start: i + 1 });
        from = i + 1;
      } else if (css[i] === '}') {
        const block = open.pop();
        from = i + 1;
        if (!block || block.prelude.startsWith('@')) continue;
        let own = css.slice(block.start, i);
        while (/\{[^{}]*\}/.test(own)) own = own.replace(/\{[^{}]*\}/g, ';');
        const vars = Object.fromEntries([...own.matchAll(/(--[\w-]+)\s*:\s*([^;]+?)\s*(?:;|$)/g)].map((d) => [d[1], d[2]]));
        if (!Object.keys(vars).length) continue;
        const dark = open.some((o) => /^@media\b.*prefers-color-scheme:\s*dark/.test(o.prelude));
        rules.push({ selector: block.prelude, dark, vars });
      } else if (css[i] === ';' && !open.length) from = i + 1;
    }
  };
  for (const f of files) {
    const p = path.resolve(base, f);
    if (!inside(base, p)) return { error: `The tokens file ${f} is outside the project.` };
    if (!fs.existsSync(p)) return { error: `The tokens file ${f} was not found.` };
    visit(p);
  }
  return { source: 'css', from: files.join(', '), rules };
};

/** The readers, by the option's `kind`. */
const SOURCES = { dtcg: readDtcg, 'css-vars': readCssVars, tailwind: readThemeCss };

/** The tokens for the option: what the page reads, { error } when the option can't be used, or null when none are found. */
const readSource = (root, tokens) => {
  if (typeof tokens === 'string' && tokens.trim()) return findTokens(root, { tokens: tokens.trim() });
  if (tokens && typeof tokens === 'object' && !Array.isArray(tokens)) {
    const read = SOURCES[tokens.kind];
    if (!read) return { error: `The token source "${tokens.kind}" is not one the kit reads (${Object.keys(SOURCES).join(', ')}).` };
    const files = Array.isArray(tokens.files) ? tokens.files.filter((f) => typeof f === 'string' && f.trim()) : [];
    return files.length ? read(root, files) : { error: 'tokens.files lists no files.' };
  }
  return findTokens(root, undefined);
};

module.exports = { readSource, SOURCES };
