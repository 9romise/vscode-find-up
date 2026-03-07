import type { Options } from '../src/walk'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { Uri } from 'vscode'
import { up as walk } from '../src/walk'
import { FIXTURES_FOLDER } from './utils'

function collect(base: Uri, options?: Options) {
  return Array.from(walk(base, options), (uri) => uri.path)
}

describe('walk.up', () => {
  const fixtures = Uri.file(FIXTURES_FOLDER)
  const foo = Uri.file(resolve(FIXTURES_FOLDER, './foo'))
  const bar = Uri.file(resolve(FIXTURES_FOLDER, './foo/bar'))
  const baz = Uri.file(resolve(FIXTURES_FOLDER, './foo/bar/baz'))

  it('should return all parents until stopAt (inclusive)', () => {
    const parents = collect(baz)

    expect(parents).toEqual([
      baz.path,
      bar.path,
      foo.path,
      fixtures.path,
    ])
  })

  it('should stop at stopAt Uri boundary', () => {
    expect(collect(baz, { stopAt: foo })).toEqual([
      baz.path,
      bar.path,
      foo.path,
    ])
  })

  it('should resolve string stopAt relative to cwd', () => {
    const output = collect(baz, { stopAt: 'foo' })

    expect(output).toEqual([
      baz.path,
      bar.path,
      foo.path,
    ])
  })

  it('should only have 1 entry if started at stopAt', () => {
    const output = collect(foo, { stopAt: foo })

    expect(output).toEqual([foo.path])
  })

  it('should walk to workspace folder when no explicit cwd and no stopAt', () => {
    const output = collect(baz)

    expect(output).toEqual([
      baz.path,
      bar.path,
      foo.path,
      fixtures.path,
    ])
  })

  it('should still exit at root if stopAt is a subdir of base', () => {
    const stopAt = Uri.joinPath(baz, 'non-exists')
    const output = collect(baz, { stopAt })

    expect(output[0]).toBe(baz.path)
    expect(output.at(-1)).toBe('/')
  })
})
