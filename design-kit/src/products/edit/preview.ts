// Edit mode, preview side: while Edit mode is on, a text under the pointer is outlined, a double click lets the person
// type over it (Enter or clicking away ends, Escape puts it back), a click picks an element for its colours and spacing
// (the design system's tokens are read here, as Design check reads them), and clicks don't navigate. The changed text goes to
// the manager, which checks where it is typed before it waits. What waits to be saved is shown again after each
// render. Plain DOM, so it works whatever framework draws the stories. Added only when the product is on.
import { addons } from 'storybook/preview-api';
import { STORY_RENDERED } from 'storybook/internal/core-events';
import { KIT } from '../../kit-ui/colours.ts';
import { colourOf, hexOf } from '../../design-system/tokens.ts';
import { pageVars, readSystem } from '../../design-system/page.ts';
import type { Kind, Token } from '../../design-system/types.ts';
import { isNote, isPlacing, listenNotes } from './notes-screen.ts';
import { fiberOf, fileOfFiber } from '../../kit-ui/react.ts';
import { allowed } from '../../design-system/contract.ts';
import { CSS_OF, EDIT_CONFIG_KEY, type EditConfig, EVT_EDITABLE, EVT_ESCAPE, EVT_MODE, EVT_PICKED, EVT_TYPED, EVT_UNDO, undoKey, type Drawn, type Mode, type Picked, type PickedProp, type StyleOption, type StyleProp, type StyleRule, nextClass } from './shared.ts';
import { WHICH } from '../../kit-ui/texts.ts';
import { pageSheets } from '../../kit-ui/sheets.ts';

const HOVER = 'data-kit-edit-hover';
const PICKED = 'data-kit-edit-picked';
const EDITING = 'data-kit-edit-typing';
const EDITABLE = 'data-kit-edit-text';
const CSS_ID = 'kit-edit-css';
const FRAME = 'data-kit-edit-frame';
let on = false;
let storyId = '';
let waiting: Mode['texts'] = [];
let styles: Mode['styles'] = [];

const squash = (s: string) => s.replace(/\s+/g, ' ').trim();
const root = () => document.getElementById('storybook-root') ?? document.body;
// a text a person can type over: an element with words of its own and no elements inside, not a form field
const textOf = (t: EventTarget | null): HTMLElement | null => {
  const el = t instanceof HTMLElement ? t : null;
  if (!el || !root().contains(el) || el.closest('input, textarea, select, [contenteditable="true"]:not([' + EDITING + '])')) return null;
  return el.childElementCount === 0 && squash(el.textContent ?? '') ? el : null;
};

const style = () => {
  if (document.getElementById(CSS_ID)) return;
  const s = document.createElement('style');
  s.id = CSS_ID;
  s.textContent = `[${HOVER}] { outline: 1px solid ${KIT.outline} !important; }
[${EDITABLE}]:not([${PICKED}]):not([${EDITING}]) { text-decoration: underline dotted 1.5px currentColor !important; text-underline-offset: 4px !important; }
[${EDITING}] { outline: 2px solid ${KIT.band.accent} !important; outline-offset: 2px; cursor: text !important; }
[${PICKED}] { outline: 3px solid ${KIT.outline} !important; outline-offset: 2px; transition: none !important; }
html[${FRAME}]::after { content: ''; position: fixed; inset: 0; z-index: 2147483645; pointer-events: none; box-shadow: inset 0 0 0 3px color-mix(in srgb, ${KIT.band.accent} 85%, transparent), inset 0 0 36px 4px color-mix(in srgb, ${KIT.band.accent} 30%, transparent); }`;
  document.head.append(s);
};

