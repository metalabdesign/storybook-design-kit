/** @jsxRuntime classic */
// Accessibility, manager side: three cards in the Design kit tab: Simulate and Highlight on the screen, drawn from the list in
// items.ts, and Accessibility issues (the scan's list); Smallest screen draws 320 x 568 on the kit's Screen size canvas (else Storybook's own small phone viewport).
import React from 'react';
import { addons, useGlobals, useStorybookApi } from 'storybook/manager-api';
import { STORY_RENDERED } from 'storybook/internal/core-events';
import { KIT } from '../../kit-ui/colours';
import { answerStore, IssueList, isScreenNow, useIssues } from '../../kit-ui/issues-card';
import { Block, Muted, Row, Section, SelectBox, Slider, SwitchRow } from '../../kit-ui/panel';
import { addToTab, setTabCount } from '../../kit-ui/tabs';
import { ITEMS, type Card, type Item } from './items';
import { advice, infoOf, isNote, type ProblemsPayload } from './problems/list';
import { CONFIG_KEY, EVT_PROBLEMS, EVT_PROBLEMS_CLOSE, EVT_PROBLEMS_OPEN, EVT_PROBLEMS_SHOW, G_REFLOW, G_TEXT_SIZE, isVision, itemOn, REFLOW_VIEWPORT, TEXT_MAX, TEXT_MIN, textPercent, type A11yConfig } from './shared';
import { W } from './words';
import { CORNER } from '../../kit-ui/sizes';

const ADDON_ID = `${__KIT_NAME__}/accessibility`;
const config = (window as unknown as Record<string, A11yConfig | undefined>)[CONFIG_KEY];
advice.kitChecks = config?.advisory === true;
const shown = ITEMS.filter((i) => itemOn(config, i.global));
const MAP_TAG = 'kind:map';
// Smallest screen draws on the kit's Screen size canvas, through its public settings (globals, the names in its address), never its code.
const SIZE = { size: 'screenSize', w: 'screenWidth', h: 'screenHeight', three: 'screenThree' } as const;
const REFLOW = { w: 320, h: 568 };
let before: Record<string, unknown> = { [SIZE.size]: 'off' };

/** What the current page is: a story (screen or component), a journey map, or something else (docs). */
const usePageKind = (): 'story' | 'map' | 'other' => {
  const api = useStorybookApi();
  const s = api.getCurrentStoryData() as { type?: string; tags?: string[] } | undefined;
  if (!s || s.type !== 'story') return 'other';
  return s.tags?.includes(MAP_TAG) ? 'map' : 'story';
};

const ItemRow = ({ item, kind }: { item: Item; kind: 'story' | 'map' | 'other' }) => {
  const off = kind === 'other';
  const [globals, updateGlobals] = useGlobals();
  const value = globals[item.global];
  if (item.control === 'pick') {
    const pick = (v: string) => updateGlobals({ [item.global]: v === 'none' ? undefined : v });
    const current = isVision(value) ? value : 'none';
    return (
      <Row label={item.label}>
        <SelectBox label={item.label} items={W.visionItems} current={current} pick={pick} disabled={off} />
      </Row>
    );
  }
  if (item.control === 'slider')
    return (
      <Row label={item.label} stack>
        <Slider label={item.label} value={textPercent(value)} min={TEXT_MIN} max={TEXT_MAX} step={10} unit="%" resetTo={100} disabled={off} set={(v) => updateGlobals({ [G_TEXT_SIZE]: String(v / 100) })} />
      </Row>
    );
  if (item.global === G_REFLOW) {
    const sizes = SIZE.size in globals;
    const on = !off && value === 'on' && (sizes ? globals[SIZE.size] === 'custom' && Number(globals[SIZE.w]) === REFLOW.w && Number(globals[SIZE.h]) === REFLOW.h : (globals.viewport as { value?: string } | undefined)?.value === REFLOW_VIEWPORT);
    const three = globals[SIZE.three] === 'on';
    const set = (next: boolean) => {
      if (!sizes) return updateGlobals({ [G_REFLOW]: next ? 'on' : 'off', viewport: { value: next ? REFLOW_VIEWPORT : undefined, isRotated: false } });
      // Back to the size the person had before, when switched off.
      if (next) before = { [SIZE.size]: globals[SIZE.size], [SIZE.w]: globals[SIZE.w], [SIZE.h]: globals[SIZE.h] };
      updateGlobals(next ? { [G_REFLOW]: 'on', [SIZE.size]: 'custom', [SIZE.w]: REFLOW.w, [SIZE.h]: REFLOW.h } : { [G_REFLOW]: 'off', ...before });
    };
    return <SwitchRow label={item.label} note={three && !off ? W.reflowOffThree : undefined} on={on && !three} disabled={off || three} set={set} />;
  }
  const single = item.screenOnly && kind === 'map';
  return (
    <SwitchRow
      label={item.label}
      note={single ? W.singleScreen : undefined}
      on={!off && !single && value === 'on'}
      disabled={off || single}
      set={(on) => updateGlobals({ [item.global]: on ? 'on' : 'off' })}
    />
  );
};

