import { defaultEnvs } from '@/utils/env.ts';

import { EnvDetector, Runner, RunnerKind } from './types.ts';

/**
 * Executes the appropriate runner for the current environment
 * @template R - Return type of the runner functions
 * @template CustomEnvs - Custom environment detectors
 * @param runners - Map of environment keys to runner functions
 * @param customEnvs - Custom environment detectors
 * @returns Runner result or undefined if no environment matches
 *
 * @example
 * // Basic usage with built-in environments
 * const result = await runtime({
 *   node: () => 'Running in Node.js',
 *   browser: () => 'Running in browser'
 * });
 *
 * @example
 * // With custom environment
 * const result = await runtime({
 *   cloudflare: () => 'Running in Cloudflare Workers'
 * }, {
 *   cloudflare: () => typeof WebSocketPair !== 'undefined'
 * });
 */
export const runtime = async <
  R,
  CustomEnvs extends Record<string, EnvDetector> = Record<string, never>
>(
  runners: Partial<Record<RunnerKind, Runner<R>>>,
  customEnvs?: CustomEnvs
): Promise<R | undefined> => {
  const envs = { ...defaultEnvs, ...(customEnvs ?? {}) };

  for (const [env, detector] of Object.entries(envs)) {
    if (detector()) {
      const runner = runners[env as keyof typeof runners];
      if (runner) return await runner();
    }
  }
};