// what waits to be saved on the screen again (a render puts back the code's own words and styles)
const showWaiting = () => {
  for (const { at, prop, css, swap } of styles) {
    const el = root().querySelector<HTMLElement>(at);
    if (swap) el?.classList.replace(swap[0], swap[1]);
    for (const p of CSS_OF[prop]) el?.style.setProperty(p, css, 'important');
  }
  if (!on || !waiting.length) return;
  for (const el of root().querySelectorAll<HTMLElement>('*')) {
    if (el.hasAttribute(EDITING)) continue;
    // words another change has just put on the screen are told apart by their place
    const to = (now: string | null) => {
      const words = squash(now ?? '');
      const hit = waiting.filter((x) => x.from === words);
      return (waiting.some((x) => x.to === words) ? hit.find((x) => x.at === pathOf(el)) : hit[0])?.to;
    };
    const hint = to(el.getAttribute('placeholder'));
    if (hint) el.setAttribute('placeholder', hint);
    if (!el.childElementCount) {
      const text = to(el.textContent);
      if (text) setWords(el, text);
      continue;
    }
    // words beside other elements: only those words, with the spaces around them
    for (const n of el.childNodes) {
      const text = n.nodeType === Node.TEXT_NODE ? to(n.nodeValue) : undefined;
      if (text) n.nodeValue = (n.nodeValue ?? '').replace(/\S[\s\S]*\S|\S/, () => text);
    }
  }
};

let editable = { story: '', texts: new Set<string>() };
const markEditable = () => {
  const texts = on && editable.story === storyId ? editable.texts : undefined;
  for (const el of root().querySelectorAll<HTMLElement>('*')) el.toggleAttribute(EDITABLE, Boolean(texts?.size && textOf(el) && texts.has(squash(el.textContent ?? ''))));
};

/** New words in the element's own text nodes: the framework that drew them keeps them, so it can still change them. */
const setWords = (el: HTMLElement, words: string) => {
  const [first, ...more] = [...el.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue?.trim());
  if (!first) {
    el.textContent = words;
    return;
  }
  first.nodeValue = words;
  for (const n of more) n.nodeValue = '';
};

let typing: { el: HTMLElement; from: string; nodes: (readonly [ChildNode, string | null])[] } | null = null;
const finish = (keep: boolean) => {
  if (!typing) return;
  const { el, from, nodes } = typing;
  typing = null;
  drawLayer();
  el.removeAttribute(EDITING);
  el.removeAttribute('contenteditable');
  const to = squash(el.textContent ?? '');
  // typing replaces the nodes the framework drew: they come back, as they were
  for (const [n, value] of nodes) n.nodeValue = value;
  el.replaceChildren(...nodes.map(([n]) => n));
  if (!keep || !to || to === from) return;
  setWords(el, to);
  addons.getChannel().emit(EVT_TYPED, { from, to, at: pathOf(el) });
};

// ---- one element picked for its colours and spacing ----

