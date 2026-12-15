// Edit mode: the kit option, read by preset.js only when Edit is on. Its adapter: where the design system's tokens come from
// (`tokens`), how a change is written in the code (`write`), and which tokens it may offer (`contract`). The tokens go to the
// page (the pickers offer only these), unless Design check is on and hands the page its own; Edit's own settings go with them.
// @ts-expect-error plain JavaScript (Node)
import { readSource } from '../../design-system/sources.cjs';
import { readContract, textStylesOf, type Contract, type ThemeCss } from '../../design-system/contract.ts';
import type { CssVarRules, TokenFiles } from '../../design-system/types.ts';
import type { EditConfig } from './shared.ts';

declare const process: { cwd: () => string };

type Found = TokenFiles | ThemeCss | CssVarRules | { error: string } | null;
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** The tokens for the page, by the option's `tokens` (design-system/sources.cjs). */
export const readConfig = (option: unknown, root = process.cwd()): Found => readSource(root, isObj(option) ? option.tokens : undefined);

/**
 * How Edit writes a change in the code (the kit option `write`): a Tailwind class, a style sheet's rule or value, or a value in a
 * style object or prop. 'auto': whichever of these the code already uses (node/save.mjs WRITERS).
 */
export const WRITES = ['auto', 'class', 'css', 'style'] as const;
export type Write = (typeof WRITES)[number];

/** How a change is written: the option's `write`, else 'auto'. */
export const readWrite = (option: unknown): Write => {
  const w = isObj(option) ? option.write : undefined;
  return (WRITES as readonly unknown[]).includes(w) ? (w as Write) : 'auto';
};

/** Edit's own settings for the page: its contract, and the text styles the contract allows. */
export const readEditConfig = (option: unknown, found: Found = readConfig(option)): EditConfig => {
  const contract: Contract | null = readContract(isObj(option) ? option.contract : undefined);
  const textStyles = found && 'utilities' in found ? textStylesOf(found.utilities, contract) : [];
  return { contract, textStyles };
};
