// Accessibility problems found by axe-core (Deque, MPL-2.0, used as it is): which of its rules run, and its results turned into
// the kit's findings with the kit's own words. Pure: no axe import, no page; preview side passes axe's result and an element finder.
import type { CheckKey } from './list.ts';

/** The part of axe's result the kit reads. */
export type AxeNode = { target: unknown[]; any?: { id?: string; data?: unknown; message?: string }[]; all?: { message?: string }[]; none?: { message?: string }[] };
export type AxeRule = { id: string; help: string; nodes: AxeNode[] };
export type AxeResult = { violations: AxeRule[]; incomplete: AxeRule[] };
export type AxeHit = { check: CheckKey; el: Element; message: string };

/** axe's rules that sit under one of the kit's own titles; every other rule found goes under "Other WCAG rules". */
export const RULE_CHECK: Record<string, CheckKey> = {
  'color-contrast': 'contrast',
  'color-contrast-enhanced': 'aaa',
  'heading-order': 'headings',
  'page-has-heading-one': 'headings',
  'empty-heading': 'headings',
  'target-size': 'target24',
  'button-name': 'names',
  'link-name': 'names',
  'image-alt': 'names',
  'input-image-alt': 'names',
  'input-button-name': 'names',
  'svg-img-alt': 'names',
  'role-img-alt': 'names',
  'area-alt': 'names',
  'object-alt': 'names',
  'select-name': 'names',
  label: 'names',
  'aria-command-name': 'names',
  'aria-input-field-name': 'names',
  'aria-toggle-field-name': 'names',
  'aria-meter-name': 'names',
  'aria-progressbar-name': 'names',
  'aria-tooltip-name': 'names',
  'aria-treeitem-name': 'names',
  'aria-dialog-name': 'names',
  'frame-title': 'names',
  'summary-name': 'names'
};

// Rules about a whole web page (its title, language, landmarks, skip link): a story is a part of a page, so they never apply.
const PAGE_RULES = ['document-title', 'html-has-lang', 'html-lang-valid', 'html-xml-lang-mismatch', 'valid-lang', 'bypass', 'region', 'landmark-one-main', 'meta-viewport', 'meta-viewport-large', 'meta-refresh', 'skip-link'];

/** What axe runs: WCAG 2.0-2.2 A and AA, best practice, and AAA contrast as the stricter note. "No level 1 heading" only on a whole screen. */
export const axeOptions = (screen: boolean) => ({
  runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
  rules: {
    ...Object.fromEntries(PAGE_RULES.map((id) => [id, { enabled: false }])),
    'color-contrast-enhanced': { enabled: true },
    'page-has-heading-one': { enabled: screen }
  },
  resultTypes: ['violations', 'incomplete']
});

/** A story's `parameters.a11y`, as Storybook's a11y add-on reads it. */
export type StoryA11y = { context?: unknown; config?: { rules?: { id?: string; enabled?: boolean }[] } & Record<string, unknown>; options?: Record<string, unknown>; disable?: boolean };
// What the a11y add-on always leaves out: Storybook's own parts, and the landmark rule a component never passes.
const ADDON_EXCLUDE = ['.sb-wrapper', '#storybook-docs', '#storybook-highlights-root'];
const ADDON_OFF_RULES = ['region'];

/**
 * axe's settings from a story's `parameters.a11y`, the way Storybook's a11y add-on (and so its story tests) builds them:
 * the whole page unless `context` says otherwise, `config` for axe.configure with `region` off, `options` for axe.run.
 * `exclude`: the kit's own parts, left out too.
 */
export const storyAxe = (a11y: StoryA11y, exclude: string[]) => {
  const context: { include: unknown; exclude: unknown[] } = { include: document.body, exclude: [...ADDON_EXCLUDE, ...exclude] };
  const given = a11y.context;
  if (given !== undefined) {
    const parts = typeof given === 'object' && given !== null ? (given as { include?: unknown; exclude?: unknown }) : {};
    if (parts.include !== undefined) context.include = parts.include;
    else if (parts.exclude === undefined) context.include = given;
    if (parts.exclude !== undefined) context.exclude = context.exclude.concat(parts.exclude);
  }
  const config = { ...a11y.config, rules: [...ADDON_OFF_RULES.map((id) => ({ id, enabled: false })), ...(a11y.config?.rules ?? [])] };
  const options = a11y.options ?? {};
  // Rules switched off in config stay off when options pick rules by tag.
  const off = Object.fromEntries(config.rules.filter((r) => r.id && r.enabled === false).map((r) => [r.id as string, { enabled: false }]));
  const run = options.runOnly ? { ...options, rules: { ...off, ...(options.rules as object | undefined) } } : { ...options };
  return { context, config, options: { ...run, resultTypes: ['violations', 'incomplete'] } };
};

