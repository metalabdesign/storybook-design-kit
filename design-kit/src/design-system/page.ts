// The design system as the page has it (preview side, plain DOM): shared by Design check and Edit mode. First found wins:
// the tokens the kit found in the project (Design check puts them in the page's head), the story's own
// (parameters.designKit.tokens, any tokens tree or theme object), the page's CSS variables by theme, else the values the
// screen uses (house style). Reads only.
import { colourOf, hexOf, readFiles, readVars, themeOf } from './tokens.ts';
import type { CssVarRules, Kind, Token, TokenFiles } from './types.ts';
import { groupOf, isRole, type ThemeCss } from './contract.ts';
import { pageSheets } from '../kit-ui/sheets.ts';

/** Where the system came from. */
export type Source = 'option' | 'file' | 'tailwind' | 'story' | 'css' | 'house';
/** Values used on the screen, with how often (house style). */
export type Used = Token & { uses: number };
/** Where the kit option's tokens wait in the page's head. */
export const CONFIG_KEY = '__designKitDesignCheck';
const MAX_ELEMENTS = 3000;

const rootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

// ---- CSS variables by theme ----

/** Every variable set anywhere on the page, and the page's uses of variables set nowhere (a typo, a removed token). */
let defined = new Set<string>();
let unset: { name: string; sel: string }[] = [];
/** The page's uses of variables set nowhere, from the last read (a typo, a removed token). */
export const unsetUses = () => unset;
const VAR_USE = /var\(\s*(--[\w-]+)\s*([,)])/g;

