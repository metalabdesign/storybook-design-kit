// A design system's contract: which of its tokens Edit mode may offer and write. Shared by the page (what the pickers list) and
// the server (what a save may write), so the two always agree. Pure: no DOM, no Node, no Storybook import.
import type { Kind } from './types.ts';

/** One variable of a Tailwind 4 `@theme` block, as written: `--color-primary: var(--primary)`. */
export type ThemeVar = { name: string; value: string };
/** One `@utility` and the CSS properties it sets. */
export type Utility = { name: string; sets: string[] };
/** Tailwind 4's tokens, read from the CSS files the kit option lists (design-system/theme-css.cjs). */
export type ThemeCss = { source: 'tailwind'; from: string; vars: ThemeVar[]; utilities: Utility[] };

/**
 * What Edit may offer. Every part is optional; with none, every token is offered.
 * groups: the token groups offered (a Tailwind namespace such as `color`, `radius`, `spacing`, `padding`; else the token's kind).
 * roles: groups where only role tokens are offered: a token whose value is another variable (`--radius-control: var(--control-radius)`),
 *   not a step with a value of its own (`--radius-lg: 0.625rem`).
 * composites: the class prefix of the text styles (`type-`): a text's style is changed as one class, and its size and weight are
 *   never offered on their own.
 */
export type Contract = { groups?: string[]; roles?: string[]; composites?: string };

// the namespaces of Tailwind 4's theme that Edit and Design check read, the longest first (text-color before text)
const NAMESPACES: [string, Kind][] = [
  ['background-color', 'colour'],
  ['text-color', 'colour'],
  ['border-color', 'colour'],
  ['font-weight', 'fontWeight'],
  ['color', 'colour'],
  ['radius', 'radius'],
  ['spacing', 'space'],
  ['padding', 'space'],
  ['gap', 'space'],
  ['text', 'fontSize']
];

/** A theme variable's group (its namespace), its name in the class (`primary`) and its kind; null when it is none of these. */
export const groupOf = (name: string): { group: string; key: string; kind: Kind } | null => {
  const bare = name.replace(/^--/, '');
  for (const [group, kind] of NAMESPACES)
    if (bare.startsWith(`${group}-`)) {
      const key = bare.slice(group.length + 1);
      // --text-sm--line-height: a part of a token, not one
      return key && !key.includes('--') ? { group, key, kind } : null;
    }
  return null;
};

/** A role points at another variable; a step has a value of its own. */
export const isRole = (value: string) => /^var\(\s*--[\w-]+\s*\)$/.test(value.trim());

/** One token is offered under the contract. `group`: its namespace, or its kind for tokens that have none. */
export const allowed = (t: { group?: string; kind?: string; role?: boolean }, c?: Contract | null) => {
  if (!c) return true;
  const group = t.group ?? t.kind ?? '';
  if (c.groups && !c.groups.includes(group)) return false;
  return !(c.roles?.includes(group) && !t.role);
};

/** The text styles under the contract: utilities with its prefix that set a font size. */
export const textStylesOf = (utilities: readonly Utility[], c?: Contract | null): string[] =>
  c?.composites ? utilities.filter((u) => u.name.startsWith(c.composites as string) && u.sets.includes('font-size')).map((u) => u.name) : [];

/** What a save may write: each allowed token's variable (`var(--color-primary)`), and the text styles. */
export const writable = (theme: ThemeCss, c?: Contract | null) => ({
  refs: theme.vars.flatMap((v) => {
    const g = groupOf(v.name);
    return g && allowed({ group: g.group, role: isRole(v.value) }, c) ? [`var(${v.name})`] : [];
  }),
  textStyles: textStylesOf(theme.utilities, c)
});

/** The kit option's contract, kept to the parts it understands. */
export const readContract = (option: unknown): Contract | null => {
  if (typeof option !== 'object' || option === null || Array.isArray(option)) return null;
  const o = option as Record<string, unknown>;
  const strings = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : undefined);
  const c: Contract = {};
  const groups = strings(o.groups);
  const roles = strings(o.roles);
  if (groups) c.groups = groups;
  if (roles) c.roles = roles;
  if (typeof o.composites === 'string' && o.composites) c.composites = o.composites;
  return Object.keys(c).length ? c : null;
};
