import { useQuery } from '@tanstack/react-query'
import { createHistoryArticlesApi } from '../../api/historyArticles'

export const historyArticlesApi = createHistoryArticlesApi()
export const historyArticleKeys = {
  all: ['history-articles'] as const,
  list: ['history-articles', 'list'] as const,
  detail: (id: string) => ['history-articles', 'detail', id] as const,
}

export function useHistoryArticles() {
  return useQuery({
    queryKey: historyArticleKeys.list,
    queryFn: ({ signal }) => historyArticlesApi.list(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function useHistoryArticle(id: string) {
  return useQuery({
    queryKey: historyArticleKeys.detail(id),
    queryFn: ({ signal }) => historyArticlesApi.get(id, signal),
    retry: false,
    staleTime: 30_000,
  })
}
