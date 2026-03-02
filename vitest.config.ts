import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    setupFiles: [
      'tests/__setup__/index.ts',
    ],
  },
})
