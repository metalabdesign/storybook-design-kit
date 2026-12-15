// Accessibility issues on the screen: while the card is open the story is scanned (problems/scan.ts), again after each change
// of the page; the card gets the list. "Outline issues on the screen" outlines each one with its number at the element's
// top-left corner (Accessibility's corner); a picked row stands out and the rest fade (outline off: only that one).
import { KIT } from '../../../kit-ui/colours.ts';
import { KIT_PARTS } from '../../../kit-ui/parts.ts';
import { BADGES, EDGE, layer, LINES, MARK, placeMarkers, visibleRect } from '../marks.ts';
import { axeOptions, hitsFromAxe, storyAxe, type AxeResult, type StoryA11y } from '../problems/axe.ts';
import { measureOutOfView } from '../problems/out-of-view.ts';
import { finish, ownHits, type Found, type ScanOptions } from '../problems/scan.ts';
import type { Problem } from '../problems/list.ts';
import type { View } from './view.ts';
import { CORNER, TEXT } from '../../../kit-ui/sizes.ts';
import { SCREEN_FONT } from '../../../kit-ui/font.ts';

/** Set by the preview: the card is open, what it asks to show, and the scan's settings for this story. */
export const problems = {
  open: false,
  outline: false,
  pick: null as string | null,
  options: { screen: false, minTextPx: 14, clip: [] } as ScanOptions,
  /** The story's `parameters.a11y` when axe follows the story (kit option axe: 'story'), else null: the kit's own scope. */
  story: null as StoryA11y | null,
  /** The page changed (or the settings did) since the last scan. */
  dirty: true,
  /** Told after each scan that found something different. */
  onResult: (_list: Problem[], _error?: string) => {},
  /** Asks the preview to draw again (axe answers later than the kit's own checks). */
  redraw: () => {}
};

// axe-core (Deque, MPL-2.0), loaded the first time the card opens. A dependency of the kit, never copied or changed.
type Axe = { run: (context: unknown, options: unknown) => Promise<AxeResult>; reset?: () => void; configure?: (config: unknown) => void };
let axeLoad: Promise<Axe> | null = null;
const loadAxe = () =>
  (axeLoad ??= import('axe-core').then((m: unknown) => {
    const mod = m as { default?: Axe; run?: Axe['run'] };
    const axe = mod.default?.run ? mod.default : mod.run ? (mod as Axe) : (window as unknown as { axe?: Axe }).axe;
    if (!axe) throw new Error('the accessibility checker (axe-core) did not load');
    return axe;
  }));
// The kit's own layers drawn over the screen (these outlines, Design check's, notes, layout guides, the device frame). axe
// measures contrast by what lies on top of a text: while it runs they are hidden, or it blames the kit's outlines.
const OVERLAYS = '[data-dk-a11y]:not(style, [data-dk-a11y="vision"]), [data-design-kit-ui], [data-kit-layout-guides], [data-kit-sizes-overlay]';
const HIDE_ID = 'kit-a11y-axe-hide';
const hideOverlays = (on: boolean) => {
  document.getElementById(HIDE_ID)?.remove();
  if (!on) return;
  const style = document.createElement('style');
  style.id = HIDE_ID;
  // a note being written keeps the keyboard
  style.textContent = `:is(${OVERLAYS}):not(:focus-within) { display: none !important; }`;
  document.head.append(style);
};
// axe refuses a second run while one is going: one at a time.
let queue: Promise<unknown> = Promise.resolve();
const NOTHING: AxeResult = { violations: [], incomplete: [] };
const runAxe = (root: Element, screen: boolean, story: StoryA11y | null) => {
  const next = queue.then(async () => {
    if (story?.disable) return NOTHING;
    const axe = await loadAxe();
    const kitParts = KIT_PARTS.split(',').map((s) => s.trim());
    // axe's settings are global to the page: put back to axe's own before each run, as the a11y add-on does
    axe.reset?.();
    const settings = story ? storyAxe(story, kitParts) : null;
    if (settings) axe.configure?.(settings.config);
    hideOverlays(true);
    try {
      return settings ? await axe.run(settings.context, settings.options) : await axe.run({ include: [root], exclude: kitParts }, axeOptions(screen));
    } finally {
      hideOverlays(false);
    }
  });
  queue = next.catch(() => {});
  return next;
};
// axe names an element by a selector (a list of them through shadow roots).
const findTarget = (target: unknown[]): Element | null => {
  let scope: Document | ShadowRoot = document;
  let el: Element | null = null;
  for (const step of target) {
    const sel = Array.isArray(step) ? step : [step];
    for (const s of sel) {
      el = scope.querySelector(String(s));
      if (!el) return null;
      if (el.shadowRoot) scope = el.shadowRoot;
    }
  }
  return el;
};

