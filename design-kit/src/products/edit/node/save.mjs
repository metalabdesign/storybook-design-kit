// Edit mode, Node side: one Save writes the waiting changes into the stories files. Safety: a story's file comes from Storybook's own story list (never
// from the browser), must be inside the project with no link on the way, and every change is made in memory first:
// if any one can't be placed, nothing is written. Each file is written to a temp file, then renamed.
import { chmodSync, lstatSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EditError, ready, setStoryArgs, setStoryTags } from './csf.mjs';
import { MARKUP } from './markup.mjs';
import { codeFiles, componentPathOf, elementPathsOf, placeText, whereTyped, whyNot } from './text.mjs';
import { placeClass } from './classes.mjs';
import { placeTextStyle } from './component.mjs';
import { cssOf, importClosure, importersOf, inDesignSystem, placeStyle, ruleInProject, whyStyle } from './style.mjs';
import { withStatus } from '../shared.ts';
const STORY_FILE = /\.(?:[cm]?[jt]sx?)$/;
// a text may also be in the screen's own markup
const TEXTS = new RegExp(`${STORY_FILE.source}|${MARKUP.source}`);
// a CSS file next to a screen's code may be written too (colours and spacing)
const EDITABLE = /\.(?:[cm]?[jt]sx?|css|scss|sass|less)$/;
const isLink = (p) => {
  try {
    return lstatSync(p).isSymbolicLink();
  }
  catch {
    return false;
  }
};
/** A stories file inside the project with no link from the project folder down to it, or null. */
export const storyFileOf = (root, importPath, kinds = STORY_FILE) => {
  const base = resolve(root);
  const file = resolve(base, importPath);
  const rel = relative(base, file);
  if (!kinds.test(file) || rel.startsWith('..') || !file.startsWith(base + sep) || rel.split(sep).includes('node_modules'))
    return null;
  let p = base;
  for (const part of rel.split(sep)) {
    p = join(p, part);
    if (isLink(p))
      return null;
  }
  return file;
};
/** The files a text on one story's screen may be typed in: the story file, then the screen's own component file. */
const textFiles = (storyKey, got, texts, read, root) => {
  const out = [[storyKey, got]];
  for (const abs of componentPathOf(got.text, got.file) ?? []) {
    const key = `./${relative(root, abs).split(sep).join('/')}`;
    const comp = texts.get(key) ?? read(key);
    if (comp) {
      out.push([key, comp]);
      break;
    }
  }
  return out;
};

