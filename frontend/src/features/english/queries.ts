import { useQuery } from '@tanstack/react-query'
import { createEnglishApi } from '../../api/english'
import type { EnglishSelection } from '../../api/english'

export const englishApi = createEnglishApi()
export const englishKeys = {
  all: ['english'] as const,
  chapters: ['english', 'chapters'] as const,
  lists: ['english', 'list'] as const,
  list: (selection: EnglishSelection) =>
    ['english', 'list', selection] as const,
}

export function useEnglishChapters() {
  return useQuery({
    queryKey: englishKeys.chapters,
    queryFn: ({ signal }) => englishApi.chapters(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function useEnglishWords(selection: EnglishSelection) {
  return useQuery({
    queryKey: englishKeys.list(selection),
    queryFn: ({ signal }) => englishApi.list(selection, signal),
    retry: false,
    staleTime: 30_000,
  })
}
