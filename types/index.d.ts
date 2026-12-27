import mockEnv from './lib/mock-process-env.js';
/**
 * Temporarily changes environment variables in `process.env`.
 *
 * Pass a record of environment changes, or pass options alone to clear or restore
 * the environment. The returned function restores the environment to its previous
 * state.
 *
 * @param changesOrOptions Environment variable names and their temporary values,
 * or options for clearing or restoring the environment.
 * @param options Optional settings for clearing or restoring the environment.
 * @returns A function that restores the environment.
 *
 * @example
 * ```ts
 * const restore = mockEnv({ NODE_ENV: 'test' })
 * restore()
 * ```
 */
export = mockEnv;
