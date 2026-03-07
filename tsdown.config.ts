import { defineConfig } from 'tsdown'

/// keep-sorted
export default defineConfig({
  deps: {
    neverBundle: ['vscode'],
  },
  dts: true,
  entry: ['src/*.ts', '!src/*.test.ts'],
  exports: true,
  platform: 'neutral',
})
