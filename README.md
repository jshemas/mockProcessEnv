# mock-process-env

Temporarily mock environment variables in Node.js and restore them afterward.
Works with CommonJS and ESM projects and requires Node.js 18 or newer.

## Installation

```sh
npm install mock-process-env
```

## Usage

The default export changes `process.env` and returns a function that restores the
environment:

```js
import mockEnv from 'mock-process-env'

const restore = mockEnv({
  NODE_ENV: 'test',
  API_URL: 'https://example.test',
})

console.log(process.env.NODE_ENV) // "test"

restore()
console.log(process.env.NODE_ENV) // previous value or undefined
```

Set a value to `undefined` to remove an environment variable temporarily:

```js
const restore = mockEnv({
  API_KEY: undefined,
})
```

### CommonJS

```js
const mockEnv = require('mock-process-env')

const restore = mockEnv({ NODE_ENV: 'test' })
restore()
```

## Options

Pass options as the second argument, or pass a single options object as the
only argument:

```js
const restore = mockEnv(
  { NODE_ENV: 'test' },
  { clear: true },
)
```

The available options are:

- `clear: true` clears the entire environment before applying the supplied
  changes.
- `restore: true` restores the complete environment snapshot when the returned
  callback is called. This also restores variables changed outside the
  supplied changes during the mock.

`clear` and `restore` cannot be enabled together. Options-only calls are also
supported:

```js
const restore = mockEnv({ clear: true })
const restoreAll = mockEnv({ restore: true })
```

Calling the returned function is idempotent only in the sense that it restores
the captured environment; call it once when the temporary mock is no longer
needed.

## TypeScript

The package includes generated type declarations:

```ts
import mockEnv from 'mock-process-env'

const changes: Record<string, string | undefined> = {
  NODE_ENV: 'test',
  OPTIONAL_VALUE: undefined,
}

const restore: () => void = mockEnv(changes)
restore()
```

Environment variable values must be strings or `undefined`.

The exported types are also available through the package's `types` subpath:

```ts
import type {
  EnvironmentChanges,
  MockEnvOptions,
} from 'mock-process-env/types'
```

## Support

If `mock-process-env` helps your project, please consider
[sponsoring its maintenance](https://github.com/sponsors/jshemas). Sponsorship
supports dependency updates, bug fixes, compatibility testing, documentation,
and improvements to the library.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Security

See [SECURITY.md](SECURITY.md) for security reporting instructions.
