import { defineConfig } from '@vida0905/eslint-config'

export default defineConfig({
  pnpm: true,
}, {
  name: 'source/all',
  files: ['src/**/*'],
  rules: {
    'no-restricted-imports': ['error', {
      patterns: [{
        regex: '^node:',
        message: 'Node.js built-in modules are not available in browser environments.',
      }],
    }],
  },
})
