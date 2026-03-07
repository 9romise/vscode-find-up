import type { Options } from '../src'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { Uri } from 'vscode'
import { any as findAny, up as findUp } from '../src/find'
import { FIXTURES_FOLDER } from './utils'

const foo = Uri.file(resolve(FIXTURES_FOLDER, './foo'))
const baz = Uri.file(resolve(FIXTURES_FOLDER, './foo/bar/baz'))
const packageJson = Uri.file(resolve(FIXTURES_FOLDER, './package.json'))
const testTs = Uri.joinPath(baz, './test.ts')

describe('find.up', () => {
  it('finds package.json from nested fixture directory', async () => {
    const result = await findUp('package.json')

    expect(result?.path).toBe(packageJson.path)
  })

  it('respects last boundary', async () => {
    const result = await findUp('package.json', { cwd: baz, stopAt: foo })

    expect(result).toBeUndefined()
  })

  it('returns undefined when all candidates are missing', async () => {
    const result = await findUp('missing.file')

    expect(result).toBeUndefined()
  })
})

describe('find.any', () => {
  it.each([
    [['test.ts', 'package.json'], testTs.path, { cwd: baz }],
    [['package.json', 'test.ts'], testTs.path, { cwd: baz }],
  ] satisfies [string[], string, Options][])('should find $1', async (names, exp, options) => {
    expect((await findAny(names, options))?.path).toBe(exp)
  })
})
