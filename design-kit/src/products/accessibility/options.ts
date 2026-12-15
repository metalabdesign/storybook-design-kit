// Accessibility: the kit option, read by preset.js only when the product is on. No Storybook, no browser.
import { ITEM_GLOBALS, type A11yConfig, type ItemGlobal } from './shared.ts';

const isItem = (v: unknown): v is ItemGlobal => (ITEM_GLOBALS as readonly unknown[]).includes(v);

/** The settings to send to the page, or null when there are none (the defaults then stand and the head stays as it was). */
export const readConfig = (option: unknown): A11yConfig | null => {
  if (typeof option !== 'object' || option === null || Array.isArray(option)) return null;
  const o = option as { minTextPx?: unknown; items?: unknown; axe?: unknown; advisory?: unknown };
  const config: A11yConfig = {};
  const n = Number(o.minTextPx);
  if (Number.isFinite(n) && n > 0 && n < 100) config.minTextPx = n;
  if (Array.isArray(o.items)) {
    for (const v of o.items) if (!isItem(v)) console.warn(`[design-kit] accessibility: unknown item "${String(v)}" ignored`);
    config.items = o.items.filter(isItem);
  }
  if (o.axe === 'story' || o.axe === 'kit') config.axe = o.axe;
  if (o.advisory === true) config.advisory = true;
  return Object.keys(config).length ? config : null;
};
