// Tailwind 4's tokens, Node side: the `@theme` blocks and `@utility` names of the CSS files the kit option lists, and of the
// files they import with a relative path. Read as text, never compiled: Tailwind 4 writes only the variables a page uses, and
// `@theme inline` ones not at all, so the page alone can't list them. Reads only. Plain JavaScript: the kit's type check has
// no Node types.
const fs = require('node:fs');
const path = require('node:path');

const MAX_FILES = 60;
const MAX_BYTES = 2 * 1024 * 1024;

const inside = (root, p) => {
  const r = path.relative(root, p);
  return !r.startsWith('..') && !path.isAbsolute(r);
};
const read = (file) => {
  try {
    return fs.statSync(file).size > MAX_BYTES ? null : fs.readFileSync(file, 'utf8');
  } catch {
    return null;
  }
};
// comments out of the way, at the same length
const bare = (css) => css.replace(/\/\*[\s\S]*?\*\//g, (m) => ' '.repeat(m.length));

/** The text between the brace at `open` and the one that closes it. */
const blockAt = (css, open) => {
  let depth = 0;
  for (let i = open; i < css.length; i++) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}' && --depth === 0) return css.slice(open + 1, i);
  }
  return css.slice(open + 1);
};
/** A block's own declarations (`--name: value`), not those of blocks inside it, in order. */
const declarations = (block) => {
  let own = block;
  while (/\{[^{}]*\}/.test(own)) own = own.replace(/\{[^{}]*\}/g, (m) => ';'.repeat(m.length));
  return [...own.matchAll(/(--[\w-]+(?:-\*)?)\s*:\s*([^;]+?)\s*(?:;|$)/g)].map((m) => [m[1], m[2]]);
};

/**
 * The theme variables and utilities of the files, in the order Tailwind reads them: a later value wins, and
 * `--name-*: initial` drops what the namespace had. `files`: paths from the project's folder.
 */
const readThemeCss = (root, files) => {
  const base = path.resolve(root);
  const vars = new Map();
  const utilities = new Map();
  const seen = new Set();
  const missing = [];
  const visit = (file) => {
    if (seen.has(file) || seen.size >= MAX_FILES) return;
    seen.add(file);
    const text = read(file);
    if (text === null) return void missing.push(path.relative(base, file));
    const css = bare(text);
    // @import and @theme in the order they are written: an imported file's tokens come before what follows the import
    for (const m of css.matchAll(/@import\s+(?:url\(\s*)?['"]([^'"]+)['"][^;]*;|@theme\b[^{;]*\{|@utility\s+([\w-]+)\s*\{/g)) {
      if (m[1] !== undefined) {
        if (!/^\.\.?\//.test(m[1])) continue;
        const next = path.resolve(path.dirname(file), m[1]);
        if (inside(base, next)) visit(next);
      } else if (m[2] !== undefined) {
        // the properties it sets: a text style (a composite) sets the font size
        const block = blockAt(css, (m.index ?? 0) + m[0].length - 1).replace(/\{[^{}]*\}/g, ';');
        utilities.set(m[2], [...block.matchAll(/(?:^|[;{\s])([a-z][\w-]*)\s*:/g)].map((d) => d[1]));
      }
      else
        for (const [name, value] of declarations(blockAt(css, (m.index ?? 0) + m[0].length - 1))) {
          if (value === 'initial') {
            const ns = name.endsWith('-*') ? name.slice(0, -1) : null;
            for (const k of [...vars.keys()]) if (ns ? k.startsWith(ns) : k === name) vars.delete(k);
            continue;
          }
          if (!name.endsWith('-*')) vars.set(name, value);
        }
    }
  };
  for (const f of files) {
    const p = path.resolve(base, String(f));
    if (!inside(base, p)) return { error: `The tokens file ${f} is outside the project.` };
    visit(p);
  }
  if (missing.length && !vars.size) return { error: `The tokens file ${missing[0]} was not found.` };
  return {
    source: 'tailwind',
    from: files.join(', '),
    vars: [...vars].map(([name, value]) => ({ name, value })),
    utilities: [...utilities].map(([name, sets]) => ({ name, sets }))
  };
};

module.exports = { readThemeCss };
