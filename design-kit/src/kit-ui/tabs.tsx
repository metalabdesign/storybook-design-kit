/** @jsxRuntime classic */
// The kit's three panel tabs: Design kit, Content, Edit. A product never makes its own tab: it adds
// its card to one (addToTab). Each product is its own bundle, so the list lives on the page (globalThis), shared by all.
// A tab with no card is hidden. The three come before Storybook's own tabs.
import React, { useSyncExternalStore } from 'react';
import { addons, types, useStorybookState } from 'storybook/manager-api';
import { Page } from './panel';
import { AddonPanel, Badge } from './ui';
import { SPACE } from './sizes.ts';

export type KitTab = 'kit' | 'content' | 'edit';
const TITLES: Record<KitTab, string> = { kit: 'Design kit', content: 'Content', edit: 'Edit' };
/** A tab's panel id (to open it: api.setSelectedPanel). */
export const tabId = (tab: KitTab) => `${__KIT_NAME__}/tab/${tab}`;

/** One card in a tab: `order` sorts the cards; `on`: only on a screen, or only on a journey map; `render` is told whether the tab is open. */
export type TabPart = { id: string; order: number; on?: 'screen' | 'map'; render: (active: boolean) => React.ReactNode };

type Store = { parts: Record<KitTab, TabPart[]>; listeners: Set<() => void>; added: boolean; counts?: Record<string, number>; api?: { getCurrentStoryData: () => { tags?: string[] } | undefined }; registered?: boolean };
const store: Store = ((globalThis as { __designKitTabs?: Store }).__designKitTabs ??= {
  parts: { kit: [], content: [], edit: [] },
  listeners: new Set(),
  added: false
});
// Storybook's API, for a tab to tell which page is open. Registered when the first bundle loads: Storybook runs only the
// addons registered before it starts loading them, so not from inside a product's own registration.
if (!store.registered) {
  store.registered = true;
  addons.register(`${__KIT_NAME__}/tabs`, (api) => {
    store.api = api as Store['api'];
  });
}
const subscribe = (f: () => void) => {
  store.listeners.add(f);
  return () => void store.listeners.delete(f);
};

/** A journey map is open, not a screen. */
export const useOnMap = () => {
  const { storyId = '', index } = useStorybookState() as unknown as { storyId?: string; index?: Record<string, { tags?: string[] }> };
  return Boolean(index?.[storyId]?.tags?.includes('kind:map'));
};

const Body = ({ tab, active }: { tab: KitTab; active: boolean }) => {
  const place = useOnMap() ? 'map' : 'screen';
  const parts = useSyncExternalStore(subscribe, () => store.parts[tab]).filter((p) => (p.on ?? place) === place);
  return (
    <Page>
      {parts.map((p) => (
        <React.Fragment key={p.id}>{p.render(active)}</React.Fragment>
      ))}
    </Page>
  );
};

// ---- the number on a tab: issues the products found on this screen, all together (Storybook's own "Controls 3") ----
const counts = () => (store.counts ??= {});
/** A product's number of issues on this screen (0 clears it); the tab shows the sum, like Storybook's own tabs. */
export const setTabCount = (tab: KitTab, from: string, n: number) => {
  if ((counts()[`${tab}|${from}`] ?? 0) === n) return;
  counts()[`${tab}|${from}`] = n;
  store.counts = { ...counts() };
  store.listeners.forEach((f) => f());
};
const Title = ({ tab }: { tab: KitTab }) => {
  const all = useSyncExternalStore(subscribe, () => store.counts);
  const selected = (useStorybookState() as { selectedPanel?: string }).selectedPanel === tabId(tab);
  const n = Object.entries(all ?? {}).reduce((sum, [k, v]) => (k.startsWith(`${tab}|`) ? sum + v : sum), 0);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: SPACE.small }}>
      <span>{TITLES[tab]}</span>
      {n ? (
        <Badge compact status={selected ? 'active' : 'neutral'}>
          {n}
        </Badge>
      ) : null}
    </div>
  );
};

/** Adds a card to a tab (inside the product's addons.register). The first call adds the three tabs. */
export const addToTab = (tab: KitTab, part: TabPart) => {
  store.parts[tab] = [...store.parts[tab].filter((p) => p.id !== part.id), part].sort((a, b) => a.order - b.order);
  store.listeners.forEach((f) => f());
  if (store.added) return;
  store.added = true;
  for (const t of Object.keys(TITLES) as KitTab[]) {
    addons.add(tabId(t), {
      type: types.PANEL,
      title: () => <Title tab={t} />,
      // hidden when none of its cards is for this page (Edit layout is only on a journey map)
      disabled: () => {
        const place = store.api?.getCurrentStoryData()?.tags?.includes('kind:map') ? 'map' : 'screen';
        return !store.parts[t].some((p) => (p.on ?? place) === place);
      },
      render: ({ active }: { active?: boolean }) => (
        <AddonPanel active={Boolean(active)}>
          <Body tab={t} active={Boolean(active)} />
        </AddonPanel>
      )
    });
  }
  // The kit's tabs first: the panels Storybook added before them go after them (same entries, new order).
  const ours = new Set((Object.keys(TITLES) as KitTab[]).map(tabId));
  const panels = addons.getElements(types.PANEL) as Record<string, unknown>;
  for (const id of Object.keys(panels).filter((id) => !ours.has(id))) {
    const entry = panels[id];
    delete panels[id];
    panels[id] = entry;
  }
};
