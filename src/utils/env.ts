// deno-lint-ignore-file ban-ts-comment no-process-global
//@ts-nocheck

/** Check if running in Deno */
export const isDeno = (): boolean =>
  typeof Deno !== 'undefined' && !!Deno?.version?.deno;

/** Check if running in Bun */
export const isBun = (): boolean =>
  typeof Bun !== 'undefined' && Bun.version !== undefined;

/** Check if running in Node.js */
export const isNode = (): boolean =>
  typeof process !== 'undefined' &&
  !!process?.versions?.node &&
  !isDeno() &&
  !isBun();

/** Check if running in browser */
export const isBrowser = (): boolean =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

/** Built-in environment detectors */
export const defaultEnvs: Record<RunnerKind, EnvDetector> = {
  bun: isBun,
  node: isNode,
  deno: isDeno,
  browser: isBrowser,
};
