import type { LanguageCode } from '../../api/contracts'
import { languages } from '../../schemas/elementSchema'

type Field = 'title' | 'content' | 'examples'
export type ImportedDefinition = Partial<
  Record<LanguageCode, Partial<Record<Field, string>>>
>
// The file says "explanation", as the form does. The API calls it "content".
const fileKeys = {
  title: 'title',
  explanation: 'content',
  examples: 'examples',
}
type FileKey = keyof typeof fileKeys
type Entry = [language: string, key: string, value: unknown]

export const maxImportBytes = 5 * 1024 * 1024

function fromObject(data: unknown): Entry[] {
  if (typeof data !== 'object' || data === null) return []
  return Object.entries(data).flatMap(([language, fields]) =>
    typeof fields === 'object' && fields !== null
      ? Object.entries(fields).map(([key, value]): Entry => [
          language,
          key,
          value,
        ])
      : [],
  )
}

function fromJson(text: string): Entry[][] {
  const data: unknown = JSON.parse(text)
  return (Array.isArray(data) ? data : [data]).map(fromObject)
}

function fromElement(definition: Element): Entry[] {
  return [...definition.children].flatMap((language) =>
    [...language.children].map((field): Entry => [
      language.tagName,
      field.tagName,
      field.textContent.trim(),
    ]),
  )
}

function fromXml(text: string): Entry[][] {
  const root = new DOMParser().parseFromString(text, 'application/xml')
  if (root.querySelector('parsererror')) return []
  const top = root.documentElement
  return (top.tagName === 'definitions' ? [...top.children] : [top]).map(
    fromElement,
  )
}

function fromKeyLines(text: string): Entry[] {
  const parts = text.split(/^\[(\w+)\.(\w+)\][ \t]*$/m)
  const entries: Entry[] = []
  for (let index = 1; index < parts.length; index += 3)
    entries.push([parts[index], parts[index + 1], parts[index + 2].trim()])
  return entries
}

function fromKeyBlocks(text: string): Entry[][] {
  return text.split(/^\[definition\][ \t]*$/m).map(fromKeyLines)
}

const readers: Record<string, (text: string) => Entry[][]> = {
  json: fromJson,
  xml: fromXml,
  txt: fromKeyBlocks,
  md: fromKeyBlocks,
}

function toDefinition(entries: Entry[]): ImportedDefinition {
  const result: ImportedDefinition = {}
  for (const [language, key, value] of entries) {
    const code = languages.find((item) => item === language.toUpperCase())
    if (!code || !Object.hasOwn(fileKeys, key) || typeof value !== 'string')
      continue
    result[code] = { ...result[code], [fileKeys[key as FileKey]]: value }
  }
  return result
}

/**
 * Reads every definition from an uploaded file.
 * Returns nothing when the file type is unknown, the file is malformed,
 * or it holds none of the documented keys.
 */
export function parseDefinitionsFile(
  name: string,
  text: string,
): ImportedDefinition[] | undefined {
  const read = readers[name.split('.').pop()!.toLowerCase()]
  if (!read) return
  let blocks: Entry[][]
  try {
    blocks = read(text)
  } catch {
    return
  }
  const result = blocks
    .map(toDefinition)
    .filter((definition) => Object.keys(definition).length)
  return result.length ? result : undefined
}

/** Reads a file that holds exactly one definition. */
export function parseDefinitionFile(
  name: string,
  text: string,
): ImportedDefinition | undefined {
  const all = parseDefinitionsFile(name, text)
  return all?.length === 1 ? all[0] : undefined
}
