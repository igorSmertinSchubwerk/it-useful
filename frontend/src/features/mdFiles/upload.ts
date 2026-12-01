import { mdFilesApi } from './queries'

export const maxMdCharacters = 300_000

export type MdUploadOutcome = {
  uploaded: number
  /** File names left out because they are empty-named or too long. */
  rejected: string[]
  failed: boolean
}

/** Stores each file under its name without the extension. Stops at the first server error. */
export async function uploadMdFiles(files: File[]): Promise<MdUploadOutcome> {
  const outcome: MdUploadOutcome = { uploaded: 0, rejected: [], failed: false }
  for (const file of files) {
    const name = file.name.replace(/\.[^.]*$/, '').trim()
    // A character takes at least one byte, so a larger file is too long without reading it.
    const content = file.size > maxMdCharacters * 4 ? null : await file.text()
    if (!name || content === null || content.length > maxMdCharacters) {
      outcome.rejected.push(file.name)
      continue
    }
    try {
      await mdFilesApi.create({ name: name.slice(0, 255), content })
      outcome.uploaded++
    } catch {
      outcome.failed = true
      break
    }
  }
  return outcome
}