let storyTokens: unknown;
let picked: HTMLElement | null = null;
const OF_KIND: Record<StyleProp, Kind> = { style: 'fontSize', text: 'colour', size: 'fontSize', weight: 'fontWeight', background: 'colour', padding: 'space', gap: 'space', radius: 'radius' };
const px = (v: string) => parseFloat(v) || 0;
const themeValue = (t: Token) => t.values[''] ?? Object.values(t.values)[0];
const rootPx = () => px(getComputedStyle(document.documentElement).fontSize) || 16;
/** The ways code may write a colour: hex (long, short), as red-green-blue numbers, a few names, and the variables of the tokens with that value. */
const colourForms = (hex: string, tokens: readonly Token[]) => {
  const c = colourOf(hex);
  if (!c) return [];
  // red, green, blue as code writes them, with and without spaces
  const rgb = [c[0], c[1], c[2]];
  const out = [hex, `${'rgb'}(${rgb.join(', ')})`, `${'rgb'}(${rgb.join(',')})`];
  if (/^#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3$/i.test(hex)) out.push(`#${hex[1]}${hex[3]}${hex[5]}`);
  // the two colours code often writes by name
  if (c[0] + c[1] + c[2] === 765 && c[3] === 1) out.push('white');
  if (c[0] + c[1] + c[2] === 0 && c[3] === 1) out.push('black');
  for (const t of tokens) {
    const tc = colourOf(String(themeValue(t)));
    if (t.kind === 'colour' && tc && hexOf(tc) === hex) out.push(t.ref);
  }
  return out;
};
const WEIGHT_NAMES: Record<number, string> = { 400: 'normal', 700: 'bold' };
const lengthForms = (n: number, kind: Kind, tokens: readonly Token[]) => {
  const out = kind === 'fontWeight' ? [String(n), ...(WEIGHT_NAMES[n] ? [WEIGHT_NAMES[n]] : [])] : [`${n}px`, String(n), `${Math.round((n / rootPx()) * 1000) / 1000}rem`];
  for (const t of tokens) if (t.kind === kind && Number(themeValue(t)) === n) out.push(t.ref);
  return out;
};
// Edit's settings (preset.js): the contract, and the text styles it allows
const config = ((globalThis as Record<string, unknown>)[EDIT_CONFIG_KEY] as EditConfig | undefined) ?? { contract: null, textStyles: [] };
// only tokens that have a CSS variable and the contract allows: a plain value is never offered
const optionsOf = (kind: Kind, tokens: readonly Token[], house: boolean): StyleOption[] =>
  tokens
    .filter((t) => !house && t.kind === kind && t.ref.startsWith('var(') && allowed(t, config.contract))
    .slice(0, 300)
    .flatMap((t) => {
      const v = themeValue(t);
      const c = kind === 'colour' ? colourOf(String(v)) : null;
      if (kind === 'colour' ? !c : !Number.isFinite(Number(v))) return [];
      return [{ key: t.name, label: `${t.name} · ${c ? hexOf(c) : kind === 'fontWeight' ? v : `${v}px`}`, css: t.css ?? t.ref, write: { str: t.ref } }];
    });
// a token the contract offers names the value first: rounded-panel reads as radius-panel, not the step with its value
const tokenOf = (forms: string[], tokens: readonly Token[]) =>
  (tokens.find((t) => forms.includes(t.ref) && allowed(t, config.contract)) ?? tokens.find((t) => forms.includes(t.ref)))?.name;

/** The style sheet rules that match the element, whatever its state or the window's size. */
const rulesOf = (el: HTMLElement) => {
  const out: CSSStyleRule[] = [];
  const walk = (rules: CSSRuleList) => {
    for (const r of rules) {
      if (r instanceof CSSStyleRule) {
        try {
          if (el.matches(r.selectorText)) out.push(r);
        } catch {
          // a selector this browser can't test
        }
      } else if ('cssRules' in r) walk(r.cssRules as CSSRuleList);
    }
  };
  for (const sheet of pageSheets()) walk(sheet.cssRules);
  return out;
};
const PROBE: Partial<Record<Kind, string>> = { colour: `${'rgb'}(1, 2, 3)`, fontWeight: '123' };
/** The rule that really sets the property: a test value in it shows on the element (put back at once). */
const ruleOf = (el: HTMLElement, rules: CSSStyleRule[], prop: StyleProp, forms: string[]): StyleRule | undefined => {
  const name = CSS_OF[prop][0]!;
  const probe = PROBE[OF_KIND[prop]] ?? '77px';
  for (const r of rules) {
    const raw = r.style.getPropertyValue(name) || r.style.getPropertyValue(prop === 'background' ? 'background' : name);
    if (!raw || /^(inherit|initial|unset|revert|revert-layer)$/.test(raw)) continue;
    const was = r.style.cssText;
    r.style.setProperty(name, probe, r.style.getPropertyPriority(name));
    const wins = getComputedStyle(el).getPropertyValue(name).split(' ').join('') === probe.split(' ').join('');
    r.style.cssText = was;
    const cls = [...el.classList].find((c) => `.${CSS.escape(c)}` === r.selectorText);
    if (wins) return { selector: r.selectorText, forms: raw.includes('var(') ? [raw.trim()] : forms.filter((f) => !f.startsWith('var(')), ...(cls ? { cls, classes: [...el.classList], words: squash(el.textContent ?? ''), also: waiting.filter((w) => w.to === squash(el.textContent ?? '')).map((w) => w.from) } : {}) };
  }
  return undefined;
};

// a Tailwind class can only become one of the theme's
const fitting = (prop: StyleProp, rule: StyleRule | undefined, options: StyleOption[]) => (rule?.cls && nextClass(prop, rule.cls) ? options.filter((o) => nextClass(prop, rule.cls!, o.write.str)) : options);

const TEXT_PART = /text|heading|title|paragraph|typography|label|caption/i;
const STYLE_PROP = ['textStyle', 'variant', 'size', 'level', 'fontSize'];
const nameOf = (t: unknown): string => {
  const c = t as { displayName?: string; name?: string; render?: unknown; type?: unknown } | null;
  return !c || typeof c === 'string' ? '' : c.displayName || c.name || nameOf(c.render ?? c.type ?? null);
};
/** The text components that draw exactly this element, the outer ones first. */
const drawnBy = (el: HTMLElement): Drawn[] => {
  const out: Drawn[] = [];
  let f = fiberOf(el);
  for (let i = 0; f && i < 40; i++, f = f.return ?? null) {
    if (f.stateNode instanceof Element && f.stateNode !== el && f.stateNode.textContent !== el.textContent) break;
    const name = nameOf(f.type).split('.').pop() ?? '';
    const file = TEXT_PART.test(name) ? fileOfFiber(f) : '';
    if (!file) continue;
    const props = Object.fromEntries(STYLE_PROP.flatMap((k) => (['string', 'number'].includes(typeof f?.memoizedProps?.[k]) ? [[k, f!.memoizedProps![k] as string | number]] : [])));
    out.unshift({ name, props, file, line: f._debugSource?.lineNumber });
  }
  return out;
};

const textIdOf = (el: HTMLElement) => {
  const detail: { id?: string } = {};
  el.dispatchEvent(new CustomEvent(WHICH, { bubbles: true, composed: true, detail }));
  return detail.id;
};
/** An element's place on the screen: the same one after a new render. */
const pathOf = (el: Element): string => {
  const up = el.parentElement;
  const own = `${CSS.escape(el.localName)}:nth-child(${up ? [...up.children].indexOf(el) + 1 : 1})`;
  return !up || up === root() ? `:scope > ${own}` : `${pathOf(up)} > ${own}`;
};
const readPicked = (el: HTMLElement): Picked => {
  const rules = rulesOf(el);
  const sys = readSystem(storyTokens);
  const house = sys.source === 'house';
  // a tokens file has no CSS variables to write in the code: the page's own are used
  const inCss = sys.tokens.some((t) => t.ref.startsWith('var(')) ? sys.tokens : pageVars();
  const tokens = house ? [...(sys.used ?? [])].sort((a, b) => b.uses - a.uses) : inCss.length ? inCss : sys.tokens;
  const s = getComputedStyle(el);
  const props: PickedProp[] = [];
  const colourProp = (prop: StyleProp, value: string) => {
    const c = colourOf(value);
    if (!c || c[3] === 0) return; // the element has none
    const hex = hexOf(c);
    const forms = colourForms(hex, tokens);
    const rule = ruleOf(el, rules, prop, forms);
    props.push({ prop, value: hex, token: house ? undefined : tokenOf(forms, tokens), forms, rule, options: fitting(prop, rule, optionsOf('colour', tokens, house)) });
  };
  const lengthProp = (prop: StyleProp, sides: string[]) => {
    const vals = sides.map((p) => px(s.getPropertyValue(p)));
    const n = vals[0] ?? 0;
    // the element has none, or its sides differ
    if (!n || new Set(vals).size > 1) return;
    const forms = lengthForms(n, OF_KIND[prop], tokens);
    const rule = ruleOf(el, rules, prop, forms);
    props.push({ prop, value: prop === 'weight' ? String(n) : `${n}px`, token: house ? undefined : tokenOf(forms, tokens), forms, rule, options: fitting(prop, rule, optionsOf(OF_KIND[prop], tokens, house)) });
  };
  const ownText = Array.from(el.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
  if (ownText) {
    // a text style class (a composite) is swapped for another as one; else a text component's style prop
    const composite = [...el.classList].find((c) => config.textStyles.includes(c));
    const drawn = composite ? [] : drawnBy(el);
    if (composite) {
      const words = squash(el.textContent ?? '');
      const rule = { selector: `.${CSS.escape(composite)}`, forms: [composite], cls: composite, classes: [...el.classList], words, also: waiting.filter((w) => w.to === words).map((w) => w.from) };
      props.push({ prop: 'style', value: composite, token: composite, forms: [composite], rule, options: config.textStyles.map((n) => ({ key: n, label: n, css: '', write: { str: n, utility: true } })) });
    } else if (drawn.length) props.push({ prop: 'style', value: '', forms: [squash(el.textContent ?? '')], drawn, options: [] });
    colourProp('text', s.color);
    // with composites, size and weight are only ever changed as part of a text style
    if (!config.contract?.composites) {
      lengthProp('size', ['font-size']);
      lengthProp('weight', ['font-weight']);
    }
  }
  colourProp('background', s.backgroundColor);
  lengthProp('padding', ['padding-top', 'padding-right', 'padding-bottom', 'padding-left']);
  if (/flex|grid/.test(s.display)) lengthProp('gap', ['row-gap', 'column-gap']);
  lengthProp('radius', ['border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius']);
  return { story: storyId, at: pathOf(el), textId: textIdOf(el), props, source: sys.source };
};
const pick = (el: HTMLElement | null) => {
  picked?.removeAttribute(PICKED);
  picked = el;
  el?.setAttribute(PICKED, '');
  try {
    addons.getChannel().emit(EVT_PICKED, el ? readPicked(el) : null);
  } catch {
    // no channel yet
  }
};

// ---- a clear layer over the screen while editing: the app never feels the pointer, so nothing hovers, presses or opens ----
let layer: HTMLElement | null = null;
/** On while editing, away while a text is being typed. */
const drawLayer = () => {
  if (!on || typing) {
    layer?.remove();
    layer = null;
    return;
  }
  if (!layer) {
    layer = document.createElement('div');
    layer.setAttribute('data-design-kit-ui', 'edit');
    layer.style.cssText = 'position:fixed;inset:0;z-index:2147483646';
    // the layer is in the way of scrolling: passed on to what is under the pointer
    layer.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.metaKey) return;
      for (let el = under(e); el && el !== document.documentElement; el = el.parentElement) {
        const { overflowY, overflowX } = getComputedStyle(el);
        if ((/auto|scroll/.test(overflowY) && el.scrollHeight > el.clientHeight) || (/auto|scroll/.test(overflowX) && el.scrollWidth > el.clientWidth)) {
          const before = [el.scrollTop, el.scrollLeft];
          el.scrollBy(e.deltaX, e.deltaY);
          if (el.scrollTop !== before[0] || el.scrollLeft !== before[1]) return e.preventDefault();
        }
      }
    }, { passive: false });
    document.body.append(layer);
  }
};
/** The app's element under the pointer. */
const under = (e: MouseEvent): HTMLElement | null =>
  (document.elementsFromPoint(e.clientX, e.clientY).find((el) => el instanceof HTMLElement && el !== root() && root().contains(el)) as HTMLElement | undefined) ?? null;
