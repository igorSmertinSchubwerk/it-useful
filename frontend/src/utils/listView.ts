export type ListView = 'gallery' | 'table'

/** The view named in the page link. A list opens as a gallery unless the link asks for the table. */
export function parseView(value: string | null): ListView {
  return value === 'table' ? 'table' : 'gallery'
}
