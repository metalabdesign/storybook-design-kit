/** @jsxRuntime classic */
// Edit mode, manager side: an "Edit mode" card in the Edit tab (its switch is the only on/off) and, while on, the edit
// band over the top of the canvas. Changes wait in one list; Save writes them into the project's files (server.ts), Discard drops them.
// Texts: double-click one on the screen and type (preview.ts); a text that is one of the story's Controls changes that
// Control, any other is checked with the server first, so only a text that can be saved waits (else the band says where
// it comes from). Only in `storybook dev`: a built Storybook has nothing to write to. Not on maps: Edit journeys layout edits those.
import React, { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react';
import { addons, types, useStorybookApi, type API } from 'storybook/manager-api';
import { FORCE_REMOUNT, STORY_RENDERED } from 'storybook/internal/core-events';
import { BAND_PX, BandList, EditBand } from '../../kit-ui/band';
import { Tip } from '../../kit-ui/tip';
import { KitIcon } from '../../kit-ui/icons';
import { QuietButton, Row, Section, SelectBox, SwitchRow, Warning } from '../../kit-ui/panel';
import { setTopRoom } from '../../kit-ui/room';
import { SPACE } from '../../kit-ui/sizes';
import { addToTab, useOnMap } from '../../kit-ui/tabs';
import { Selected } from './texts';
import { registerNotes } from './notes-card';
import { EVT_PICKED, EVT_STYLE_ANSWER, EVT_STYLE_CHECK, STYLE_WORDS, swapClass, type Picked, type PickedProp, type StyleAnswer, type StyleOption } from './shared';
import { EVT_ESCAPE, EVT_MODE, EVT_UNDO, undoKey, EVT_SAVE, EVT_SAVED, EVT_TEXT_ANSWER, EVT_TEXT_CHECK, EVT_TYPED, type Change, type Mode, type SaveAnswer, type TextAnswer } from './shared';
import { IconButton } from '../../kit-ui/icon-button';
import { readStored, writeStored } from '../../kit-ui/stored';

const ADDON_ID = `${__KIT_NAME__}/edit`;
const ON_KEY = `${__KIT_NAME__}:edit-mode`;
const DEV = (globalThis as { CONFIG_TYPE?: string }).CONFIG_TYPE !== 'PRODUCTION';
const EDITING_CLASS = 'dk-edit-mode';

// ---- one store for the card and the band ----------------------------------------------------------------------------
type Waiting = Change & { what: string; file: string; before?: Record<string, unknown>; /** a style's value and element, to show it */ look?: { css: string; at: string; swap?: [string, string] }; /** where a text is on the screen */ at?: string };
type Ask = { prop: PickedProp; option: StyleOption; answer: StyleAnswer };
type State = {
  on: boolean;
  waiting: Waiting[];
  undone: Waiting[];
  note: string;
  busy: boolean;
  /** leaving with unsaved changes: the bar asks first */
  leaving: boolean;
  /** the list of changes is open */
  listing: boolean;
  /** the element picked on the screen, the safety answer for each of its properties, and a change waiting for a yes */
  picked: Picked;
  answers: Record<string, StyleAnswer>;
  ask: Ask | null;
};
let state: State = { on: DEV && readStored(ON_KEY) === 'on', waiting: [], undone: [], note: '', busy: false, leaving: false, listing: false, picked: null, answers: {}, ask: null };
const listeners = new Set<() => void>();
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  if ('on' in patch) writeStored(ON_KEY, state.on ? 'on' : 'off');
  document.documentElement.classList.toggle(EDITING_CLASS, state.on);
  listeners.forEach((f) => f());
};
const useEdit = () => useSyncExternalStore((f) => (listeners.add(f), () => void listeners.delete(f)), () => state);