const clearHover = () => document.querySelectorAll(`[${HOVER}]`).forEach((n) => n.removeAttribute(HOVER));
addEventListener(
  'mousemove',
  (e) => {
    if (!on || typing) return;
    const el = isPlacing() || isNote(e) ? null : under(e);
    if (el?.hasAttribute(HOVER)) return;
    clearHover();
    el?.setAttribute(HOVER, '');
  },
  true
);
document.documentElement.addEventListener('mouseleave', clearHover);
// clicks don't navigate or press anything while editing (the text being typed in still takes its own clicks)
for (const kind of ['click', 'mousedown', 'pointerdown', 'submit'] as const)
  addEventListener(
    kind,
    (e) => {
      if (!on || isNote(e)) return;
      // the text being typed in takes the click (it moves the cursor); the app's button or link around it doesn't
      if (typing && typing.el.contains(e.target as Node)) {
        if (kind === 'click' || kind === 'submit') e.preventDefault();
        return e.stopImmediatePropagation();
      }
      if (typing && kind === 'mousedown') finish(true);
      if (kind === 'click' || kind === 'submit') e.preventDefault();
      // a click picks the element for its colours and spacing
      if (kind === 'click' && !typing) pick(under(e as MouseEvent));
      e.stopImmediatePropagation();
    },
    true
  );
