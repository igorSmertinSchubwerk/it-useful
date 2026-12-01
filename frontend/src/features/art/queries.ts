import { useQuery } from '@tanstack/react-query'
import { createArtPicturesApi } from '../../api/artPictures'

export const artPicturesApi = createArtPicturesApi()
export const artPictureKeys = {
  all: ['art-pictures'] as const,
  list: ['art-pictures', 'list'] as const,
  detail: (id: string) => ['art-pictures', 'detail', id] as const,
}

export function useArtPictures() {
  return useQuery({
    queryKey: artPictureKeys.list,
    queryFn: ({ signal }) => artPicturesApi.list(signal),
    retry: false,
    staleTime: 30_000,
  })
}

export function useArtPicture(id: string) {
  return useQuery({
    queryKey: artPictureKeys.detail(id),
    queryFn: ({ signal }) => artPicturesApi.get(id, signal),
    retry: false,
    staleTime: 30_000,
  })
}
