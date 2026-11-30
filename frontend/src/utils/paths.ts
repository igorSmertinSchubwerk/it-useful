export const definitionsPath = '/it-definitions'

export function elementPath(id: string, edit = false) {
  return `${definitionsPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const mdRunnerPath = '/md-runner'

export function mdFilePath(id: string, edit = false) {
  return `${mdRunnerPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}
