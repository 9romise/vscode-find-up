import { Uri, workspace } from 'vscode'

export interface Options {
  /**
   *
   * @default workspace.getWorkspaceFolder(base)?.uri ?? Uri.file('/')
   */
  cwd?: Uri
  /**
   * @default options.cwd
   */
  stopAt?: Uri | string
}

export function* up(base: Uri, options: Options = {}): Generator<Uri> {
  const { cwd } = options

  const root = (
    cwd
      ? workspace.getWorkspaceFolder(cwd)?.uri
      : workspace.workspaceFolders?.[0].uri
  ) ?? Uri.file('/')

  const last = typeof options.stopAt === 'string'
    ? Uri.joinPath(root, options.stopAt)
    : options.stopAt ?? root

  let current = base
  while (true) {
    yield current

    if (current.path === last.path)
      return

    const parent = Uri.joinPath(current, '..')

    if (parent.path === current.path)
      return

    current = parent
  }
}
