import { matchPath } from 'react-router-dom'
import { artPath, definitionsPath, historyPath, mdRunnerPath } from './paths'

export type Section =
  | 'dashboard'
  | 'definitions'
  | 'md-runner'
  | 'history'
  | 'art'
  | 'settings'
  | 'neutral'

/** The section whose colors a page uses. Sign-in and legal pages stay neutral. */
export function sectionOf(pathname: string): Section {
  if (matchPath({ path: '/', end: true }, pathname)) return 'dashboard'
  if (matchPath({ path: definitionsPath, end: false }, pathname))
    return 'definitions'
  if (matchPath({ path: mdRunnerPath, end: false }, pathname))
    return 'md-runner'
  if (matchPath({ path: historyPath, end: false }, pathname)) return 'history'
  if (matchPath({ path: artPath, end: false }, pathname)) return 'art'
  if (matchPath({ path: '/settings', end: false }, pathname)) return 'settings'
  return 'neutral'
}
