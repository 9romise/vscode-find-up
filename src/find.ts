import type { FileSystem } from 'vscode'
import type { Options } from './walk'
import { Uri, workspace } from 'vscode'
import { up as walkUp } from './walk'

/**
 * Find an item by name, walking parent directories until found.
 *
 * @param name The item name to find.
 * @returns The {@link Uri} to the item, if found.
 */
export async function up(name: string, options: Options = {}): Promise<Uri | undefined> {
  const { cwd } = options

  const folders = cwd ? [cwd] : workspace.workspaceFolders?.map(({ uri }) => uri)
  if (!folders)
    return

  let folder: Uri, dir: Uri, tmp: Uri

  for (folder of folders) {
    for (dir of walkUp(folder, options)) {
      tmp = Uri.joinPath(dir, name)

      if (await hasEntry(workspace.fs, tmp))
        return tmp
    }
  }
}

async function hasEntry(fs: FileSystem, uri: Uri): Promise<boolean> {
  try {
    await fs.stat(uri)
    return true
  } catch {
    return false
  }
}
