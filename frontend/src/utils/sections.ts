import { matchPath } from 'react-router-dom'
import {
  artPath,
  beerJoyPath,
  definitionsPath,
  englishPath,
  historyPath,
  mdRunnerPath,
  plantsPath,
} from './paths'

export type Section =
  | 'dashboard'
  | 'definitions'
  | 'md-runner'
  | 'history'
  | 'art'
  | 'beerjoy'
  | 'plants'
  | 'english'
  | 'settings'
  | 'neutral'

const entryPaths = ['/sign-in', '/accept-invitation', '/reset-password']

/**
 * The section whose colors a page uses. The pages that lead into the app look
 * like the dashboard they open. The legal pages stay neutral.
 */
export function sectionOf(pathname: string): Section {
  if (
    matchPath({ path: '/', end: true }, pathname) ||
    entryPaths.some((path) => matchPath({ path, end: true }, pathname))
  )
    return 'dashboard'
  if (matchPath({ path: definitionsPath, end: false }, pathname))
    return 'definitions'
  if (matchPath({ path: mdRunnerPath, end: false }, pathname))
    return 'md-runner'
  if (matchPath({ path: historyPath, end: false }, pathname)) return 'history'
  if (matchPath({ path: artPath, end: false }, pathname)) return 'art'
  if (matchPath({ path: beerJoyPath, end: false }, pathname)) return 'beerjoy'
  if (matchPath({ path: plantsPath, end: false }, pathname)) return 'plants'
  if (matchPath({ path: englishPath, end: false }, pathname)) return 'english'
  if (matchPath({ path: '/settings', end: false }, pathname)) return 'settings'
  return 'neutral'
}
