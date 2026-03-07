import { fileURLToPath } from 'node:url'
import { Uri } from 'vscode'

export const FIXTURES_FOLDER = fileURLToPath(new URL('./fixtures', import.meta.url))
export const FIXTURES_URI = Uri.file(FIXTURES_FOLDER)

export const FOO_URI = Uri.joinPath(FIXTURES_URI, './foo')
export const BAR_URI = Uri.joinPath(FOO_URI, './bar')
export const BAZ_URI = Uri.joinPath(BAR_URI, './baz')
export const PACKAGE_JSON_URI = Uri.joinPath(FIXTURES_URI, './package.json')
export const TEST_TS_URI = Uri.joinPath(BAZ_URI, './test.ts')
