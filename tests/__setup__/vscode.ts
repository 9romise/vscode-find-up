import { createVSCodeMock } from 'jest-mock-vscode'
import { vi } from 'vitest'
import { Uri, workspace } from 'vscode'
import { FIXTURES_FOLDER } from '../utils'

vi.mock('vscode', () => createVSCodeMock(vi))

const workspaceFolder = {
  uri: Uri.file(FIXTURES_FOLDER),
  name: 'fixtures',
  index: 0,
}

vi.mocked(workspace.getWorkspaceFolder).mockReturnValue(workspaceFolder)

Object.defineProperty(workspace, 'workspaceFolders', {
  value: [workspaceFolder],
})