/** With the file a tag name draws (Lit), and the HTML file of an Angular component (templateUrl). */
const markupFiles = (files, got, texts, read, root) => {
  const open = (abs) => {
    const key = `./${relative(root, abs).split(sep).join('/')}`;
    const f = texts.get(key) ?? read(key, TEXTS);
    return f && !files.some(([k]) => k === key) ? [key, f] : null;
  };
  const { tag, paths } = elementPathsOf(got.text, got.file);
  const drawn = paths.map(open).find((f) => f && (f[1].text.includes(`'${tag}'`) || f[1].text.includes(`"${tag}"`)));
  const all = drawn ? [...files, drawn] : files;
  const html = all.flatMap(([, f]) => [...f.text.matchAll(/\btemplateUrl:\s*['"`](\.[^'"`]+)['"`]/g)].map((m) => open(resolve(dirname(f.file), m[1]))));
  return [...all, ...html.filter(Boolean)];
};

/** Where one text change goes, with every file read through `read` (and the waiting texts first). */
export const placeTextChange = (c, e, texts, read, root, readAny, all) => {
  const got = texts.get(e.importPath) ?? read(e.importPath);
  if (!got) return { ok: false, error: "This story's file is outside the project or behind a link." };
  const files = markupFiles(textFiles(e.importPath, got, texts, (k) => read(k, TEXTS), root), got, texts, read, root);
  const placed = placeText(files.map(([k, f]) => [k, f.text]), c.from, c.to, () => whyNot(whereTyped(root, c.from, readAny, all).filter((f) => !files.some(([k]) => k === `./${f}`)), e.importPath.replace(/^\.\//, '')));
  if (!placed.ok) return placed;
  const file = files.find(([k]) => k === placed.file)?.[1].file;
  return { ok: true, key: placed.file, file, text: placed.text };
};

const CSS_FILE = /\.(?:css|scss|sass|less)$/;
// never a plain colour or number
const SAFE_VALUE = /^var\(--[\w-]+\)$/;
/**
 * What a save may write, set once by the server from the kit option: refs, the token variables the contract allows (null: any
 * variable, when the kit has no token list of its own); textStyles, the text style classes; sizes, whether a text's size and
 * weight may change on their own (not when the contract has composites).
 */
let writable = { refs: null, textStyles: [], sizes: true, write: 'auto' };
export const setWritable = (w) => {
  writable = { refs: w.refs ?? null, textStyles: w.textStyles ?? [], sizes: w.sizes !== false, write: WRITERS[w.write] ? w.write : 'auto' };
};
/**
 * How a change is written in the code (the kit option `write`). Each writer says which of the places below it may use: a style
 * sheet's rule (rule), a Tailwind class (classes), and which of the screen's own files a typed value may be changed in (files).
 * 'auto' uses them all, in that order. A text component's style prop is chosen among its own values, whatever the writer.
 * To add a way of writing: one entry here, and its place in placeStyleChange.
 */
const WRITERS = {
  auto: { rule: true, classes: true, files: () => true },
  class: { rule: false, classes: true, files: () => false },
  css: { rule: true, classes: false, files: (key) => CSS_FILE.test(key) },
  style: { rule: false, classes: false, files: (key) => STORY_FILE.test(key) }
};
/** Why the kit won't write this style change ('' when it may). */
const refused = (c) => {
  if (c.drawn) return '';
  if (!writable.sizes && (c.prop === 'size' || c.prop === 'weight')) return 'Text size and weight change only as a text style.';
  const str = String(c.write?.str ?? '');
  if (c.write?.utility) return c.prop === 'style' && writable.textStyles.includes(str) ? '' : 'This text style is not one the kit writes.';
  return SAFE_VALUE.test(str) && (!writable.refs || writable.refs.includes(str)) ? '' : 'This value is not one the kit writes.';
};
const keyOf = (root, abs) => `./${relative(root, abs).split(sep).join('/')}`;
/**
 * Where one colour or spacing change goes, and how safe it is: { ok, level, key, file, text, reach } or
 * { ok: false, level: 'locked', why }. Safe: the story's own file. Warn: a file other files import (reach: how many),
 * or a style sheet's rule, which changes every element it matches (selector).
 */
export const placeStyleChange = (c, e, texts, read, root, readAny) => {
  const got = texts.get(e.importPath) ?? read(e.importPath);
  if (!got) return { ok: false, level: 'locked', why: "This story's file is outside the project or behind a link." };
  if (c.drawn) {
    const open = (file) => {
      const key = keyOf(root, file.startsWith(resolve(root) + sep) ? file : join(root, file));
      const f = texts.get(key) ?? read(key);
      return f ? [key, f.text] : null;
    };
    let all;
    const sources = () => (all ??= codeFiles(root).filter((p) => /\.[jt]sx$/.test(p)).map((p) => readAny(p) ?? ''));
    const p = placeTextStyle(c.drawn, c.forms?.[0] ?? '', c.write?.str, open, sources);
    if (!p.ok) return { ok: false, level: 'locked', why: p.why };
    const { file } = texts.get(p.key) ?? read(p.key);
    const reach = p.key === e.importPath ? 0 : importersOf(root, file, readAny, [got.file]);
    return { ...p, level: reach ? 'warn' : 'safe', file, reach };
  }
  const writer = WRITERS[writable.write];
  if (c.rule && writer.rule) {
    // the files as the changes before this one left them
    const now = (p) => texts.get(keyOf(root, p))?.text ?? readAny(p);
    const hits = ruleInProject(root, c.prop, c.rule, c.write ?? { str: '' }, now);
    if (hits.length > 1) return { ok: false, level: 'locked', why: `Typed in ${hits.length} places` };
    if (hits.length) {
      const [file, h] = hits[0];
      const key = keyOf(root, file);
      if (inDesignSystem(root, file)) return { ok: false, level: 'locked', why: 'Set in the design system' };
      const css = texts.get(key) ?? read(key, EDITABLE);
      if (!css) return { ok: false, level: 'locked', why: 'Its style sheet is outside the project or behind a link' };
      return { ok: true, level: 'warn', key, file: css.file, text: css.text.slice(0, h.start) + h.with + css.text.slice(h.end), reach: 0, selector: c.rule.selector };
    }
  }
  const files = textFiles(e.importPath, got, texts, read, root);
  // a Tailwind class: looked for in every file the story reaches through its imports, so a screen's own file never stands
  // in for the component that has it, and another screen's file with a similar class list is never taken for it
  if (c.rule?.cls && writer.classes) {
    const write = c.write?.utility || SAFE_VALUE.test(c.write?.str) ? c.write : undefined;
    const where = (list) => placeClass(list.map(([k, f]) => [k, f.text]), c.prop, c.rule, write, writable.textStyles);
    const reached = importClosure(root, got.file, readAny);
    const rest = codeFiles(root).flatMap((abs) => {
      if (!reached.has(abs)) return [];
      const key = keyOf(root, abs);
      if (files.some(([k]) => k === key)) return [];
      const f = texts.get(key) ?? read(key, TEXTS);
      return f ? [[key, f]] : [];
    });
    const p = where([...files, ...rest]);
    if (p && !p.ok) return { ok: false, level: 'locked', why: p.why };
    if (p) {
      const { file } = texts.get(p.file) ?? read(p.file, TEXTS);
      const reach = p.file === e.importPath ? 0 : importersOf(root, file, readAny, [got.file]);
      return { ok: true, level: reach ? 'warn' : 'safe', key: p.file, file, text: p.text, reach, to: p.to };
    }
  }
  for (const [, f] of [...files])
    for (const abs of cssOf(f.text, f.file)) {
      const key = keyOf(root, abs);
      const css = texts.get(key) ?? read(key, EDITABLE);
      if (css && !files.some(([k]) => k === key)) files.push([key, css]);
    }
  // a CSS variable means nothing in React Native code: only its style sheets are changed
  if (/"(react-native|expo)"/.test(readAny(join(root, 'package.json')) ?? '')) for (const f of [...files]) if (STORY_FILE.test(f[0])) files.splice(files.indexOf(f), 1);
  // only the files this way of writing may change
  for (const f of [...files]) if (!writer.files(f[0])) files.splice(files.indexOf(f), 1);
  if (!files.length) return { ok: false, level: 'locked', why: writable.write === 'class' ? 'Not set by a Tailwind class' : `Not written as ${writable.write === 'css' ? 'CSS' : 'a style value'}` };
  const mine = files.map(([k]) => k.replace(/^\.\//, ''));
  const placed = placeStyle(files.map(([k, f]) => [k, f.text]), c.prop, c.forms ?? [], c.write ?? { str: '' }, () => whyStyle(root, c.prop, c.forms ?? [], readAny, mine));
  if (!placed.ok) return { ok: false, level: 'locked', why: placed.why };
  const file = files.find(([k]) => k === placed.file)?.[1].file;
  if (placed.file === e.importPath) return { ok: true, level: 'safe', key: placed.file, file, text: placed.text, reach: 0 };
  const reach = importersOf(root, file, readAny, [got.file]);
  return { ok: true, level: reach ? 'warn' : 'safe', key: placed.file, file, text: placed.text, reach };
};

/** "Next" to "Skip" goes before "Continue" to "Next", else there are two "Next" to choose from. Two texts that swap go through a word of their own. */
const inOrder = (changes) => {
  const texts = changes.filter((c) => c.kind === 'text');
  const sorted = [];
  const last = [];
  while (texts.length) {
    const free = texts.findIndex((c) => !texts.some((o) => o !== c && o.from === c.to));
    const [c] = texts.splice(Math.max(free, 0), 1);
    if (free >= 0) sorted.push(c);
    else {
      const own = `${c.to} (kit ${last.length})`;
      sorted.push({ ...c, to: own });
      last.push({ ...c, from: own });
    }
  }
  const first = changes.findIndex((c) => c.kind === 'text');
  return changes.flatMap((c, i) => (i === first ? [...sorted, ...last] : c.kind === 'text' ? [] : [c]));
};

/** All the changes on their files' text, in memory. Throws an EditError naming the story when one can't be placed. */
export const applyChanges = (changes, entryOf, read, root = '.', readAny = () => null) => {
  const texts = new Map();
  // an element's classes as the changes before this one left them
  const classes = new Map();
  for (const c of inOrder(changes)) {
    const e = entryOf(c.story);
    if (!e)
      throw Object.assign(new EditError("This story is not in Storybook's story list."), { story: c.story });
    if (c.kind === 'style') {
      // only a token's variable or a text style the contract allows, never code or a free value
      const why = refused(c);
      if (why) throw Object.assign(new EditError(why), { story: c.story });
      const of = c.rule?.cls ? `${c.story}|${c.rule.words}|${c.rule.classes.join(' ')}` : '';
      const now = classes.get(of) ?? c.rule?.classes;
      // its words may be changed in the same save
      const also = changes.flatMap((x) => (x.kind !== 'text' ? [] : x.from === c.rule?.words ? [x.to] : x.to === c.rule?.words ? [x.from] : []));
      const placed = placeStyleChange(of ? { ...c, rule: { ...c.rule, classes: now, also } } : c, e, texts, read, root, readAny);
      if (placed.to) classes.set(of, now.map((n) => (n === c.rule.cls ? placed.to : n)));
      if (!placed.ok) throw Object.assign(new EditError(placed.why), { story: c.story });
      // a change other screens see is saved only after the person said yes to it
      if (placed.level === 'warn' && !c.confirmed) throw Object.assign(new EditError('This change reaches other screens; it was not confirmed.'), { story: c.story });
      texts.set(placed.key, { file: placed.file, text: placed.text });
      continue;
    }
    if (c.kind === 'text') {
      const placed = placeTextChange(c, e, texts, read, root, readAny);
      if (!placed.ok) throw Object.assign(new EditError(placed.error), { story: c.story });
      texts.set(placed.key, { file: placed.file, text: placed.text });
      continue;
    }
    const got = texts.get(e.importPath) ?? read(e.importPath);
    if (!got)
      throw Object.assign(new EditError("This story's file is outside the project or behind a link, so it is not written."), { story: c.story });
    try {
      let t = got.text;
      if (c.kind === 'status')
        t = setStoryTags(t, e.exportName, (tags) => withStatus(tags, c.status));
      else
        t = setStoryArgs(t, e.exportName, c.set, c.remove);
      texts.set(e.importPath, { file: got.file, text: t });
    }
    catch (err) {
      throw Object.assign(err instanceof EditError ? err : new EditError(String(err?.message ?? err)), { story: c.story });
    }
  }
  return texts;
};

/** A file written whole or not at all: a temp file next to it, then a rename. It keeps the file's own rights. */
export const writeSafely = (file, text) => {
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  let mode;
  try {
    mode = statSync(file).mode & 0o777;
  } catch {
    /* a new file: the usual rights */
  }
  writeFileSync(tmp, text, mode === undefined ? 'utf8' : { encoding: 'utf8', mode });
  if (mode !== undefined) chmodSync(tmp, mode);
  renameSync(tmp, file);
};

// the project's files, read safely: inside the project, no link, no node_modules; null when missing
const reader = (root) => (key, kinds) => {
  const file = storyFileOf(root, key, kinds);
  if (!file) return null;
  try {
    return { file, text: readFileSync(file, 'utf8') };
  } catch {
    return null;
  }
};
const readAnyFile = (p) => {
  try {
    return readFileSync(p, 'utf8');
  } catch {
    return null;
  }
};
const storyEntries = async (port) => {
  const res = await fetch(`http://localhost:${port ?? 6006}/index.json`);
  const index = await res.json();
  return new Map(Object.values(index.entries ?? {}).filter((e) => e.type === 'story').map((e) => [e.id, e]));
};

/** Whether a text on a story's screen can be changed, and in which file, before it waits in the list. */
export const checkText = async ({ root, port, story, from, to }) => {
  if (!ready(root, dirname(fileURLToPath(import.meta.url)))) return { ok: false, error: "No TypeScript compiler in this project, so its code can't be read." };
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return { ok: false, error: "This story is not in Storybook's story list." };
    const placed = placeTextChange({ kind: 'text', story, from, to }, e, new Map(), reader(root), root, readAnyFile);
    return placed.ok ? { ok: true, file: placed.key.replace(/^\.\//, '') } : placed;
  } catch (err) {
    return { ok: false, error: String(err?.message ?? err) };
  }
};

/** Why each of these texts can't be changed ('' when it can). Every file is read once for the whole list. */
export const checkTexts = async ({ root, port, story, texts }) => {
  const why = {};
  if (!ready(root, dirname(fileURLToPath(import.meta.url)))) return Object.fromEntries(texts.map((t) => [t, "No TypeScript compiler in this project, so its code can't be read."]));
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return why;
    const once = (fn) => {
      const seen = new Map();
      return (k, ...more) => (seen.has(k) ? seen : seen.set(k, fn(k, ...more))).get(k);
    };
    const [read, readAny, all] = [once(reader(root)), once(readAnyFile), codeFiles(root)];
    for (const text of texts) {
      const placed = placeTextChange({ from: text, to: text }, e, new Map(), read, root, readAny, all);
      why[text] = placed.ok ? '' : placed.error;
      await new Promise((next) => setImmediate(next)); // Storybook's server answers others in between
    }
  } catch {
    // the texts with no answer are checked when they are typed over
  }
  return why;
};

/** How safe one colour or spacing change is, and where it goes, before the person picks a token. */
export const checkStyle = async ({ root, port, story, prop, forms, rule, drawn }) => {
  if (!ready(root, dirname(fileURLToPath(import.meta.url)))) return { level: 'locked', why: "No TypeScript compiler in this project, so its code can't be read." };
  try {
    const e = (await storyEntries(port)).get(story);
    if (!e) return { level: 'locked', why: "This story is not in Storybook's story list." };
    const p = placeStyleChange({ kind: 'style', story, prop, forms, rule, drawn, write: drawn ? undefined : { str: 'x' } }, e, new Map(), reader(root), root, readAnyFile);
    return p.ok ? { level: p.level, file: p.key.replace(/^\.\//, ''), reach: p.reach, selector: p.selector, now: p.now, styles: p.styles } : { level: 'locked', why: p.why };
  } catch (err) {
    return { level: 'locked', why: String(err?.message ?? err) };
  }
};

export const saveChanges = async ({ root, port, changes }) => {
  const kitDir = dirname(fileURLToPath(import.meta.url));
  if (!changes.length)
    return { ok: true, files: [] };
  if (!ready(root, kitDir))
    return { ok: false, error: "No TypeScript compiler in this project, so its stories files can't be edited." };
  try {
    // the story list as Storybook serves it: the only source of files
    const entries = await storyEntries(port);
    const texts = applyChanges(changes, (s) => entries.get(s), reader(root), root, readAnyFile);
    for (const { file, text } of texts.values())
      writeSafely(file, text);
    return { ok: true, files: [...texts.keys()] };
  }
  catch (err) {
    return { ok: false, error: String(err?.message ?? err), story: err.story };
  }
};
