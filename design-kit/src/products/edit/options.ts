// Edit mode: the kit option, read by preset.js only when Edit is on. The project's design system tokens go to the page (the
// pickers offer only these), unless Design check is on and hands the page its own; Edit's own settings go with them.
// @ts-expect-error plain JavaScript (Node)
import { findTokens } from '../../design-system/find.cjs';
// @ts-expect-error plain JavaScript (Node)
import { readThemeCss } from '../../design-system/theme-css.cjs';
import { readContract, textStylesOf, type Contract, type ThemeCss } from '../../design-system/contract.ts';
import type { TokenFiles } from '../../design-system/types.ts';
import type { EditConfig } from './shared.ts';

declare const process: { cwd: () => string };

type Found = TokenFiles | ThemeCss | { error: string } | null;
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** The option's token source: `{ kind: 'tailwind', files }` (Tailwind 4's `@theme` CSS), else undefined. */
export const tailwindFiles = (option: unknown): string[] | undefined => {
  const tokens = isObj(option) ? option.tokens : undefined;
  if (!isObj(tokens) || tokens.kind !== 'tailwind') return undefined;
  return Array.isArray(tokens.files) ? tokens.files.filter((f): f is string => typeof f === 'string' && f.trim() !== '') : [];
};

/** The tokens for the page: the option's Tailwind files, else a tokens path, else what the project has (find.cjs). */
export const readConfig = (option: unknown, root = process.cwd()): Found => {
  const files = tailwindFiles(option);
  if (files) return files.length ? (readThemeCss(root, files) as ThemeCss | { error: string }) : { error: 'products.edit.tokens.files lists no files.' };
  const tokens = isObj(option) && typeof option.tokens === 'string' ? { tokens: option.tokens } : undefined;
  return findTokens(root, tokens);
};

/** Edit's own settings for the page: its contract, and the text styles the contract allows. */
export const readEditConfig = (option: unknown, found: Found = readConfig(option)): EditConfig => {
  const contract: Contract | null = readContract(isObj(option) ? option.contract : undefined);
  const textStyles = found && 'utilities' in found ? textStylesOf(found.utilities, contract) : [];
  return { contract, textStyles };
};
