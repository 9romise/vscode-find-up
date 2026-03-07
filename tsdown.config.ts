import { defineConfig } from 'tsdown'

/// keep-sorted
export default defineConfig({
  entry: ['src/*'],
  exports: true,
  external: ['vscode'],
})