const cssVars = (): Record<string, Record<string, string>> => {
  const by: Record<string, Record<string, string>> = {};
  defined = new Set();
  const uses: { name: string; sel: string }[] = [];
  // scope: a font's own rule (Tamagui's .font_display) names the same variables as every other font: kept apart by its name
  const put = (theme: string, style: CSSStyleDeclaration, scope = '') => {
    for (let i = 0; i < style.length; i++) {
      const n = style[i] ?? '';
      if (!n.startsWith('--') || /^--(sb|dk|kit)-/.test(n)) continue;
      (by[theme] ??= {})[scope ? `--${scope}-${n.slice(2)}` : n] = style.getPropertyValue(n).trim();
    }
  };
  const walk = (rules: CSSRuleList, dark: boolean) => {
    for (const r of Array.from(rules)) {
      if (r instanceof CSSStyleRule) {
        for (let i = 0; i < r.style.length; i++) {
          const n = r.style[i] ?? '';
          if (n.startsWith('--')) defined.add(n);
          // a use with no fallback: when nothing sets it, the property is simply dropped
          if (!n.startsWith('--'))
            for (const m of r.style.getPropertyValue(n).matchAll(VAR_USE)) if (m[2] === ')' && !/^--(sb|dk|kit)-/.test(m[1] ?? '')) uses.push({ name: m[1] ?? '', sel: r.selectorText });
        }
        const theme = themeOf(r.selectorText, dark);
        if (theme !== null) put(theme, r.style, /(?:^|,)\s*(?::root\s+)?\.font_([\w-]+)\s*(?:,|$)/.exec(r.selectorText)?.[1] ?? '');
      } else if (r instanceof CSSMediaRule) walk(r.cssRules, dark || /prefers-color-scheme:\s*dark/.test(r.conditionText));
      else if ('cssRules' in r) walk((r as CSSGroupingRule).cssRules, dark);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules, false);
  // variables set from script on the page's root, or on the app's own elements
  put('', document.documentElement.style);
  for (let i = 0; i < document.documentElement.style.length; i++) defined.add(document.documentElement.style[i] ?? '');
  for (const el of Array.from((document.getElementById('storybook-root') ?? document.body).querySelectorAll<HTMLElement>('[style*="--"]')))
    for (let i = 0; i < el.style.length; i++) defined.add(el.style[i] ?? '');
  unset = uses.filter((u) => !defined.has(u.name));
  return by;
};

// ---- house style: the values this screen uses ----

const house = (): Used[] => {
  const seen = new Map<string, Token & { uses: number }>();
  const add = (kind: Kind, value: string | number) => {
    const key = `${kind}|${value}`;
    const t = seen.get(key);
    if (t) t.uses++;
    else seen.set(key, { name: String(value), kind, ref: String(value), values: { '': value }, uses: 1 });
  };
  const px = (v: string) => parseFloat(v) || 0;
  const colour = (v: string) => {
    const c = colourOf(v);
    if (c && c[3] > 0) add('colour', hexOf(c));
  };
  const root = document.getElementById('storybook-root') ?? document.body;
  let n = 0;
  for (const el of Array.from(root.querySelectorAll<HTMLElement>('*'))) {
    if (++n > MAX_ELEMENTS) break;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none') continue;
    const text = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
    if (text) {
      colour(s.color);
      add('fontSize', px(s.fontSize));
      add('fontWeight', Number(s.fontWeight) || 400);
      add('fontFamily', s.fontFamily);
      if (s.lineHeight !== 'normal') add('lineHeight', px(s.lineHeight));
    }
    colour(s.backgroundColor);
    for (const side of ['Top', 'Right', 'Bottom', 'Left'] as const)
      if (px(s.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0) colour(s.getPropertyValue(`border-${side.toLowerCase()}-color`));
    for (const p of ['padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'row-gap', 'column-gap']) {
      const v = px(s.getPropertyValue(p));
      if (v > 0) add('space', v);
    }
    const radius = px(s.borderTopLeftRadius);
    if (radius > 0) add('radius', radius);
    if (s.boxShadow && s.boxShadow !== 'none') add('shadow', s.boxShadow);
  }
  return [...seen.values()];
};

// ---- a Tailwind theme: its variables' values as the page has them now (this mode, this theme) ----

const readProbe = (kind: Kind, probe: HTMLElement, css: string): string | number | null => {
  probe.removeAttribute('style');
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;inset-block-start:0;inset-inline-start:0';
  const s = getComputedStyle(probe);
  // properties that are not inherited: a value the page can't resolve reads as the property's start value
  if (kind === 'colour') {
    probe.style.backgroundColor = css;
    const c = colourOf(s.backgroundColor);
    return c && c[3] > 0 ? hexOf(c) : null;
  }
  if (kind === 'fontWeight') {
    probe.style.fontWeight = css;
    return Number(s.fontWeight) || null;
  }
  if (kind === 'fontSize') {
    probe.style.fontSize = css;
    return parseFloat(s.fontSize) || null;
  }
  probe.style.maxWidth = css;
  return s.maxWidth === 'none' ? null : parseFloat(s.maxWidth);
};
/** The theme's tokens with each one's value now. A variable of the theme inside another's value is put in first. */
const themeTokens = (theme: ThemeCss): Token[] => {
  const byName = new Map(theme.vars.map((v) => [v.name, v.value]));
  const expand = (v: string, depth = 0): string =>
    depth > 10 ? v : v.replace(/var\(\s*(--[\w-]+)\s*\)/g, (m, n: string) => (byName.has(n) ? expand(byName.get(n) ?? '', depth + 1) : m));
  const probe = document.createElement('div');
  probe.setAttribute('data-design-kit-ui', 'probe');
  (document.getElementById('storybook-root') ?? document.body).append(probe);
  try {
    return theme.vars.flatMap((v) => {
      const g = groupOf(v.name);
      if (!g) return [];
      const css = expand(v.value);
      const value = readProbe(g.kind, probe, css);
      return value === null ? [] : [{ name: v.name.slice(2), kind: g.kind, ref: `var(${v.name})`, values: { '': value }, group: g.group, role: isRole(v.value), css }];
    });
  } finally {
    probe.remove();
  }
};

// ---- the system ----

/** The page's CSS variables as tokens, whatever else the project has. */
export const pageVars = (): Token[] => readVars(cssVars(), rootPx()).tokens;

export type Read = { source: Source; from: string; themes: string[]; tokens: Token[]; note?: string; used?: Used[] };
/** The design system the page has, first found wins (see the file's top); house style when none. */
export const readSystem = (storyTokens?: unknown): Read => {
  const head = (globalThis as Record<string, unknown>)[CONFIG_KEY] as TokenFiles | ThemeCss | CssVarRules | { error: string } | null | undefined;
  const note = head && 'error' in head ? head.error : undefined;
  const px = rootPx();
  unset = [];
  if (head && 'vars' in head) {
    const tokens = themeTokens(head);
    if (tokens.length) return { source: head.source, from: head.from, themes: [], tokens };
  }
  if (head && 'rules' in head) {
    const byTheme: Record<string, Record<string, string>> = {};
    for (const r of head.rules) {
      const theme = themeOf(r.selector, r.dark);
      if (theme !== null) Object.assign((byTheme[theme] ??= {}), r.vars);
    }
    const r = readVars(byTheme, px);
    if (r.tokens.length) return { source: 'css', from: head.from, ...r };
  }
  if (head && 'sets' in head) {
    const r = readFiles(head, px);
    if (r.tokens.length) return { source: head.source, from: head.from, ...r };
  }
  if (isObj(storyTokens)) {
    const r = readFiles({ sets: { '': storyTokens }, themes: [] }, px);
    if (r.tokens.length) return { source: 'story', from: '', ...r, note };
  }
  const vars = readVars(cssVars(), px);
  if (vars.tokens.length >= 3) return { source: 'css', from: '', ...vars, note };
  unset = [];
  const used = house();
  return { source: 'house', from: '', themes: [], tokens: used, used, note };
};

