import { fileURLToPath } from 'node:url'

export const FIXTURES_FOLDER = fileURLToPath(new URL('./fixtures', import.meta.url))
