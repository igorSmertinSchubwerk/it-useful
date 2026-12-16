import { z } from 'zod'
import { createApiClient } from './client'
import { englishChapterSchema, englishWordSchema } from './contracts'
import type { EnglishWordRequest } from './contracts'

/** One chapter, only the fresh entries, or everything. */
export type EnglishSelection = { chapter: string } | { fresh: true } | null

export function createEnglishApi(client = createApiClient()) {
  const word = (id: string) => `/english-words/${encodeURIComponent(id)}`
  const query = (selection: EnglishSelection) =>
    selection === null
      ? ''
      : 'chapter' in selection
        ? `?chapter=${encodeURIComponent(selection.chapter)}`
        : '?fresh=true'
  return {
    chapters: (signal?: AbortSignal) =>
      client.request('/english-words/chapters', z.array(englishChapterSchema), {
        signal,
      }),
    list: (selection: EnglishSelection, signal?: AbortSignal) =>
      client.request(
        `/english-words${query(selection)}`,
        z.array(englishWordSchema),
        { signal },
      ),
    create: (body: EnglishWordRequest) =>
      client.request('/english-words', englishWordSchema, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    update: (id: string, body: EnglishWordRequest) =>
      client.request(word(id), englishWordSchema, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    markFresh: (id: string, fresh: boolean) =>
      client.request(`${word(id)}/fresh`, englishWordSchema, {
        method: 'PUT',
        body: JSON.stringify({ fresh }),
      }),
    remove: (id: string) =>
      client.request(word(id), z.undefined(), { method: 'DELETE' }),
  }
}
