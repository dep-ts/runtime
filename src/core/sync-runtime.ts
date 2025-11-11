import { EnvDetector, Runner, RunnerKind } from './types.ts';

import { defaultEnvs } from '@/utils/env.ts';

/**
 * Synchronously executes the appropriate runner for current environment
 * @template R - Return type of the runner functions
 * @template CustomEnvs - Custom environment detectors
 * @param runners - Map of environment keys to runner functions
 * @param customEnvs - Custom environment detectors
 * @returns Runner result, promise, or undefined if no environment matches
 *
 * @example
 * // Sync usage
 * const result = runtimeSync({
 *   node: () => 42,
 *   deno: () => 100
 * });
 *
 * @example
 * // With async runners (returns Promise)
 * const result = runtimeSync({
 *   node: async () => await fetchData()
 * });
 */
export const runtimeSync = <
  R,
  CustomEnvs extends Record<string, EnvDetector> = Record<string, never>
>(
  runners: Partial<Record<RunnerKind, Runner<R>>>,
  customEnvs?: CustomEnvs
): R | Promise<R> | undefined => {
  const envs = { ...defaultEnvs, ...(customEnvs ?? {}) };

  for (const [env, detector] of Object.entries(envs)) {
    if (detector()) {
      const runner = runners[env as keyof typeof runners];
      if (runner) return runner();
    }
  }
};
