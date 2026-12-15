// Accessibility, preview side. Added to the preview only when the product is on (preset.js). Plain JS and DOM, no React: it
// works whatever framework draws the stories. Each view (views/) runs while its setting is on, again after the page changes
// (150 ms later), and is undone the moment it goes off or the story changes.
import { addons } from 'storybook/preview-api';
import { addIssueCheck } from '../../kit-ui/issues.ts';
import { KIT_PARTS } from '../../kit-ui/parts.ts';
import { newRound, notTheApp } from './marks.ts';
import { clipModesOf } from './problems/checks-page.ts';
import { advice, infoOf, isNote, MIN_TEXT_PX, type ProblemsPayload } from './problems/list.ts';
import {
  CONFIG_KEY,
  itemOn,
  EVT_PROBLEMS,
  EVT_PROBLEMS_CLOSE,
  EVT_PROBLEMS_OPEN,
  EVT_PROBLEMS_SHOW,
  G_FORCED,
  G_VISION,
  G_INVERT,
  G_MOTION,
  G_ORDER,
  G_REFLOW,
  G_RING,
  G_SPACING,
  G_TAP,
  G_TEXT_SIZE,
  type A11yConfig,
  type ProblemsShow
} from './shared.ts';
import { problems } from './views/problems.ts';
import type { StoryA11y } from './problems/axe.ts';
import { VIEWS } from './views/index.ts';
import type { Globals, Running, View } from './views/view.ts';

const STORY_ROOT = '#storybook-root';
const MAP_TAG = 'kind:map';

// The settings are Storybook globals, so they travel in the address and in Share's link. `vision` is the a11y add-on's own name:
// declared here too so it exists without the add-on (the two merge).
export const globalTypes = {
  [G_VISION]: { name: 'Vision', description: 'Accessibility: protanopia, deuteranopia, tritanopia, achromatopsia or blurred.' },
  [G_TEXT_SIZE]: { name: 'Text size', description: 'Accessibility: bigger text, like the phone’s large-text setting (0.8 to 2).' },
  [G_REFLOW]: { name: 'Smallest screen', description: 'Accessibility: on shows the story at 320 x 568 (WCAG 1.4.10).' },
  [G_INVERT]: { name: 'Smart invert', description: 'Accessibility: on or off.' },
  [G_SPACING]: { name: 'Text spacing', description: 'Accessibility: on or off (WCAG 1.4.12).' },
  [G_MOTION]: { name: 'Reduced motion', description: 'Accessibility: on or off.' },
  [G_FORCED]: { name: 'Forced colours', description: 'Accessibility: on or off.' },
  [G_TAP]: { name: 'Tap targets', description: 'Accessibility: outline tap targets under 44 px.' },
  [G_ORDER]: { name: 'Focus order', description: 'Accessibility: number what the Tab key reaches, in order.' },
  [G_RING]: { name: 'No focus ring', description: 'Accessibility: outline what the Tab key reaches but shows no focus ring.' }
};
export const initialGlobals = {
  [G_TEXT_SIZE]: '1',
  [G_REFLOW]: 'off',
  [G_INVERT]: 'off',
  [G_SPACING]: 'off',
  [G_MOTION]: 'off',
  [G_FORCED]: 'off',
  [G_TAP]: 'off',
  [G_ORDER]: 'off',
  [G_RING]: 'off'
};

// One of a journey map's live screens (an iframe of the map, not Storybook's own preview): the screen-only views stay off.
const inMapScreen = () => {
  try {
    const frame = window.frameElement;
    return Boolean(frame && frame.id !== 'storybook-preview-iframe');
  } catch {
    return false;
  }
};

let globals: Globals = {};
let storyId = '';
const config = (window as unknown as Record<string, A11yConfig | undefined>)[CONFIG_KEY];
advice.kitChecks = config?.advisory === true;
const minTextPx = (() => {
  const n = Number(config?.minTextPx);
  return n > 0 ? n : MIN_TEXT_PX;
})();
let onMap = false;
let docs = false;
const running = new Map<View, { key: string; run: Running }>();
let timer: number | undefined;
let observer: MutationObserver | null = null;

