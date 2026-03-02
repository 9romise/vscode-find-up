import { defineConfig } from 'tsdown'

/// keep-sorted
export default defineConfig({
  exports: true,
  external: ['vscode'],
})
