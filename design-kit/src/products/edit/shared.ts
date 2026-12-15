// Edit mode: what the Edit tab and the server agree on. Every change names its story by id; the server finds the
// story's file in Storybook's own story list, never from the browser.

/** The statuses a screen can have, written as its `status:*` tag. */
export const STATUSES = [
  ['proposal', 'Proposal'],
  ['ready', 'Ready'],
  ['placeholder', 'Placeholder']
] as const;
export type Status = (typeof STATUSES)[number][0] | '';

export type Change =
  | { kind: 'status'; story: string; status: Status }
  | { kind: 'args'; story: string; set: Record<string, unknown>; remove: string[] }
  | { kind: 'text'; story: string; from: string; to: string }
  | { kind: 'style'; story: string; prop: StyleProp; forms: string[]; rule?: StyleRule; drawn?: Drawn[]; write: StyleWrite; confirmed?: boolean };

// ---- colours and spacing: only the design system's tokens, with a safety level for each ----

export const STYLE_PROPS = ['style', 'text', 'size', 'weight', 'background', 'padding', 'gap', 'radius'] as const;
export type StyleProp = (typeof STYLE_PROPS)[number];
/** What is written in the code: a token's variable, or a component's style; `utility`: a text style class that takes the place of the one there. */
export type StyleWrite = { str: string; utility?: boolean };
/** One token a person can pick: its name, the value shown on the screen right away, and what goes in the code. */
export type StyleOption = { key: string; label: string; css: string; write: StyleWrite };
/** A component that draws the text (<Heading size="md">): its name, the props that may name its style, and where its tag is. */
export type Drawn = { name: string; props: Record<string, string | number>; file: string; line?: number };
/** The style sheet rule that sets a property: its selector, and the ways its value may be typed there. */
export type StyleRule = { selector: string; forms: string[]; /** the element's class the rule is for, all its classes and its words */ cls?: string; classes?: string[]; words?: string; /** its words in the code, while a change to them waits */ also?: string[] };
// Tailwind: the classes each property is written with, and the theme namespaces their tokens come from (the first that fits)
const FAMILY: Partial<Record<StyleProp, { starts: string[]; themes: string[] }>> = {
  text: { starts: ['text'], themes: ['text-color', 'color'] },
  size: { starts: ['text'], themes: ['text'] },
  weight: { starts: ['font'], themes: ['font-weight'] },
  background: { starts: ['bg'], themes: ['background-color', 'color'] },
  radius: { starts: ['rounded'], themes: ['radius'] },
  padding: { starts: ['p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'ps', 'pe'], themes: ['padding', 'spacing'] },
  gap: { starts: ['gap', 'gap-x', 'gap-y'], themes: ['gap', 'spacing'] }
};
const VARIANTS = /^((?:[\w-]+:)*!?)(.+)$/;
/**
 * The Tailwind class for a theme variable, with the old class's variants and side (md:px-4 and var(--spacing-6): md:px-6;
 * var(--spacing-1_5): px-1.5); without one, the class itself. '' when it isn't one.
 */
export const nextClass = (prop: StyleProp, cls: string, ref?: string): string => {
  const family = FAMILY[prop];
  const [, variants = '', body = ''] = VARIANTS.exec(cls) ?? [];
  const start = family?.starts.filter((s) => body.startsWith(`${s}-`) && !body.includes('/')).sort((a, b) => b.length - a.length)[0];
  if (!family || !start) return '';
  if (!ref) return cls;
  const name = /^var\(--([\w-]+)\)$/.exec(ref)?.[1] ?? '';
  const theme = family.themes.find((t) => name.startsWith(`${t}-`));
  return theme ? `${variants}${start}-${name.slice(theme.length + 1).replace(/_/g, '.')}` : '';
};
/** A text style class in place of another, with the old one's variants (md:type-body-sm to md:type-body-lg). */
export const swapClass = (cls: string, to: string) => `${VARIANTS.exec(cls)?.[1] ?? ''}${to}`;
/** The kit's settings for Edit mode, in the preview's head: the text styles a text may take, and the contract. */
export type EditConfig = { textStyles: string[]; contract: import('../../design-system/contract.ts').Contract | null };
export const EDIT_CONFIG_KEY = '__designKitEdit';
/** A property of the picked element: its value now, the token it matches, the ways the code may write it, and the tokens. */
export type PickedProp = { prop: StyleProp; value: string; token?: string; forms: string[]; rule?: StyleRule; drawn?: Drawn[]; options: StyleOption[] };
/** The element the person clicked on the screen: the screen to the manager (null: nothing picked). */
export type Picked = { story: string; /** where it is on the screen, as a selector */ at: string; /** its text in the list */ textId?: string; props: PickedProp[]; source: string } | null;
/**
 * Safe: written in this story's own file. Warn: written in a file other screens use too (`reach` of them): allowed only
 * after a clear confirm. Locked: changing it here would break something or can't be placed (`why`).
 */
export type StyleLevel = 'safe' | 'warn' | 'locked';
export type StyleCheck = { id: number; story: string; prop: StyleProp; forms: string[]; rule?: StyleRule; drawn?: Drawn[] };
export type StyleAnswer = { id: number; prop: StyleProp; level: StyleLevel; file?: string; reach?: number; selector?: string; why?: string; /** a text style's name now, and the ones the project uses */ now?: string; styles?: string[] };
export const EVT_PICKED = `${__KIT_NAME__}/edit/picked`;
export const EVT_STYLE_CHECK = `${__KIT_NAME__}/edit/style-check`;
export const EVT_STYLE_ANSWER = `${__KIT_NAME__}/edit/style-answer`;
/** The CSS properties each picker changes on the screen. */
export const CSS_OF: Record<StyleProp, string[]> = {
  style: [],
  text: ['color'],
  size: ['font-size'],
  weight: ['font-weight'],
  background: ['background-color'],
  padding: ['padding'],
  gap: ['gap'],
  radius: ['border-radius']
};
export const STYLE_WORDS: Record<StyleProp, string> = { style: 'Text style', text: 'Text colour', size: 'Text size', weight: 'Text weight', background: 'Background', padding: 'Padding', gap: 'Gap', radius: 'Corner radius' };

export type SaveRequest = { id: number; changes: Change[] };
export type SaveAnswer = { id: number; ok: true; files: string[] } | { id: number; ok: false; error: string; story?: string };

export const EVT_SAVE = `${__KIT_NAME__}/edit/save`;
export const EVT_SAVED = `${__KIT_NAME__}/edit/saved`;
/** Edit mode on or off and what waits to be saved on this screen: the manager to the screen (sent again after each render). */
export const EVT_MODE = `${__KIT_NAME__}/edit/mode`;
export type Mode = { on: boolean; texts: { from: string; to: string; at: string }[]; styles: { at: string; prop: StyleProp; css: string; /** a text style: its class, then the new one */ swap?: [string, string] }[] };
/** A text the person changed on the screen, and where it is (as a selector): the screen to the manager. */
export const EVT_TYPED = `${__KIT_NAME__}/edit/typed`;
/** Can this text be changed, and where: the manager asks the server before the change waits. */
export const EVT_TEXT_CHECK = `${__KIT_NAME__}/edit/text-check`;
export const EVT_TEXT_ANSWER = `${__KIT_NAME__}/edit/text-answer`;
export type TextCheck = { id: number; story: string; from: string; to: string };
/** Which of these texts can't be changed, and why: asked once for the whole list. */
export const EVT_LOCKS_CHECK = `${__KIT_NAME__}/edit/locks-check`;
export const EVT_LOCKS = `${__KIT_NAME__}/edit/locks`;
export type LocksCheck = { story: string; texts: string[] };
/** Each text asked, with its reason ('' when it can be changed). */
export type Locks = { story: string; why: Record<string, string> };
export type TextAnswer = { id: number; ok: true; file: string } | { id: number; ok: false; error: string };

/** A story's tags with one status: the old `status:*` tag out, the new one in (none for ''). */
export const withStatus = (tags: readonly string[], status: Status): string[] => [...tags.filter((t) => !t.startsWith('status:')), ...(status ? [`status:${status}`] : [])];

/** Cmd/Ctrl+Z undoes, Cmd/Ctrl+Y or Shift+Cmd/Ctrl+Z redoes, while Edit mode is on and no field is being typed in. */
export const undoKey = (e: { key: string; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): 'undo' | 'redo' | null => {
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return null;
  const k = e.key.toLowerCase();
  if (k === 'y') return 'redo';
  if (k === 'z') return e.shiftKey ? 'redo' : 'undo';
  return null;
};

/** Undo or Redo pressed while the screen has the keyboard: the screen to the manager. */
export const EVT_UNDO = `${__KIT_NAME__}/edit/undo`;
/** Escape pressed while the screen has the keyboard: the screen to the manager. */
export const EVT_ESCAPE = `${__KIT_NAME__}/edit/escape`;
/** The texts that can be changed, marked on the screen: the manager to the screen. */
export const EVT_EDITABLE = `${__KIT_NAME__}/edit/editable`;
