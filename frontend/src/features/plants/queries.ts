import { useQuery } from '@tanstack/react-query'
import { createPlantsApi } from '../../api/plants'

export const plantsApi = createPlantsApi()
export const plantKeys = {
  all: ['plants'] as const,
  list: ['plants', 'list'] as const,
  detail: (id: string) => ['plants', 'detail', id] as const,
  calendar: ['plants', 'calendar'] as const,
}

export function usePlants() {
  return useQuery({
    queryKey: plantKeys.list,
    queryFn: ({ signal }) => plantsApi.list(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function usePlant(id: string) {
  return useQuery({
    queryKey: plantKeys.detail(id),
    queryFn: ({ signal }) => plantsApi.get(id, signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function usePlantCalendar() {
  return useQuery({
    queryKey: plantKeys.calendar,
    queryFn: ({ signal }) => plantsApi.calendar(signal),
    retry: false,
    staleTime: 30_000,
  })
}
