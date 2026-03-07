import { defineConfig } from 'tsdown'

/// keep-sorted
export default defineConfig({
  attw: {
    profile: 'esm-only',
  },
  deps: {
    neverBundle: ['vscode'],
  },
  dts: true,
  entry: ['src/*.ts', '!src/*.test.ts'],
  exports: true,
  platform: 'neutral',
  publint: true,
})
