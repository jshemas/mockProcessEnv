export interface MockEnvOptions {
    clear?: boolean;
    restore?: boolean;
}
export type EnvironmentChanges = Record<string, string | undefined>;
/**
 * Applies temporary environment changes and creates a restore callback.
 *
 * The environment may be partially changed by a record of values or completely
 * cleared or restored through options. The returned callback restores the
 * environment to the state before this function was called.
 *
 * @param changesOrOptions Environment changes or mock environment options.
 * @param options Optional settings that control environment restoration.
 * @returns A callback that restores the environment.
 * @throws `TypeError` when the arguments or environment values are invalid.
 * @throws `TypeError` when both `clear` and `restore` are enabled.
 */
declare function mockEnvImplementation(changesOrOptions: EnvironmentChanges | MockEnvOptions, options?: MockEnvOptions): () => void;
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
export declare const mockEnv: typeof mockEnvImplementation & {
    default: typeof mockEnvImplementation;
};
export default mockEnv;
