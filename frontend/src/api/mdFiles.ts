import { z } from 'zod'
import { createApiClient } from './client'
import { mdFileDetailSchema, mdFileListSchema } from './contracts'
import type { MdFileWriteRequest } from './contracts'

export function createMdFilesApi(client = createApiClient()) {
  const file = (id: string) => `/md-files/${encodeURIComponent(id)}`
  return {
    list: (signal?: AbortSignal) =>
      client.request('/md-files', z.array(mdFileListSchema), { signal }),
    get: (id: string, signal?: AbortSignal) =>
      client.request(file(id), mdFileDetailSchema, { signal }),
    create: (body: MdFileWriteRequest) =>
      client.request('/md-files', mdFileDetailSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: MdFileWriteRequest) =>
      client.request(file(id), mdFileDetailSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    remove: (id: string) =>
      client.request(file(id), z.undefined(), { method: 'DELETE' }),
  }
}