const root = (): HTMLElement => document.querySelector<HTMLElement>(STORY_ROOT) ?? document.body;
// A change of the page that is not ours: the marks are drawn again.
const isOurs = (r: MutationRecord) => {
  const n = r.target instanceof Element ? r.target : r.target.parentElement;
  const moved = [...Array.from(r.addedNodes), ...Array.from(r.removedNodes)];
  return Boolean(n && notTheApp(n)) || (moved.length > 0 && moved.every((a) => a instanceof Element && a.matches(KIT_PARTS)));
};
const watch = () => {
  if (observer) return;
  observer = new MutationObserver((records) => {
    if (records.some((r) => !isOurs(r))) {
      problems.dirty = true;
      schedule();
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open', 'aria-hidden', 'disabled'] });
};
const unwatch = () => {
  observer?.disconnect();
  observer = null;
};

const wanted = (v: View) => {
  if (docs || onMap) return '';
  if (v.screenOnly && inMapScreen()) return '';
  return v.key(globals);
};

const run = () => {
  since = 0;
  // Stop what is off or changed, start what is new (in the list's order), then draw everything again.
  for (const [v, r] of running)
    if (wanted(v) !== r.key) {
      r.run.undo();
      running.delete(v);
    }
  for (const v of VIEWS) {
    if (v.global && !itemOn(config, v.global)) continue;
    const key = wanted(v);
    if (key && !running.has(v)) running.set(v, { key, run: v.start(globals) });
  }
  if (!running.size) return unwatch();
  const el = root();
  newRound();
  for (const v of VIEWS) running.get(v)?.run.apply(el);
  // Our own changes don't count as a change of the page.
  observer?.takeRecords();
  watch();
};
// 150 ms after the last change, and within a second on a page that never rests
let since = 0;
function schedule() {
  window.clearTimeout(timer);
  since ||= Date.now();
  timer = window.setTimeout(run, Math.max(0, Math.min(150, since + 1000 - Date.now())));
}
const stopAll = () => {
  window.clearTimeout(timer);
  for (const r of running.values()) r.run.undo();
  running.clear();
  unwatch();
};

// The decorator only reads the story's settings; it draws nothing and returns the story untouched.
export const decorators = [
  (story: () => unknown, context: { id?: string; globals: Globals; tags?: string[]; viewMode?: string; parameters?: { layout?: string; a11y?: StoryA11y } }) => {
    globals = context.globals;
    onMap = Boolean(context.tags?.includes(MAP_TAG));
    docs = context.viewMode === 'docs';
    storyId = context.id ?? '';
    // A whole screen (fullscreen layout), not a component on its own: "no heading" counts.
    problems.options = { screen: context.parameters?.layout === 'fullscreen', minTextPx, clip: clipModesOf(globals) };
    problems.story = config?.axe === 'story' ? (context.parameters?.a11y ?? {}) : null;
    problems.dirty = true;
    return story();
  }
];

const ch = (() => {
  try {
    return addons.getChannel();
  } catch {
    return undefined;
  }
})();
if (ch) {
  const dirty = () => {
    problems.dirty = true;
    schedule();
  };
  ch.on('storyRendered', dirty);
  ch.on('docsRendered', () => ((docs = true), schedule()));
  ch.on('storyChanged', stopAll);
  ch.on('globalsUpdated', (e: { globals?: Globals }) => {
    if (e?.globals) {
      globals = e.globals;
      problems.options = { ...problems.options, clip: clipModesOf(globals) };
    }
    dirty();
  });
  problems.redraw = schedule;
  problems.onResult = (list, error) => ch.emit(EVT_PROBLEMS, { storyId, problems: list, ...(error ? { error } : {}) } satisfies ProblemsPayload);
  ch.on(EVT_PROBLEMS_OPEN, () => {
    problems.open = true;
    dirty();
  });
  addIssueCheck(
    () =>
      new Promise((done) => {
        ch.once(EVT_PROBLEMS, (p: ProblemsPayload) => done(p.problems.filter((x) => !isNote(x.check)).map((x) => infoOf(x.check).title)));
        ch.emit(EVT_PROBLEMS_OPEN);
      })
  );
  ch.on(EVT_PROBLEMS_CLOSE, () => {
    problems.open = false;
    schedule();
  });
  ch.on(EVT_PROBLEMS_SHOW, (show: ProblemsShow) => {
    problems.outline = Boolean(show?.outline);
    problems.pick = show?.pick ?? null;
    schedule();
  });
}
window.addEventListener('resize', () => {
  problems.dirty = true;
  schedule();
});
// Scrolling moves what the marks sit on: place them again.
window.addEventListener('scroll', () => running.size && schedule(), true);
