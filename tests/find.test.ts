import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { Uri } from 'vscode'
import { up as findUp } from '../src/find'
import { FIXTURES_FOLDER } from './utils'

describe('find.up', () => {
  const foo = Uri.file(resolve(FIXTURES_FOLDER, './foo'))
  const baz = Uri.file(resolve(FIXTURES_FOLDER, './foo/baz'))
  const packageJson = Uri.file(resolve(FIXTURES_FOLDER, './package.json'))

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
