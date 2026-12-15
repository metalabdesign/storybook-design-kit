// Edit mode, Node side: answers Save on Storybook's server channel (node/save.mjs does the work). Loaded by preset.js
// only when the product is on, and only by `storybook dev`.
// @ts-expect-error plain JavaScript (Node)
import { checkStyle, checkText, checkTexts, saveChanges, setWritable } from './node/save.mjs';
import { readContract, writable } from '../../design-system/contract.ts';
import { readConfig, readWrite } from './options.ts';
// @ts-expect-error plain JavaScript (Node)
import { notesOf } from './node/notes.mjs';
import { EVT_NOTES, EVT_NOTES_ASK } from './notes.ts';
import { EVT_LOCKS, EVT_LOCKS_CHECK, EVT_SAVE, EVT_SAVED, EVT_STYLE_ANSWER, EVT_STYLE_CHECK, EVT_TEXT_ANSWER, EVT_TEXT_CHECK, STYLE_PROPS, type LocksCheck, type SaveRequest, type StyleCheck, type TextCheck } from './shared.ts';

type Channel = { on: (event: string, fn: (data: unknown) => void) => void; emit: (event: string, data: unknown) => void };

/** Called by preset.js with Storybook's server channel. */
export const init = (channel: Channel, { root, port, settings }: { root: string; port?: number; settings?: unknown }) => {
  // with a token list of its own (a Tailwind theme), a save writes only the tokens and text styles the contract allows
  const contract = readContract(typeof settings === 'object' && settings ? (settings as { contract?: unknown }).contract : undefined);
  const found = readConfig(settings, root);
  setWritable({ ...(found && 'vars' in found ? writable(found, contract) : {}), sizes: !contract?.composites, write: readWrite(settings) });
  channel.on(EVT_SAVE, async (data) => {
    const req = (data ?? {}) as Partial<SaveRequest>;
    const changes = Array.isArray(req.changes) ? req.changes : [];
    channel.emit(EVT_SAVED, { id: Number(req.id) || 0, ...(await saveChanges({ root, port, changes })) });
  });
  channel.on(EVT_TEXT_CHECK, async (data) => {
    const q = (data ?? {}) as Partial<TextCheck>;
    if (typeof q.story !== 'string' || typeof q.from !== 'string' || typeof q.to !== 'string') return;
    channel.emit(EVT_TEXT_ANSWER, { id: Number(q.id) || 0, ...(await checkText({ root, port, story: q.story, from: q.from, to: q.to })) });
  });
  channel.on(EVT_LOCKS_CHECK, async (data) => {
    const q = (data ?? {}) as Partial<LocksCheck>;
    if (typeof q.story !== 'string' || !Array.isArray(q.texts)) return;
    const texts = q.texts.filter((t): t is string => typeof t === 'string').slice(0, 200);
    channel.emit(EVT_LOCKS, { story: q.story, why: await checkTexts({ root, port, story: q.story, texts }) });
  });
  channel.on(EVT_NOTES_ASK, (data) => {
    const q = (data ?? {}) as { id?: number; story?: unknown; op?: unknown };
    if (typeof q.story !== 'string') return;
    channel.emit(EVT_NOTES, { id: Number(q.id) || 0, story: q.story, ...notesOf(root, q.story, q.op) });
  });
  channel.on(EVT_STYLE_CHECK, async (data) => {
    const q = (data ?? {}) as Partial<StyleCheck>;
    if (typeof q.story !== 'string' || !STYLE_PROPS.includes(q.prop as never) || !Array.isArray(q.forms)) return;
    const strings = (list: unknown) => (Array.isArray(list) ? list.filter((f): f is string => typeof f === 'string').slice(0, 20) : []);
    const forms = strings(q.forms);
    const rule = typeof q.rule?.selector === 'string' ? { selector: q.rule.selector, forms: strings(q.rule.forms), ...(typeof q.rule.cls === 'string' ? { cls: q.rule.cls, classes: Array.isArray(q.rule.classes) ? q.rule.classes.map(String) : [], words: String(q.rule.words ?? ''), also: strings(q.rule.also) } : {}) } : undefined;
    const drawn = Array.isArray(q.drawn) ? q.drawn.filter((d) => typeof d?.name === 'string' && typeof d.file === 'string' && d.props).slice(0, 10) : undefined;
    channel.emit(EVT_STYLE_ANSWER, { id: Number(q.id) || 0, prop: q.prop, ...(await checkStyle({ root, port, story: q.story, prop: q.prop, forms, rule, drawn })) });
  });
};
