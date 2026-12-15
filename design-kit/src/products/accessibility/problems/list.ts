// Accessibility problems: the one list of checks, in the order the card lists them. Titles only; what each one looks for is
// in the README (no hint lines on the screen). No DOM, no Storybook import.
//
// To add a check later: one line here, its words in its message, and its code in one of the checks-*.ts files.

export type CheckKey =
  | 'contrast'
  | 'names'
  | 'headings'
  | 'order'
  | 'placeholder'
  | 'labelname'
  | 'nontext'
  | 'cbconfuse'
  | 'coloralone'
  | 'smalltext'
  | 'target24'
  | 'close'
  | 'hoverfocus'
  | 'clipped'
  | 'behindsheet'
  | 'aaa'
  | 'more'
  | 'review'
  | 'focus'
  | 'statecontrast'
  | 'selected'
  | 'disabled'
  | 'looks';

/** problems: the main list; states: the States part of the list (how controls look and say they are focused, selected, off). */
export type Part = 'problems' | 'states';

export type CheckInfo = {
  key: CheckKey;
  part: Part;
  title: string;
  /** Advice, not a failure: counted apart ("stricter note"). */
  note?: boolean;
  /** Found by axe (problems/axe.ts), not by the kit's own checks. */
  axe?: boolean;
};

export const CHECKS: CheckInfo[] = [
  { key: 'contrast', part: 'problems', title: 'Text contrast', axe: true },
  { key: 'names', part: 'problems', title: 'Missing names', axe: true },
  { key: 'headings', part: 'problems', title: 'Heading order', axe: true },
  { key: 'order', part: 'problems', title: 'Reading order' },
  { key: 'placeholder', part: 'problems', title: 'Placeholder as label' },
  { key: 'labelname', part: 'problems', title: 'Label in name' },
  { key: 'nontext', part: 'problems', title: 'Icon and border contrast' },
  { key: 'cbconfuse', part: 'problems', title: 'Colour blindness' },
  { key: 'coloralone', part: 'problems', title: 'Colour alone' },
  { key: 'smalltext', part: 'problems', title: 'Small text' },
  { key: 'target24', part: 'problems', title: 'Target size 24 px', axe: true },
  { key: 'close', part: 'problems', title: 'Targets too close' },
  { key: 'hoverfocus', part: 'problems', title: 'Content on hover or focus' },
  { key: 'clipped', part: 'problems', title: 'Cut-off text' },
  { key: 'behindsheet', part: 'problems', title: "The keyboard can reach what's behind the sheet" },
  { key: 'more', part: 'problems', title: 'Other WCAG rules', axe: true },
  { key: 'aaa', part: 'problems', title: 'Contrast AAA (stricter)', note: true, axe: true },
  { key: 'review', part: 'problems', title: 'Contrast to check by eye', note: true, axe: true },
  { key: 'focus', part: 'states', title: 'Focus ring' },
  { key: 'statecontrast', part: 'states', title: 'Contrast in states' },
  { key: 'selected', part: 'states', title: 'Selected state' },
  { key: 'disabled', part: 'states', title: 'Disabled state' },
  { key: 'looks', part: 'states', title: 'Hover, pressed and disabled looks' }
];

export const infoOf = (key: CheckKey): CheckInfo => CHECKS.find((c) => c.key === key) ?? (CHECKS[0] as CheckInfo);
/**
 * The kit's own checks are advice too (kit option accessibility: { advisory: true }): set once by the manager and the preview
 * from the page's settings, so the panel, the tab's count and the journey map's count agree.
 */
export const advice = { kitChecks: false };
export const isNote = (key: CheckKey) => infoOf(key).note === true || (advice.kitChecks && !infoOf(key).axe);

/** One problem as the card shows it. `n`: its number, on the screen and in the list. */
export type Problem = {
  id: string;
  n: number;
  check: CheckKey;
  message: string;
  /** The element, in a few words. */
  what: string;
  /** The file that draws it (React projects only), else ''. */
  file: string;
};

/** What the preview sends the card after a scan. */
export type ProblemsPayload = { storyId: string; problems: Problem[]; error?: string };

/**
 * The order of the list and of the numbers: real problems first, in the checks' order, then States, then the stricter notes.
 * Each keeps the scan's order inside its check.
 */
export const listOrder = <T extends { check: CheckKey }>(found: T[]): T[] => {
  const rank = (k: CheckKey) => {
    const i = CHECKS.findIndex((c) => c.key === k);
    const info = infoOf(k);
    return (isNote(k) ? 2000 : info.part === 'states' ? 1000 : 0) + i;
  };
  return found.map((f, i) => ({ f, i })).sort((a, b) => rank(a.f.check) - rank(b.f.check) || a.i - b.i).map((x) => x.f);
};

/** "3 problems · 1 stricter note" */
export const countText = (list: { check: CheckKey }[]) => {
  const notes = list.filter((p) => p.check === 'aaa').length;
  const byEye = list.filter((p) => p.check === 'review').length;
  const problems = list.length - notes - byEye;
  const parts = [`${problems} issue${problems === 1 ? '' : 's'}`];
  if (notes) parts.push(`${notes} stricter note${notes === 1 ? '' : 's'}`);
  if (byEye) parts.push(`${byEye} to check by eye`);
  return parts.join(' · ');
};

/** Small text: under this size (px) unless the project sets its own (kit option accessibility: { minTextPx }). */
export const MIN_TEXT_PX = 14;
