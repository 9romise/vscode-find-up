import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    alias: {
      '#test-utils': resolve('./tests/utils'),
    },
    setupFiles: [
      'tests/__setup__/index.ts',
    ],
  },
})
