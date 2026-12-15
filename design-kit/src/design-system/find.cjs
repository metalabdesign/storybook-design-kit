// The design system's tokens, Node side: found in the project once when Storybook starts (preset.js, through a product's options.ts).
// First found wins: the kit option `designCheck: { tokens: 'path' }` (a JSON file or a folder of them), a tokens file in
// the project (W3C design tokens, Tokens Studio, Style Dictionary), then a Tailwind config (resolved by the project's own
// Tailwind). Reads only; nothing is written. Plain JavaScript: the kit's type check has no Node types.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');

const SKIP = new Set(['node_modules', 'dist', 'build', 'out', 'coverage', 'storybook-static', '.git', '.next', '.nuxt', '.svelte-kit', '.turbo', '.cache']);
const MAX_ENTRIES = 6000;
const MAX_DEPTH = 6;
const MAX_BYTES = 5 * 1024 * 1024;
const TOKENISH = /"\$value"\s*:|"value"\s*:\s*[^{}[\]]*,\s*"type"\s*:|"type"\s*:\s*"[a-zA-Z]+"\s*,\s*"value"\s*:/g;

const readJson = (file) => {
  try {
    if (fs.statSync(file).size > MAX_BYTES) return undefined;
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return undefined;
  }
};
const score = (file) => {
  try {
    if (fs.statSync(file).size > MAX_BYTES) return 0;
    return (fs.readFileSync(file, 'utf8').match(TOKENISH) || []).length;
  } catch {
    return 0;
  }
};

// Tokens Studio's $themes.json: [{ name, selectedTokenSets: { set: 'enabled' | 'source' | 'disabled' } }]
const themesOf = (list) =>
  Array.isArray(list)
    ? list
        .filter((t) => t && typeof t.name === 'string')
        .map((t) => ({
          name: String(t.group ? `${t.name}` : t.name),
          sets: Object.entries(t.selectedTokenSets || {})
            .filter(([, v]) => v === 'enabled' || v === 'source')
            .map(([k]) => k)
        }))
    : [];

/** A folder of token files: each file is a set named by its path (without .json); $themes.json gives the themes. */
const fromFolder = (dir) => {
  const sets = {};
  let themes = [];
  const walk = (d, depth) => {
    if (depth > 4) return;
    let names;
    try {
      names = fs.readdirSync(d);
    } catch {
      return; // a folder that can't be read is left out
    }
    for (const n of names) {
      const p = path.join(d, n);
      let st;
      try {
        st = fs.lstatSync(p);
      } catch {
        continue;
      }
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) walk(p, depth + 1);
      else if (n === '$themes.json') themes = themesOf(readJson(p));
      else if (n.endsWith('.json') && n !== '$metadata.json') {
        const j = readJson(p);
        if (j !== undefined) sets[path.relative(dir, p).replace(/\.json$/, '').split(path.sep).join('/')] = j;
      }
    }
  };
  walk(dir, 0);
  return { sets, themes };
};

/** One file: a plain tokens tree, or Tokens Studio's single file (sets at the top, with $themes). */
const fromFile = (file) => {
  const j = readJson(file);
  if (j === undefined || typeof j !== 'object' || j === null) return undefined;
  if (Array.isArray(j.$themes) || j.$metadata) {
    const sets = {};
    for (const [k, v] of Object.entries(j)) if (!k.startsWith('$')) sets[k] = v;
    return { sets, themes: themesOf(j.$themes) };
  }
  return { sets: { '': j }, themes: [] };
};

const inside = (root, p) => {
  const r = path.relative(root, p);
  return r && !r.startsWith('..') && !path.isAbsolute(r);
};

/** The kit option's path(s), inside the project only. */
const fromOption = (root, tokens) => {
  const p = path.resolve(root, String(tokens));
  if (!inside(root, p) && p !== root) return { error: `The tokens path ${tokens} is outside the project.` };
  if (!fs.existsSync(p)) return { error: `The tokens path ${tokens} was not found.` };
  const read = fs.statSync(p).isDirectory() ? fromFolder(p) : fromFile(p);
  return read ? { source: 'option', from: path.relative(root, p) || '.', ...read } : { error: `The tokens file ${tokens} is not JSON.` };
};

/** The best tokens file or folder in the project: a folder with $themes.json first, else the file with the most tokens. */
const search = (root) => {
  let seen = 0;
  let best = null;
  let themed = null;
  const walk = (d, depth) => {
    if (depth > MAX_DEPTH || themed) return;
    let names;
    try {
      names = fs.readdirSync(d);
    } catch {
      return;
    }
    for (const n of names) {
      if (++seen > MAX_ENTRIES || themed) return;
      if (SKIP.has(n) || (n.startsWith('.') && n !== '.tokens')) continue;
      const p = path.join(d, n);
      let st;
      try {
        st = fs.lstatSync(p);
      } catch {
        continue;
      }
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) walk(p, depth + 1);
      else if (n === '$themes.json') themed = d;
      else if (/token/i.test(n) && n.endsWith('.json') && n !== 'package.json') {
        const s = score(p);
        if (s >= 3 && (!best || s > best.score)) best = { file: p, score: s };
      }
    }
  };
  walk(root, 0);
  if (themed) return { source: 'file', from: path.relative(root, themed), ...fromFolder(themed) };
  if (best) {
    const read = fromFile(best.file);
    if (read) return { source: 'file', from: path.relative(root, best.file), ...read };
  }
  return null;
};

// what of a resolved Tailwind theme the check uses
const TAILWIND_KEYS = ['colors', 'spacing', 'borderRadius', 'fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'letterSpacing', 'boxShadow'];
/** Tailwind 3's config, resolved by the project's own Tailwind (Tailwind 4 keeps its theme in CSS variables: read on the page). */
const fromTailwind = (root) => {
  const file = ['tailwind.config.js', 'tailwind.config.cjs', 'tailwind.config.mjs'].map((n) => path.join(root, n)).find((p) => fs.existsSync(p));
  if (!file) return null;
  try {
    const req = createRequire(path.join(root, 'package.json'));
    const resolveConfig = req('tailwindcss/resolveConfig');
    const mod = req(file);
    const config = mod && mod.default ? mod.default : mod;
    const theme = (resolveConfig.default || resolveConfig)(config).theme || {};
    const picked = {};
    for (const k of TAILWIND_KEYS) if (theme[k]) picked[k] = theme[k];
    // functions and the like can't travel to the page
    return { source: 'tailwind', from: path.relative(root, file), sets: { '': JSON.parse(JSON.stringify(picked)) }, themes: [] };
  } catch {
    return null;
  }
};

/**
 * The project's tokens, or { error } when the kit option points at something unusable, or null when there are none
 * (the page's CSS variables are read next, in the preview).
 */
const findTokens = (root, option) => {
  const tokens = option && typeof option === 'object' && !Array.isArray(option) ? option.tokens : undefined;
  if (typeof tokens === 'string' && tokens.trim()) return fromOption(root, tokens.trim());
  return search(root) || fromTailwind(root);
};

module.exports = { findTokens, fromFile, fromFolder, fromOption, search, fromTailwind };
