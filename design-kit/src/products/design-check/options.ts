// Design check: the kit option, read by preset.js only when the product is on (when Storybook starts). Reads the project's
// tokens by the option's `tokens` (design-system/sources.cjs) and hands them to the page, which reads them. No Storybook, no browser.
// @ts-expect-error plain JavaScript (Node)
import { readSource } from '../../design-system/sources.cjs';
import type { ThemeCss } from '../../design-system/contract.ts';
import type { CssVarRules, TokenFiles } from '../../design-system/types.ts';

declare const process: { cwd: () => string };

/** What goes to the page: the tokens found, a reason the option couldn't be used, or null (none found). */
export const readConfig = (option: unknown): TokenFiles | ThemeCss | CssVarRules | { error: string } | null =>
  readSource(process.cwd(), typeof option === 'object' && option !== null ? (option as { tokens?: unknown }).tokens : undefined);
