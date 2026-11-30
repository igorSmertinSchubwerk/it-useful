import type { ElementListItem } from '../../api/contracts'
import {
  elementSchema,
  languages,
  slugFromTitle,
} from '../../schemas/elementSchema'
import type { ElementFormValues } from '../../schemas/elementSchema'
import type { ImportedDefinition } from './importFile'
import { duplicateTitles } from './titles'

export type ImportPlan = {
  create: ElementFormValues[]
  /** English titles left out because a definition with that title exists. */
  skipped: string[]
  /** How many definitions miss a required title or explanation. */
  invalid: number
}

function asListItem(values: ElementFormValues): ElementListItem {
  const [en, de, ru] = values.translations
  return {
    id: `import:${en.title}`,
    slug: slugFromTitle(en.title),
    titles: { EN: en.title, DE: de.title, RU: ru.title },
    updatedAt: '',
  }
}

/** Sorts the definitions of an import file into new, already known and incomplete ones. */
export function planImport(
  definitions: ImportedDefinition[],
  existing: ElementListItem[],
): ImportPlan {
  const plan: ImportPlan = { create: [], skipped: [], invalid: 0 }
  let known = existing
  for (const definition of definitions) {
    const parsed = elementSchema.safeParse({
      translations: languages.map((languageCode) => ({
        languageCode,
        title: '',
        content: '',
        examples: '',
        ...definition[languageCode],
      })),
    })
    if (!parsed.success) plan.invalid++
    else if (duplicateTitles(parsed.data, known).length)
      plan.skipped.push(parsed.data.translations[0].title)
    else {
      plan.create.push(parsed.data)
      known = [...known, asListItem(parsed.data)]
    }
  }
  return plan
}