const CARDS: Record<Card, { title: string; icon: 'eye' | 'scan'; order: number }> = {
  simulate: { title: W.simulate, icon: 'eye', order: 30 },
  highlight: { title: W.highlight, icon: 'scan', order: 40 }
};

const CardBody = ({ card }: { card: Card }) => {
  const kind = usePageKind();
  const { title, icon } = CARDS[card];
  return (
    <Section title={title} icon={icon}>
      {shown.filter((i) => i.card === card).map((i) => (
        <ItemRow key={i.global} item={i} kind={kind} />
      ))}
      {kind === 'other' ? (
        <Block>
          <Muted>{W.worksOn}</Muted>
        </Block>
      ) : null}
    </Section>
  );
};

// ---- Accessibility issues ----

const FIRST_ROWS = 3;

// The screen is checked after every render while the product is on, so the tab shows its number before it is opened.
const answer = answerStore<ProblemsPayload>();

const ProblemsCard = ({ active: shown }: { active: boolean }) => {
  const kind = usePageKind();
  const scannable = kind === 'story';
  const storyId = useStorybookApi().getCurrentStoryData()?.id;
  const payload = answer.use();
  const card = useIssues({ shown, isScreen: scannable, storyId, answer: payload, open: EVT_PROBLEMS_OPEN, show: EVT_PROBLEMS_SHOW });
  const mine = scannable && payload && payload.storyId === storyId ? payload : undefined;
  const list = mine?.problems ?? [];
  // The list's parts: a label where States start, and where the stricter notes start.
  const firstState = list.findIndex((p) => infoOf(p.check).part === 'states' && !isNote(p.check));
  const firstNote = list.findIndex((p) => isNote(p.check));
  const partLabel = (i: number) => (i === firstState ? W.statesPart : i === firstNote ? (advice.kitChecks ? W.advicePart : W.notesPart) : '');
  return (
    <Section
      title={W.problems}
      icon="a11y"
    >
      <SwitchRow label={W.outlineProblems} note={scannable ? undefined : W.singleScreen} on={scannable && card.outline} disabled={!scannable} set={card.setOutline} />
      {!scannable ? null : mine?.error ? (
        <Block>
          <Muted>{W.stopped(mine.error)}</Muted>
        </Block>
      ) : !mine ? (
        <Block>
          <Muted>{W.checking}</Muted>
        </Block>
      ) : !list.length ? (
        <Block>
          <Muted>{W.noProblems}</Muted>
        </Block>
      ) : (
        <IssueList
          card={card}
          rows={list.map((p) => ({ id: p.id, n: p.n, title: infoOf(p.check).title, beside: p.what, detail: p.message, small: p.file }))}
          first={FIRST_ROWS}
          part={partLabel}
          badge={{ background: KIT.a11y.problem, color: KIT.a11y.problemText, borderRadius: CORNER.small }}
          mark="data-dk-problem"
          words={W}
        />
      )}
    </Section>
  );
};

addons.register(ADDON_ID, (api) => {
  api.on(EVT_PROBLEMS, (p: ProblemsPayload) => {
    answer.set(p);
    const mine = p?.storyId === api.getCurrentStoryData()?.id;
    setTabCount('kit', 'accessibility', mine ? (p.problems ?? []).filter((x) => !isNote(x.check)).length : 0);
  });
  api.on(STORY_RENDERED, () => {
    const screen = isScreenNow(api);
    if (!screen) setTabCount('kit', 'accessibility', 0);
    api.emit(screen ? EVT_PROBLEMS_OPEN : EVT_PROBLEMS_CLOSE);
  });
  // a card with none of its items shown is left out
  for (const card of ['simulate', 'highlight'] as const)
    if (shown.some((i) => i.card === card)) addToTab('kit', { id: `a11y-${card}`, order: CARDS[card].order, render: () => <CardBody card={card} /> });
  addToTab('kit', { id: 'a11y-problems', order: 50, render: (active) => <ProblemsCard active={active} /> });
});

export {};
