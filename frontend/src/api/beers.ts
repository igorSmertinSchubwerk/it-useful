import { z } from 'zod'
import { createApiClient } from './client'
import { beerDetailSchema, beerListSchema } from './contracts'
import type { BeerWriteRequest } from './contracts'

export function createBeersApi(client = createApiClient()) {
  const beer = (id: string) => `/beers/${encodeURIComponent(id)}`
  return {
    list: (signal?: AbortSignal) =>
      client.request('/beers', z.array(beerListSchema), {
        signal,
      }),
    get: (id: string, signal?: AbortSignal) =>
      client.request(beer(id), beerDetailSchema, { signal }),
    create: (body: BeerWriteRequest) =>
      client.request('/beers', beerDetailSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: BeerWriteRequest) =>
      client.request(beer(id), beerDetailSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    remove: (id: string) =>
      client.request(beer(id), z.undefined(), { method: 'DELETE' }),
  }
}
