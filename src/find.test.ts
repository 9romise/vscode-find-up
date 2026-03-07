import type { Options } from '../src'
import { BAZ_URI, FOO_URI, PACKAGE_JSON_URI, TEST_TS_URI } from '#test-utils'
import { describe, expect, it } from 'vitest'
import { any as findAny, up as findUp } from './find'

describe('find.up', () => {
  it('finds package.json from nested fixture directory', async () => {
    const result = await findUp('package.json')

    expect(result?.path).toBe(PACKAGE_JSON_URI.path)
  })

  it('respects last boundary', async () => {
    const result = await findUp('package.json', { cwd: BAZ_URI, stopAt: FOO_URI })

    expect(result).toBeUndefined()
  })

  it('returns undefined when all candidates are missing', async () => {
    const result = await findUp('missing.file')

    expect(result).toBeUndefined()
  })
})

describe('find.any', () => {
  it.each([
    [['test.ts', 'package.json'], TEST_TS_URI.path, { cwd: BAZ_URI }],
    [['package.json', 'test.ts'], TEST_TS_URI.path, { cwd: BAZ_URI }],
  ] satisfies [string[], string, Options][])('should find $1', async (names, exp, options) => {
    expect((await findAny(names, options))?.path).toBe(exp)
  })
})
