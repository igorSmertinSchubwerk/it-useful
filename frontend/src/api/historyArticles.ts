import { z } from 'zod'
import { createApiClient } from './client'
import {
  historyArticleDetailSchema,
  historyArticleListSchema,
} from './contracts'
import type { HistoryArticleWriteRequest } from './contracts'

export function createHistoryArticlesApi(client = createApiClient()) {
  const article = (id: string) => `/history-articles/${encodeURIComponent(id)}`
  return {
    list: (signal?: AbortSignal) =>
      client.request('/history-articles', z.array(historyArticleListSchema), {
        signal,
      }),
    get: (id: string, signal?: AbortSignal) =>
      client.request(article(id), historyArticleDetailSchema, { signal }),
    create: (body: HistoryArticleWriteRequest) =>
      client.request('/history-articles', historyArticleDetailSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: HistoryArticleWriteRequest) =>
      client.request(article(id), historyArticleDetailSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    remove: (id: string) =>
      client.request(article(id), z.undefined(), { method: 'DELETE' }),
  }
}
