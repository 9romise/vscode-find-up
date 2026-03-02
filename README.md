# vscode-find-up

[![npm version][npm-version-src]][npm-version-href]
[![npm bundle size][npm-bundle-size-src]][npm-bundle-size-href]
[![License][license-src]][license-href]

Zero-dependency [find-up](https://github.com/sindresorhus/find-up) for VS Code extension environment. Uses `vscode.workspace.fs` API to support all [file system providers](https://code.visualstudio.com/api/references/vscode-api#FileSystemProvider) (local, remote, virtual, etc.).

## Install

```bash
npm install vscode-find-up
```

## Usage

```ts
import { findUp, walkUp } from 'vscode-find-up'

// Find a file by walking up from cwd
const uri = await findUp('package.json', {
  cwd: currentFileUri,
})

// Walk parent directories as a generator
for (const dir of walkUp(startUri)) {
  // ...
}
```

## API

### `findUp(name, options?): Promise<Uri | undefined>`

Find a file by name, walking parent directories until found.

### `walkUp(base, options?): Generator<Uri>`

Generator that yields each directory from `base` up to the root (or `last`).

### Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `cwd` | `Uri` | — | The starting directory |
| `last` | `string \| Uri` | `"/"` | Stop directory (inclusive) |

## License

[MIT](./LICENSE) License &copy; 2026-PRESENT [Vida Xie](https://github.com/9romise)

<!-- Badges -->

[npm-version-src]: https://npmx.dev/api/registry/badge/version/vscode-find-up
[npm-version-href]: https://npmx.dev/package/vscode-find-up
[npm-bundle-size-src]: https://npmx.dev/api/registry/badge/size/vscode-find-up
[npm-bundle-size-href]: https://npmx.dev/package/vscode-find-up
[license-src]: https://npmx.dev/api/registry/badge/license/vscode-find-up
[license-href]: https://opensource.org/licenses/MIT
