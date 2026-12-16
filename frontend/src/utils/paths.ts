export const definitionsPath = '/it-definitions'

export function elementPath(id: string, edit = false) {
  return `${definitionsPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const mdRunnerPath = '/md-runner'

export function mdFilePath(id: string, edit = false) {
  return `${mdRunnerPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const historyPath = '/history'

export function historyArticlePath(id: string, edit = false) {
  return `${historyPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const artPath = '/art'

export function artPicturePath(id: string, edit = false) {
  return `${artPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const beerJoyPath = '/beerjoy'

export function beerPath(id: string, edit = false) {
  return `${beerJoyPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const plantsPath = '/plants'
export const plantCalendarPath = '/plants/calendar'

export function plantPath(id: string, edit = false) {
  return `${plantsPath}/${encodeURIComponent(id)}${edit ? '/edit' : ''}`
}

export const englishPath = '/english'
export const englishLearnPath = '/english/learn'
export const englishFreshPath = '/english/fresh'

/** A chapter is a letter from A to Z or PHRASES. */
export function englishChapterPath(chapter: string) {
  return `${englishPath}/${chapter === 'PHRASES' ? 'phrases' : chapter}`
}