addEventListener(
  'dblclick',
  (e) => {
    if (!on || isNote(e)) return;
    const el = textOf(under(e));
    if (!el) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    finish(true);
    clearHover();
    typing = { el, from: squash(el.textContent ?? ''), nodes: [...el.childNodes].map((n) => [n, n.nodeValue] as const) };
    drawLayer();
    el.setAttribute(EDITING, '');
    el.setAttribute('contenteditable', 'plaintext-only');
    el.focus();
    getSelection()?.selectAllChildren(el);
  },
  true
);
addEventListener(
  'keydown',
  (e) => {
    // Enter that picks a Chinese or Japanese word does not end the typing
    if (isNote(e) || e.isComposing) return;
    if (!typing) {
      const what = on ? undoKey(e) : null;
      if (what) {
        e.preventDefault();
        addons.getChannel().emit(EVT_UNDO, { redo: what === 'redo' });
      } else if (on && e.key === 'Escape') addons.getChannel().emit(EVT_ESCAPE);
      return;
    }
    // the app doesn't hear the typing
    e.stopImmediatePropagation();
    if (e.key === ' ' && typing.el.closest('button, summary')) {
      // a button takes the space key as a press: the space is put in here
      e.preventDefault();
      document.execCommand('insertText', false, ' ');
    } else if (e.key === 'Enter') {
      e.preventDefault();
      finish(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      finish(false);
    }
  },
  true
);
addEventListener(
  'keyup',
  (e) => {
    if (!typing) return;
    if (e.key === ' ') e.preventDefault();
    e.stopImmediatePropagation();
  },
  true
);
addEventListener('focusout', (e) => typing && e.target === typing.el && finish(true), true);

// the channel may not be there yet when this file loads: listened to from the first render
let listening = false;
const listen = () => {
  if (listening) return;
  try {
    const channel = addons.getChannel();
    channel.on(EVT_MODE, (m: Mode) => {
      on = Boolean(m?.on);
      waiting = on ? m.texts : [];
      styles = on ? m.styles : [];
      // a border and a soft glow round the screen while editing
      document.documentElement.toggleAttribute(FRAME, on);
      if (on) style();
      else {
        finish(false);
        clearHover();
        if (picked) pick(null);
      }
      showWaiting();
      markEditable();
      drawLayer();
    });
    channel.on(STORY_RENDERED, () => {
      requestAnimationFrame(() => (showWaiting(), markEditable()));
      // a new render draws new elements: the picked one is gone
      if (picked && !picked.isConnected) pick(null);
    });
    listenNotes(channel);
    channel.on(EVT_EDITABLE, (m: { story: string; texts: string[] }) => {
      editable = { story: m.story, texts: new Set(m.texts) };
      markEditable();
    });
    listening = true;
  } catch {
    // not yet
  }
};
listen();
export const decorators = [
  (story: () => unknown, ctx: { id: string; parameters?: { designKit?: { tokens?: unknown } } }) => {
    listen();
    storyId = ctx.id;
    storyTokens = ctx.parameters?.designKit?.tokens;
    return story();
  }
];