// Why axe could not measure a text's contrast. Only these are worth a look by eye; the rest ("no value yet", "off the screen",
// "a single character") are not about how the screen looks.
const REVIEW_WHY: Record<string, string> = {
  bgImage: 'The text sits on a picture, so its contrast could not be measured',
  imgNode: 'The text sits on a picture, so its contrast could not be measured',
  bgGradient: 'The text sits on a gradient, so its contrast could not be measured',
  bgOverlap: 'Something on the screen covers this text, so its contrast could not be measured',
  elmPartiallyObscured: 'Something on the screen partly covers this text, so its contrast could not be measured',
  elmPartiallyObscuring: 'This text partly covers something else, so its contrast could not be measured',
  fgAlpha: 'The text colour is see-through, so its contrast could not be measured',
  pseudoContent: 'A decoration sits behind the text, so its contrast could not be measured'
};

type Contrast = { fgColor?: string; bgColor?: string; contrastRatio?: number; expectedContrastRatio?: string; fontSize?: string; fontWeight?: string; messageKey?: string };
const contrastOf = (n: AxeNode): Contrast => (n.any?.[0]?.data ?? {}) as Contrast;
const ratio = (r: number | undefined) => `${Math.floor((r ?? 0) * 100) / 100}:1`;
const needs = (c: Contrast) => (c.expectedContrastRatio ?? '').replace(/:1$/, '') || '4.5';
const firstLine = (n: AxeNode) => [...(n.any ?? []), ...(n.all ?? []), ...(n.none ?? [])].map((c) => c.message).find(Boolean) ?? '';
const sentence = (s: string) => {
  const t = s.trim().replace(/\s+/g, ' ');
  return t ? `${t[0]?.toUpperCase()}${t.slice(1)}${/[.!?]$/.test(t) ? '' : '.'}` : '';
};

/** The kit's words for one place axe found. */
export const messageOf = (rule: AxeRule, n: AxeNode, check: CheckKey): string => {
  if (check === 'contrast') return `Text contrast ${ratio(contrastOf(n).contrastRatio)}. It needs ${needs(contrastOf(n))}:1 (WCAG 1.4.3).`;
  if (check === 'aaa') return `Contrast ${ratio(contrastOf(n).contrastRatio)}. Passes AA, but AAA (stricter) asks for ${needs(contrastOf(n))}:1.`;
  if (check === 'review') return `${REVIEW_WHY[contrastOf(n).messageKey ?? ''] ?? 'The contrast could not be measured'}. Check it by eye (WCAG 1.4.3).`;
  if (rule.id === 'page-has-heading-one') return 'This screen has no level 1 heading.';
  if (rule.id === 'heading-order') return 'Heading levels should only go up one at a time.';
  if (rule.id === 'empty-heading') return 'This heading has no text.';
  if (rule.id === 'target-size') return `${sentence(firstLine(n))} Targets need 24 × 24 px, or room around them (WCAG 2.5.8).`;
  if (check === 'names') return `${sentence(rule.help)} ${sentence(firstLine(n))}`.trim();
  return `${sentence(rule.help)} ${sentence(firstLine(n))}`.trim();
};

/**
 * axe's result as the kit's findings. `find` turns axe's selector into the element (null: not on the screen any more, dropped).
 * Text with the same colours on the same background is one finding ("the same for N more"), as the kit's own checks did.
 * Of axe's "needs review" only contrast is kept, as a note.
 */
export const hitsFromAxe = (result: AxeResult, find: (target: unknown[]) => Element | null): AxeHit[] => {
  const out: AxeHit[] = [];
  const groups = new Map<string, { hit: AxeHit; more: number }>();
  const add = (rule: AxeRule, check: CheckKey) => {
    for (const n of rule.nodes) {
      const el = find(n.target);
      if (!el) continue;
      const hit = { check, el, message: messageOf(rule, n, check) };
      if (check !== 'contrast' && check !== 'aaa') {
        out.push(hit);
        continue;
      }
      const c = contrastOf(n);
      const key = `${check}|${c.fgColor}|${c.bgColor}|${c.fontSize}|${c.fontWeight}`;
      const had = groups.get(key);
      if (had) had.more++;
      else groups.set(key, { hit, more: 0 });
    }
  };
  for (const rule of result.violations) add(rule, RULE_CHECK[rule.id] ?? 'more');
  for (const rule of result.incomplete)
    if (rule.id === 'color-contrast') add({ ...rule, nodes: rule.nodes.filter((n) => contrastOf(n).messageKey! in REVIEW_WHY) }, 'review');
  for (const { hit, more } of groups.values())
    out.push(more ? { ...hit, message: `${hit.message} The same for ${more} more text${more === 1 ? '' : 's'} with these colours.` } : hit);
  return out;
};
