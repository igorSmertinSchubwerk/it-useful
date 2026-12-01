import { z } from 'zod'
import { createApiClient } from '../../api/client'

const client = createApiClient()
const storedName =
  /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(?:jpg|png|webp)$/
const prefix = '/api/inline-images/'

/** The address of a stored image, as a text or a picture refers to it. */
export function inlineImagePath(name: string) {
  return prefix + name
}

/** Only images from the upload store load. Any other address stays text. */
export function isInlineImagePath(source: unknown): source is string {
  return (
    typeof source === 'string' &&
    source.startsWith(prefix) &&
    storedName.test(source.slice(prefix.length))
  )
}

/** Stores the image and returns the address a Markdown text refers to it by. */
export async function uploadInlineImage(file: File): Promise<string> {
  const body = new FormData()
  body.append('file', file)
  const stored = await client.request(
    '/inline-images',
    z.object({ name: z.string() }),
    { method: 'POST', body },
  )
  return prefix + stored.name
}
