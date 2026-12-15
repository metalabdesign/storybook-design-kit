// The design system as the kit reads it: shared by Design check (which compares the screen with it) and Edit mode (which
// offers only its tokens). No DOM, no Storybook import.

/** What a token is for. Only these are compared with the screen. */
export const KINDS = ['colour', 'space', 'radius', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing', 'fontFamily', 'shadow'] as const;
export type Kind = (typeof KINDS)[number];

/**
 * One token: its name, what it is for, how code writes it, and its value in each theme ('' = every theme).
 * From a Tailwind theme also: its group (namespace), whether it is a role (points at another variable), and the CSS that shows it
 * on the page (its value: `ref` names a variable Tailwind may not write).
 */
export type Token = { name: string; kind: Kind; ref: string; values: Record<string, string | number>; group?: string; role?: boolean; css?: string };

/**
 * A tokens file as the kit option reads it (Node), before any value is understood: the token sets by name, and the themes
 * with the sets each one uses (Tokens Studio's $themes.json). A plain file is one set named '' and no themes.
 */
export type TokenFiles = { source: 'option' | 'file' | 'tailwind'; from: string; sets: Record<string, unknown>; themes: { name: string; sets: string[] }[] };


/** CSS variables as the kit option's CSS files set them: each rule's selector, whether a dark colour scheme query holds it, and its variables. */
export type CssVarRules = { source: 'css'; from: string; rules: { selector: string; dark: boolean; vars: Record<string, string> }[] };
