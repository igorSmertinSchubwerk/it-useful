import { useQuery } from '@tanstack/react-query'
import { createMdFilesApi } from '../../api/mdFiles'

export const mdFilesApi = createMdFilesApi()
export const mdFileKeys = {
  all: ['md-files'] as const,
  list: ['md-files', 'list'] as const,
  detail: (id: string) => ['md-files', 'detail', id] as const,
}

export function useMdFiles() {
  return useQuery({
    queryKey: mdFileKeys.list,
    queryFn: ({ signal }) => mdFilesApi.list(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function useMdFile(id: string) {
  return useQuery({
    queryKey: mdFileKeys.detail(id),
    queryFn: ({ signal }) => mdFilesApi.get(id, signal),
    retry: false,
    staleTime: 30_000,
  })
}
