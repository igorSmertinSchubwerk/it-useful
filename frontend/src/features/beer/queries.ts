import { useQuery } from '@tanstack/react-query'
import { createBeersApi } from '../../api/beers'

export const beersApi = createBeersApi()
export const beerKeys = {
  all: ['beers'] as const,
  list: ['beers', 'list'] as const,
  detail: (id: string) => ['beers', 'detail', id] as const,
}

export function useBeers() {
  return useQuery({
    queryKey: beerKeys.list,
    queryFn: ({ signal }) => beersApi.list(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function useBeer(id: string) {
  return useQuery({
    queryKey: beerKeys.detail(id),
    queryFn: ({ signal }) => beersApi.get(id, signal),
    retry: false,
    staleTime: 30_000,
  })
}
