// Tailwind (Node only): a style set by a class name in the code (text-sm) is changed by swapping that class.
import { nextClass, swapClass } from '../shared.ts';
import { parses } from './style.mjs';

const CODE = /\.[cm]?[jt]sx?$/;
const squash = (s) => s.replace(/\s+/g, ' ').trim();
/** The words of the element a class list is typed on (className="..." or className={cn('...')}), '' when the code doesn't say. */
const wordsAfter = (source, start, end) => {
  const attr = /\bclass(?:Name)?=(\{?)(?:\w+\()?\s*$/.exec(source.slice(Math.max(0, start - 60), start));
  if (!attr) return '';
  const rest = attr[1] ? /^[^{}]*\}([\s\S]*)/.exec(source.slice(end, end + 3000))?.[1] : source.slice(end, end + 3000);
  const tag = /^(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^"'<>{}])*?(\/?)>([^<{]*)/.exec(rest ?? '');
  return tag && !tag[1] ? squash(tag[2]) : '';
};
/** The quoted class lists in a file that could be this element's: they hold the class, and nothing the element doesn't have. */
const listsOf = (source, rule) =>
  [...source.matchAll(/(["'`])((?:(?!\1)[^\\\n])*)\1/g)].flatMap((m) => {
    const names = m[2].split(/\s+/).filter(Boolean);
    if (!names.includes(rule.cls) || !names.every((n) => rule.classes.includes(n))) return [];
    const at = m.index + 1 + m[2].search(new RegExp(`(?<!\\S)${rule.cls.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?!\\S)`));
    const words = wordsAfter(source, m.index, m.index + m[0].length);
    // other words on it: another element
    if (words && rule.words && ![rule.words, ...(rule.also ?? [])].some((w) => w.startsWith(words))) return [];
    return [{ at, size: names.length, words }];
  });

const base = (cls) => cls.replace(/^(?:[\w-]+:)*!?/, '');
/** The class a write puts in place of `cls`: a token's class, or another text style. undefined when nothing is written yet (a check). */
const classFor = (prop, cls, write, textStyles) => {
  if (prop === 'style') return write?.utility ? (textStyles.includes(write.str) ? swapClass(cls, write.str) : '') : cls;
  return write ? nextClass(prop, cls, write.str) : cls;
};

/**
 * Where the class is typed, and the file with the new one: { ok, file, text } or { ok: false, why }; null when the style isn't a
 * Tailwind class. `files`: [key, source]. `write`: the token's variable or text style, undefined for a check. `textStyles`: the
 * text style classes a text may take.
 */
export const placeClass = (files, prop, rule, write, textStyles = []) => {
  if (!rule?.cls || !(prop === 'style' ? textStyles.includes(base(rule.cls)) : nextClass(prop, rule.cls))) return null;
  const to = classFor(prop, rule.cls, write, textStyles);
  if (!to) return { ok: false, why: 'Not in the Tailwind theme' };
  let hits = files.flatMap(([key, source]) => listsOf(source, rule).map((h) => ({ ...h, key, source })));
  if (hits.length > 1 && rule.words) {
    const same = hits.filter((h) => h.words === rule.words);
    if (same.length) hits = same;
  }
  // the whole list beats a part of it
  const most = Math.max(...hits.map((h) => h.size));
  hits = hits.filter((h) => h.size === most);
  if (hits.length !== 1) return { ok: false, why: hits.length ? `Typed in ${hits.length} places` : 'Set by a library or the code' };
  const [{ key, source, at }] = hits;
  const text = source.slice(0, at) + to + source.slice(at + rule.cls.length);
  return CODE.test(key) && !parses(text) ? { ok: false, why: 'Would break the code' } : { ok: true, file: key, text, to };
};
