import type { FileType, Uri } from 'vscode'
import { workspace } from 'vscode'

export async function ok(uri: Uri, type?: FileType): Promise<boolean> {
  try {
    const stat = await workspace.fs.stat(uri)

    if (type)
      return stat.type === type

    return true
  } catch {
    return false
  }
}