// A newer value of the same Control or style, replaces the older one. Texts: each its own (a
// second change to the same text joins the first, in typed()).
const keys = (c: Change) => (c.kind === 'args' ? [...Object.keys(c.set), ...c.remove].sort().join(',') : c.kind === 'style' ? `${c.prop}|${c.rule?.selector ?? ''}|${c.forms.join(',')}` : '');
const wait = (c: Change & { at?: string }, what: string, file: string, before?: Record<string, unknown>, look?: Waiting['look']) => {
  const same = (w: Change) => w.story === c.story && w.kind === c.kind && (c.kind === 'status' || ((c.kind === 'args' || c.kind === 'style') && keys(w) === keys(c)));
  // a new change ends what Redo could bring back
  set({ waiting: [...state.waiting.filter((w) => !same(w)), { ...c, what, file, before, ...(look ? { look } : {}) }], undone: [], note: '', leaving: false });
};

const short = (s: string, n = 24) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
type Story = { id: string; type: string; title: string; name: string; importPath?: string; tags?: string[]; args?: Record<string, unknown> };
const fileOf = (s: Story) => s.importPath?.replace(/^\.\//, '') ?? '';

/** The screen is told whether Edit mode is on and what waits for this story (it shows it again after a render). */
const tellScreen = (api: API) => {
  const id = api.getCurrentStoryData()?.id;
  const here = state.waiting.filter((w) => w.story === id);
  const texts = here.flatMap((w) => (w.kind === 'text' ? [{ from: w.from, to: w.to, at: w.at ?? '' }] : []));
  const styles = here.flatMap((w) => (w.kind === 'style' && w.look ? [{ ...w.look, prop: w.prop }] : []));
  api.emit(EVT_MODE, { on: state.on, texts, styles } satisfies Mode);
};
/** The screen as the code draws it again, with what waits put back (after Discard, a removed change or a refused text). */
const redraw = (api: API) => {
  const id = api.getCurrentStoryData()?.id;
  if (id) api.emit(FORCE_REMOUNT, { storyId: id, redraw: true });
};

/** A Control typed on the screen gets its old value again. */
const putBack = (api: API, w: Waiting) => {
  if (w.kind === 'args' && w.before) api.updateStoryArgs(api.getData(w.story) as never, w.before);
};
/** Redraws after changes are put back. A Control's own render has to end first, or the redraw keeps its old value. */
const redrawFor = (api: API, gone: Waiting[]) => {
  if (!gone.some((w) => w.kind === 'text' || w.kind === 'style')) return;
  const id = api.getCurrentStoryData()?.id;
  if (gone.some((w) => w.kind === 'args' && w.story === id)) api.once(STORY_RENDERED, () => redraw(api));
  else redraw(api);
};
const discard = (api: API, patch: Partial<State> = {}) => {
  const gone = state.waiting;
  for (const w of [...gone].reverse()) putBack(api, w);
  set({ waiting: [], undone: [], note: '', leaving: false, ...patch });
  redrawFor(api, gone);
};
/** Edit mode off; with unsaved changes the bar asks first. */
const leave = () => set(state.waiting.length ? { leaving: true } : { on: false, note: '' });

const pending = new Map<number, { story: Story; from: string; to: string; at: string; earlier?: Waiting }>();
let checking = 0;
/** The changes being saved right now. */
let saving: Waiting[] = [];
/** A text typed on the screen: a Control's value changes that Control; any other is checked with the server first. */
const typed = (api: API, from: string, to: string, at: string) => {
  const story = api.getCurrentStoryData() as Story | undefined;
  if (!story || story.type !== 'story') return;
  const args = Object.entries(story.args ?? {}).flatMap(([k, v]) => (v === from ? [k] : []));
  const arg = args[0];
  if (args.length > 1) {
    // which Control draws this text can't be told
    set({ note: `Not changed: Typed in ${args.length} places` });
    return redraw(api);
  }
  if (arg) {
    api.updateStoryArgs(story as never, { [arg]: to });
    const earlierArg = state.waiting.find((w) => w.kind === 'args' && w.story === story.id && keys(w) === arg);
    wait({ kind: 'args', story: story.id, set: { [arg]: to }, remove: [] }, `${short(String(earlierArg?.before?.[arg] ?? from))} → ${short(to)}`, fileOf(story), earlierArg?.before ?? { [arg]: from });
    return;
  }
  // a second change to the same text joins the first (back to the start: no change left)
  const earlier = state.waiting.find((w) => w.kind === 'text' && w.story === story.id && w.at === at && w.to === from && !saving.includes(w)) as (Waiting & { kind: 'text' }) | undefined;
  const start = earlier?.from ?? from;
  if (start === to) return set({ waiting: state.waiting.filter((w) => w !== earlier) });
  checking += 1;
  pending.set(checking, { story, from: start, to, at, earlier });
  set({ note: 'Checking where this text is typed…' });
  api.emit(EVT_TEXT_CHECK, { id: checking, story: story.id, from: start, to });
};
const answered = (api: API, a: TextAnswer) => {
  const q = pending.get(a.id);
  pending.delete(a.id);
  if (!q) return;
  if (a.ok) {
    state = { ...state, waiting: state.waiting.filter((w) => w !== q.earlier) };
    wait({ kind: 'text', story: q.story.id, from: q.from, to: q.to, at: q.at }, `${short(q.from)} → ${short(q.to)}`, a.file);
  } else {
    set({ note: `Not changed: ${a.error}` });
    redraw(api);
  }
  tellScreen(api);
};

// ---- the card ---------------------------------------------------------------------------------------------------------
const Card = () => {
  const edit = useEdit();
  return (
    <Section title="Edit mode" icon="squarePen">
      <SwitchRow label="Turn on" on={edit.on} set={(on) => (on ? set({ on }) : leave())} />
    </Section>
  );
};

// ---- colours and spacing of the picked element: tokens only, each with its safety level ----------------------------
let styleAsked = 0;
const picked = (api: API, p: Picked) => {
  // undoing a change draws the screen again, which picks nothing: the list stays open
  set({ picked: p, answers: {}, ask: null, ...(p ? { listing: false } : {}) });
  for (const prop of p?.props ?? []) {
    styleAsked += 1;
    api.emit(EVT_STYLE_CHECK, { id: styleAsked, story: p?.story, prop: prop.prop, forms: prop.forms, rule: prop.rule, drawn: prop.drawn });
  }
};
/** A text style's answer brings its name and the project's other ones. */
const withStyles = (prop: PickedProp, a?: StyleAnswer): PickedProp =>
  a?.styles ? { ...prop, value: a.now ?? '', token: a.now, options: a.styles.map((name) => ({ key: name, label: name, css: '', write: { str: name } })) } : prop;
const styleAnswered = (a: StyleAnswer) => set({ answers: { ...state.answers, [a.prop]: a } });
/** A token picked for a property: shown on the screen at once, and waiting to be saved. */
const useToken = (api: API, prop: PickedProp, option: StyleOption, answer: StyleAnswer, confirmed = false) => {
  const story = api.getCurrentStoryData() as Story | undefined;
  if (!story) return;
  wait(
    { kind: 'style', story: story.id, prop: prop.prop, forms: prop.forms, rule: prop.rule, drawn: prop.drawn, write: option.write, ...(confirmed ? { confirmed } : {}) },
    `${STYLE_WORDS[prop.prop]}: ${option.key}`,
    answer.file ?? fileOf(story),
    undefined,
    !state.picked ? undefined : option.write.utility && prop.rule?.cls ? { css: '', at: state.picked.at, swap: [prop.rule.cls, swapClass(prop.rule.cls, option.write.str)] } : option.css ? { css: option.css, at: state.picked.at } : undefined
  );
  set({ ask: null });
};
/** What a shared change reaches, in words. */
const reachOf = (a: StyleAnswer) => (a.selector ? `every ${a.selector}` : `${a.reach} other ${a.reach === 1 ? 'file' : 'files'}`);
const Styles = () => {
  const api = useStorybookApi();
  const edit = useEdit();
  const p = edit.picked;
  if (!edit.on || !p) return null;
  return (
    <div role="group" aria-label="Styles">
      {p.props.map((found) => {
        const a = edit.answers[found.prop];
        const prop = withStyles(found, a);
        // a text style sets the size and weight together; a text without one shows those two
        // a text style class (a composite) counts as a text style too
        const styled = Boolean(edit.answers.style?.styles) || Boolean(p.props.find((x) => x.prop === 'style')?.rule?.cls);
        if (prop.prop === 'style' ? !styled : styled && (prop.prop === 'size' || prop.prop === 'weight')) return null;
        // only what can be changed
        if (!a || a.level === 'locked' || !prop.options.length) return null;
        const now = prop.token ?? prop.value;
        return (
          <React.Fragment key={prop.prop}>
            <Row label={STYLE_WORDS[prop.prop]}>
              <SelectBox
                label={STYLE_WORDS[prop.prop]}
                current=""
                items={[['', now], ...prop.options.filter((o) => o.key !== prop.token).map((o) => [o.key, o.label] as const)]}
                pick={(key) => {
                  const option = prop.options.find((o) => o.key === key);
                  if (!option) return;
                  if (a.level === 'warn') set({ ask: { prop, option, answer: a } });
                  else useToken(api, prop, option, a);
                }}
              />
            </Row>
            {edit.ask?.prop.prop === prop.prop ? (
              <Warning
                title={`This changes ${reachOf(edit.ask.answer)}`}
                text={`${STYLE_WORDS[edit.ask.prop.prop]} → ${edit.ask.option.label} is written in ${edit.ask.answer.file}, which other screens use. They change as well.`}
              >
                <QuietButton onClick={() => edit.ask && useToken(api, edit.ask.prop, edit.ask.option, edit.ask.answer, true)}>Change everywhere</QuietButton>
                <QuietButton onClick={() => set({ ask: null })}>Cancel</QuietButton>
              </Warning>
            ) : null}
          </React.Fragment>
        );
      })}
    </div>
  );
};

const SelectedCard = ({ active }: { active: boolean }) => {
  const api = useStorybookApi();
  const edit = useEdit();
  if (!edit.on) return null;
  const story = api.getCurrentStoryData() as Story | undefined;
  const controls = Object.values(story?.args ?? {});
  const answers = Object.values(edit.answers);
  return (
    <Selected
      active={active}
      picked={edit.picked}
      styles={<Styles />}
      bare={answers.length === edit.picked?.props.filter((p) => p.forms.length).length && answers.every((a) => a.level === 'locked')}
      typed={(from, to) => typed(api, from, to, edit.picked?.at ?? '')}
      // what the code says: a text waiting to be saved has its old words there ('' for one Control's text: always editable)
      inCode={(text) => (controls.filter((c) => c === text).length === 1 ? '' : ((edit.waiting.find((w) => w.kind === 'text' && w.story === story?.id && w.to === text) as { from: string } | undefined)?.from ?? text))}
    />
  );
};

/** Undo: the last waiting change goes back (a Control typed on the screen gets its old value again). Redo brings it back. */
const undo = (api: API) => {
  const last = state.waiting[state.waiting.length - 1];
  if (!last || state.busy) return;
  set({ waiting: state.waiting.slice(0, -1), undone: [...state.undone, last], note: '', leaving: false });
  putBack(api, last);
  redrawFor(api, [last]);
};
const redo = (api: API) => {
  const next = state.undone[state.undone.length - 1];
  if (!next || state.busy) return;
  set({ waiting: [...state.waiting, next], undone: state.undone.slice(0, -1), note: '' });
  if (next.kind === 'args') api.updateStoryArgs(api.getData(next.story) as never, next.set);
};
/** Escape: answers the bar's question with no, else leaves Edit mode. */
const escape = () => {
  if (state.leaving || state.listing) set({ leaving: false, listing: false });
  else leave();
};
const onKey = (api: API, e: KeyboardEvent) => {
  const t = e.target as HTMLElement | null;
  if (!state.on || api.getCurrentStoryData()?.tags?.includes('kind:map') || (t && (t.closest('input, textarea, select') || t.isContentEditable))) return;
  // Escape in a menu or a dialog closes that
  if (e.key === 'Escape' && !t?.closest('[role="dialog"], [role="menu"], [role="listbox"]')) return escape();
  const what = undoKey(e);
  if (!what) return;
  e.preventDefault();
  if (what === 'undo') undo(api);
  else redo(api);
};

// ---- the changes waiting, each one can go on its own --------------------------------------------------------------------
/** The changes waiting to be saved, one line each, under the bar. */
const ChangeList = () => {
  const api = useStorybookApi();
  const edit = useEdit();
  return (
    <BandList>
      {edit.waiting.map((w, i) => (
        <li key={`${i}-${w.what}`}>
          <Tip text={w.file}>
            <span tabIndex={0}>{w.what}</span>
          </Tip>
          <IconButton
            icon="undo"
            tip="Undo"
            name={`Undo ${w.what}`}
            disabled={edit.busy}
            onClick={() => {
              putBack(api, w);
              set({ waiting: edit.waiting.filter((x) => x !== w) });
              redrawFor(api, [w]);
            }}
          />
        </li>
      ))}
    </BandList>
  );
};

// ---- the band ---------------------------------------------------------------------------------------------------------
let asked = 0;
const save = (api: API) => {
  if (!state.waiting.length || state.busy) return;
  asked += 1;
  saving = state.waiting;
  set({ busy: true, note: '' });
  api.emit(EVT_SAVE, { id: asked, changes: saving.map(({ what: _w, file: _f, ...c }) => c) });
};
const saved = (a: SaveAnswer) => {
  if (a.id !== asked) return;
  // what was changed while it saved still waits
  const left = state.waiting.filter((w) => !saving.includes(w));
  saving = [];
  if (a.ok) set({ busy: false, waiting: left, undone: [], note: left.length ? '' : `Saved in ${a.files.length} ${a.files.length === 1 ? 'file' : 'files'}` });
  else set({ busy: false, note: `Not saved: ${a.error}` });
};

const Band = () => {
  const api = useStorybookApi();
  const edit = useEdit();
  const onMap = useOnMap();
  const [box, setBox] = useState<{ left: number; top: number; width: number } | null>(null);
  // the band sits over the top of the canvas; the canvas moves when the panel or the sidebar does
  useLayoutEffect(() => {
    if (!edit.on) return;
    const wrap = document.getElementById('storybook-preview-wrapper');
    if (!wrap) return;
    const place = () => {
      const r = wrap.getBoundingClientRect();
      setBox({ left: r.left, top: r.top, width: r.width });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [edit.on]);
  useEffect(() => {
    const id = 'design-kit-edit-css';
    if (document.getElementById(id)) return;
    const tag = document.createElement('style');
    tag.id = id;
    // the page starts below the band (Screen size places a sized screen below it itself)
    tag.textContent = `html.${EDITING_CLASS} #storybook-preview-iframe { margin-top: ${BAND_PX}px; height: calc(100% - ${BAND_PX}px) !important; }`;
    document.head.append(tag);
    document.documentElement.classList.toggle(EDITING_CLASS, state.on);
  }, []);
  const shown = edit.on && !onMap;
  useEffect(() => setTopRoom(shown ? BAND_PX : 0), [shown]);
  useEffect(() => () => setTopRoom(0), []);
  if (!shown || !box) return null;
  const n = edit.waiting.length;
  // changes wait while other screens are opened: the bar says where they are
  const screens = [...new Set(edit.waiting.map((w) => w.story))];
  const only = screens.length === 1 && screens[0] !== api.getCurrentStoryData()?.id ? (api.getData(screens[0]!) as Story | undefined)?.title.split('/').pop() : '';
  const changes = `${n} unsaved ${n === 1 ? 'change' : 'changes'}${screens.length > 1 ? ` on ${screens.length} screens` : only ? ` on ${only}` : ''}`;
  const asking = edit.leaving && n > 0;
  return (
    <>
      <EditBand
        label="Edit mode"
        style={{ position: 'fixed', left: box.left + box.width / 2, top: box.top + SPACE.medium, maxWidth: box.width - SPACE.large }}
        where={asking ? `Discard ${changes}?` : edit.note || (n ? null : <span className="quiet">Double-click a text to change it</span>)}
      >
        {asking ? (
          <>
            <button type="button" disabled={edit.busy} onClick={() => discard(api, { on: false })}>
              Discard
            </button>
            <button type="button" className="go" onClick={() => set({ leaving: false })}>
              Keep editing
            </button>
          </>
        ) : null}
        {n && !asking ? (
          <button type="button" aria-expanded={edit.listing} onClick={() => set({ listing: !edit.listing })}>
            {changes} <KitIcon name="chevDown" />
          </button>
        ) : null}
        {!asking && (n || edit.undone.length) ? (
          <>
            <IconButton icon="undo" tip="Undo" keys="Meta+Z Control+Z" disabled={!n || edit.busy} onClick={() => undo(api)} />
            <IconButton icon="redo" tip="Redo" keys="Meta+Shift+Z Meta+Y Control+Y" disabled={!edit.undone.length || edit.busy} onClick={() => redo(api)} />
          </>
        ) : null}
        {asking ? null : n ? (
          <>
            <button type="button" disabled={edit.busy} onClick={() => discard(api)}>
              Discard
            </button>
            <button type="button" className="go" disabled={edit.busy} onClick={() => save(api)}>
              Save
            </button>
          </>
        ) : (
          <button type="button" onClick={leave}>
            Done
          </button>
        )}
      </EditBand>
      {n && edit.listing ? <ChangeList /> : null}
    </>
  );
};

if (DEV)
  addons.register(ADDON_ID, (api) => {
    addToTab('edit', { id: 'edit-mode', order: 5, on: 'screen', render: () => <Card /> });
    registerNotes(api);
    addToTab('edit', { id: 'edit-selected', order: 8, on: 'screen', render: (active) => <SelectedCard active={active} /> });
    api.on(EVT_PICKED, (p: Picked) => picked(api, p));
    api.on(EVT_STYLE_ANSWER, (a: StyleAnswer) => styleAnswered(a));
    // the screen follows Edit mode and the waiting texts; typed texts come back from it
    listeners.add(() => tellScreen(api));
    api.on(STORY_RENDERED, () => tellScreen(api));
    api.on(EVT_TYPED, ({ from, to, at }: { from: string; to: string; at: string }) => typed(api, from, to, at));
    api.on(EVT_SAVED, saved);
    api.on(EVT_TEXT_ANSWER, (a: TextAnswer) => answered(api, a));
    // Undo and Redo keys, from the manager or from the screen
    window.addEventListener('keydown', (e) => onKey(api, e), true);
    api.on(EVT_ESCAPE, escape);
    // closing or reloading the page loses the changes: the browser asks first
    window.addEventListener('beforeunload', (e) => state.waiting.length && e.preventDefault());
    api.on(EVT_UNDO, ({ redo: again }: { redo: boolean }) => (again ? redo(api) : undo(api)));
    // the band lives with the toolbar, so it shows whichever panel tab is open (or none)
    addons.add(`${ADDON_ID}/band`, { type: types.TOOL, title: 'Edit mode band', match: ({ viewMode }: { viewMode?: string }) => viewMode === 'story', render: () => <Band /> });
  });
