import { z } from 'zod'
import { createApiClient } from './client'
import { artPictureDetailSchema, artPictureListSchema } from './contracts'
import type { ArtPictureWriteRequest } from './contracts'

export function createArtPicturesApi(client = createApiClient()) {
  const picture = (id: string) => `/art-pictures/${encodeURIComponent(id)}`
  return {
    list: (signal?: AbortSignal) =>
      client.request('/art-pictures', z.array(artPictureListSchema), {
        signal,
      }),
    get: (id: string, signal?: AbortSignal) =>
      client.request(picture(id), artPictureDetailSchema, { signal }),
    create: (body: ArtPictureWriteRequest) =>
      client.request('/art-pictures', artPictureDetailSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: ArtPictureWriteRequest) =>
      client.request(picture(id), artPictureDetailSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    remove: (id: string) =>
      client.request(picture(id), z.undefined(), { method: 'DELETE' }),
  }
}
