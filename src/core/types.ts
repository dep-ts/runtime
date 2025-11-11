// deno-lint-ignore-file ban-types

/** Supported runtime environments */
export type RunnerKind = 'node' | 'deno' | 'bun' | 'browser' | ({} & string);

/** Environment detection function */
export type EnvDetector = () => boolean;

/** Function that runs environment-specific code */
export type Runner<R> = () => R | Promise<R>;
