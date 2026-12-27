import assert from 'node:assert/strict'
import { test } from 'node:test'
import importedMockEnv from '../dist/esm/index.js'

const mockEnv = importedMockEnv.default ?? importedMockEnv

test('exposes a callable CommonJS-compatible default export', () => {
  assert.equal(typeof mockEnv, 'function')
  assert.equal(mockEnv.default, mockEnv)
})

test('sets and restores changed environment variables', () => {
  const name = 'MOCK_ENV_TEST_SET'
  const original = process.env[name]
  const restore = mockEnv({ [name]: 'mocked' })

  assert.equal(process.env[name], 'mocked')
  restore()
  assert.equal(process.env[name], original)
})

test('deletes a variable and restores its previous value', () => {
  const name = 'MOCK_ENV_TEST_DELETE'
  const original = process.env[name]
  process.env[name] = 'original'

  const restore = mockEnv({ [name]: undefined })

  assert.equal(process.env[name], undefined)
  restore()
  assert.equal(process.env[name], 'original')

  if (original === undefined) {
    delete process.env[name]
  } else {
    process.env[name] = original
  }
})

test('clears and restores the complete environment', () => {
  const name = 'MOCK_ENV_TEST_CLEAR'
  const original = process.env[name]
  process.env[name] = 'original'

  const restore = mockEnv({ [name]: 'mocked' }, { clear: true })

  assert.deepEqual(Object.keys(process.env), [name])
  assert.equal(process.env[name], 'mocked')
  restore()
  assert.equal(process.env[name], 'original')

  if (original === undefined) {
    delete process.env[name]
  } else {
    process.env[name] = original
  }
})

test('supports options as the first argument', () => {
  const name = 'MOCK_ENV_TEST_OPTIONS'
  const original = process.env[name]
  process.env[name] = 'original'

  const restore = mockEnv({ clear: true })

  assert.equal(process.env[name], undefined)
  restore()
  assert.equal(process.env[name], 'original')

  if (original === undefined) {
    delete process.env[name]
  } else {
    process.env[name] = original
  }
})

test('rejects non-string environment values', () => {
  assert.throws(
    () => mockEnv({ MOCK_ENV_TEST_INVALID: 1 }),
    /must be a string or undefined/
  )
})

test('rejects simultaneous clear and restore options', () => {
  assert.throws(
    () => mockEnv({}, { clear: true, restore: true }),
    /Only one of 'clear' or 'restore'/
  )
})
