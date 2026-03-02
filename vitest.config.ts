import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  test: {
    alias: {
      vscode: join(rootDir, '/tests/__mocks__/vscode.ts'),
    },
  },
})
