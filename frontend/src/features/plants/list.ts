import type {
  LanguageCode,
  PlantCareEntry,
  PlantListItem,
} from '../../api/contracts'

export const plantSortKeys = ['number', 'name', 'latinName'] as const
export type PlantSort = {
  key: (typeof plantSortKeys)[number]
  descending: boolean
}

/** The plants whose name, number or Latin name contains the search, ordered by one column, by number unless chosen. */
export function selectPlants(
  items: PlantListItem[],
  language: LanguageCode,
  search: string,
  sort: PlantSort = { key: 'number', descending: false },
) {
  const locale = language.toLowerCase()
  const needle = search.trim().toLocaleLowerCase(locale)
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true,
  })
  const text = (item: PlantListItem) =>
    (sort.key === 'name' ? item.names[language] : item.latinName) ?? ''
  const direction = sort.descending ? -1 : 1
  return items
    .filter((item) =>
      [item.names[language], String(item.number), item.latinName]
        .filter(Boolean)
        .some((value) => value!.toLocaleLowerCase(locale).includes(needle)),
    )
    .sort((a, b) => {
      if (sort.key === 'number') return (a.number - b.number) * direction
      // A plant without a Latin name stays last in either direction.
      if (!text(a) !== !text(b)) return text(a) ? -1 : 1
      return (
        collator.compare(text(a), text(b)) * direction || a.number - b.number
      )
    })
}

/** A day of the calendar as 01.12.2026, the form the plant passports use in every language. */
export function formatDay(isoDay: string) {
  const [year, month, day] = isoDay.split('-')
  return `${day}.${month}.${year}`
}

/** Today as the server stores a day, in the reader's time zone. */
export function today() {
  return new Date().toLocaleDateString('sv-SE')
}

/** Calendar entries by day, and by plant number within a day. */
export function byDay(entries: PlantCareEntry[]) {
  return [...entries].sort(
    (a, b) => a.dueOn.localeCompare(b.dueOn) || a.plantNumber - b.plantNumber,
  )
}
