import type { Options } from './walk'
import { BAR_URI, BAZ_URI, FIXTURES_URI, FOO_URI } from '#test-utils'
import { describe, expect, it } from 'vitest'
import { Uri } from 'vscode'
import { up as walk } from './walk'

function collect(base: Uri, options?: Options) {
  return Array.from(walk(base, options), (uri) => uri.path)
}

describe('walk.up', () => {
  it('should return all parents until stopAt (inclusive)', () => {
    const parents = collect(BAZ_URI)

    expect(parents).toEqual([
      BAZ_URI.path,
      BAR_URI.path,
      FOO_URI.path,
      FIXTURES_URI.path,
    ])
  })

  it('should stop at stopAt Uri boundary', () => {
    expect(collect(BAZ_URI, { stopAt: FOO_URI })).toEqual([
      BAZ_URI.path,
      BAR_URI.path,
      FOO_URI.path,
    ])
  })

  it('should resolve string stopAt relative to cwd', () => {
    const output = collect(BAZ_URI, { stopAt: FOO_URI })

    expect(output).toEqual([
      BAZ_URI.path,
      BAR_URI.path,
      FOO_URI.path,
    ])
  })

  it('should only have 1 entry if started at stopAt', () => {
    const output = collect(FOO_URI, { stopAt: FOO_URI })

    expect(output).toEqual([FOO_URI.path])
  })

  it('should walk to workspace folder when no explicit cwd and no stopAt', () => {
    const output = collect(BAZ_URI)

    expect(output).toEqual([
      BAZ_URI.path,
      BAR_URI.path,
      FOO_URI.path,
      FIXTURES_URI.path,
    ])
  })

  it('should still exit at root if stopAt is a subdir of base', () => {
    const stopAt = Uri.joinPath(BAZ_URI, 'non-exists')
    const output = collect(BAZ_URI, { stopAt })

    expect(output[0]).toBe(BAZ_URI.path)
    expect(output.at(-1)).toBe('/')
  })
})
