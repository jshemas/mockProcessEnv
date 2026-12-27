export interface MockEnvOptions {
  clear?: boolean
  restore?: boolean
}

export type EnvironmentChanges = Record<string, string | undefined>

/**
 * Checks whether a value is a non-array object.
 *
 * @param value The value to check.
 * @returns `true` when the value is a record.
 */
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/**
 * Checks whether a value is a valid mock environment options object.
 *
 * @param value The value to check.
 * @returns `true` when the value contains only valid option properties.
 */
const isMockEnvOptions = (value: unknown): value is MockEnvOptions => {
  if (!isRecord(value)) {
    return false
  }

  return (
    (value.clear === undefined || typeof value.clear === 'boolean') &&
    (value.restore === undefined || typeof value.restore === 'boolean')
  )
}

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
function mockEnvImplementation(
  changesOrOptions: EnvironmentChanges | MockEnvOptions,
  options?: MockEnvOptions
): () => void {
  if (!isRecord(changesOrOptions)) {
    throw new TypeError('Expected environment changes or options to be an object.')
  }

  let changes: Record<string, unknown> = changesOrOptions
  let resolvedOptions: MockEnvOptions | undefined = options
  const keys = Object.keys(changesOrOptions)
  const optionOnly =
    options === undefined &&
    keys.length === 1 &&
    (keys[0] === 'clear' || keys[0] === 'restore') &&
    typeof changesOrOptions[keys[0]] === 'boolean'

  if (optionOnly) {
    if (!isMockEnvOptions(changesOrOptions)) {
      throw new TypeError('Options must contain boolean clear and restore values.')
    }

    resolvedOptions = changesOrOptions
    changes = {}
  }

  if (resolvedOptions !== undefined && !isMockEnvOptions(resolvedOptions)) {
    throw new TypeError('Options must contain boolean clear and restore values.')
  }

  const clear = resolvedOptions?.clear ?? false
  const restore = resolvedOptions?.restore ?? false

  if (clear && restore) {
    throw new TypeError("Only one of 'clear' or 'restore' may be supplied as an option.")
  }

  const changesToApply: [string, string | undefined][] = []

  for (const [name, value] of Object.entries(changes)) {
    if (value !== undefined && typeof value !== 'string') {
      throw new TypeError(`Environment variable "${name}" must be a string or undefined.`)
    }

    changesToApply.push([name, value])
  }

  const backupEnv = clear || restore ? { ...process.env } : undefined

  if (clear) {
    process.env = {}
  }

  const previousValues = new Map<string, string | undefined>()

  for (const [name, value] of changesToApply) {
    previousValues.set(name, process.env[name])

    if (value === undefined) {
      Reflect.deleteProperty(process.env, name)
    } else {
      process.env[name] = value
    }
  }

  return () => {
    if (backupEnv !== undefined) {
      process.env = backupEnv
      return
    }

    for (const [name, value] of previousValues) {
      if (value === undefined) {
        Reflect.deleteProperty(process.env, name)
      } else {
        process.env[name] = value
      }
    }
  }
}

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
export const mockEnv = Object.assign(mockEnvImplementation, {
  default: mockEnvImplementation
})

export default mockEnv