const H = 20;
const widthOf = (n: number) => Math.max(H, String(n).length * 7 + 12);

// a page that keeps changing (a clock, an animation) is checked at most this often, in ms
const REST = 1500;

export const problemsView: View = {
  global: '',
  screenOnly: true,
  key: () => (problems.open ? 'on' : ''),
  start: () => {
    let on: HTMLElement | null = null;
    let found: Found[] = [];
    let sent = '';
    // a newer scan makes an older axe answer stale
    let round = 0;
    let last = -REST;
    let later: number | undefined;
    const send = (error?: string) => {
      const list = found.map(({ el: _el, ...p }) => p);
      const sig = JSON.stringify([list, error]);
      if (sig !== sent) {
        sent = sig;
        problems.onResult(list, error);
      }
    };
    return {
      apply: (root) => {
        const wait = last + REST - performance.now();
        if (problems.dirty && wait > 0) {
          window.clearTimeout(later);
          later = window.setTimeout(problems.redraw, wait);
        } else if (problems.dirty) {
          problems.dirty = false;
          last = performance.now();
          const mine = ++round;
          try {
            const own = ownHits(root, problems.options);
            // the kit's checks and axe's are sent together, once axe answers: the numbers don't jump
            runAxe(root, problems.options.screen, problems.story).then(
              (result) => {
                if (mine !== round) return;
                found = finish(root, [...own, ...hitsFromAxe(measureOutOfView(result, findTarget), findTarget)]);
                send();
                problems.redraw();
              },
              (e: unknown) => {
                if (mine !== round) return;
                found = finish(root, own);
                send(`${e instanceof Error ? e.message : String(e)}. Only the kit's own checks ran`);
                problems.redraw();
              }
            );
          } catch (e) {
            found = [];
            send(e instanceof Error ? e.message : String(e));
          }
        }
        on?.remove();
        on = null;
        // outline on: every issue, a picked one stands out and the rest fade; outline off: only the picked one
        const shown = problems.outline ? found : problems.pick ? found.filter((f) => f.id === problems.pick) : [];
        const faded = (f: { id: string }) => Boolean(problems.pick) && f.id !== problems.pick;
        if (!shown.length) return;
        on = layer();
        const c = KIT.a11y;
        const sx = window.scrollX;
        const sy = window.scrollY;
        const boxes: { f: Found; r: DOMRect }[] = [];
        for (const f of shown) {
          const r = visibleRect(f.el);
          if (r) boxes.push({ f, r });
        }
        for (const { f, r } of boxes) {
          const box = document.createElement('div');
          box.setAttribute(MARK, 'problem');
          Object.assign(box.style, {
            position: 'absolute',
            left: `${r.left + sx}px`,
            top: `${r.top + sy}px`,
            width: `${r.width}px`,
            height: `${r.height}px`,
            outline: `2px solid ${c.problem}`,
            outlineOffset: '1px',
            borderRadius: `${CORNER.small}px`,
            zIndex: LINES,
            opacity: faded(f) ? '0.25' : '1'
          });
          on.append(box);
        }
        const edge = EDGE;
        const spots = placeMarkers(
          boxes.map(({ f, r }) => ({ box: { left: r.left + sx, top: r.top + sy, right: r.right + sx, bottom: r.bottom + sy }, w: widthOf(f.n), h: H })),
          { left: sx + edge, top: sy + edge, right: sx + document.documentElement.clientWidth - edge, bottom: sy + window.innerHeight - edge }
        );
        boxes.forEach(({ f }, i) => {
          const at = spots[i] as { x: number; y: number };
          const badge = document.createElement('div');
          badge.setAttribute(MARK, 'problem-number');
          badge.textContent = String(f.n);
          Object.assign(badge.style, {
            position: 'absolute',
            left: `${at.x}px`,
            top: `${at.y}px`,
            width: `${widthOf(f.n)}px`,
            height: `${H}px`,
            boxSizing: 'border-box',
            // A tag with square corners: issues read apart from focus order's round badges, and come first.
            borderRadius: `${CORNER.small}px`,
            background: c.problem,
            boxShadow: `0 0 0 1.5px ${c.problemText}`,
            color: c.problemText,
            font: `700 ${TEXT.small}px/20px ${SCREEN_FONT}`,
            textAlign: 'center',
            zIndex: BADGES,
            opacity: faded(f) ? '0.25' : '1'
          });
          on?.append(badge);
        });
        document.body.append(on);
      },
      undo: () => {
        on?.remove();
        on = null;
        found = [];
        sent = '';
        round++;
        window.clearTimeout(later);
        problems.dirty = true;
      }
    };
  }
};
