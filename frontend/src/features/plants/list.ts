import type {
  LanguageCode,
  PlantCareEntry,
  PlantListItem,
} from '../../api/contracts'

/** The plants whose name, number or Latin name contains the search, by number. */
export function selectPlants(
  items: PlantListItem[],
  language: LanguageCode,
  search: string,
) {
  const locale = language.toLowerCase()
  const needle = search.trim().toLocaleLowerCase(locale)
  return items
    .filter((item) =>
      [item.names[language], String(item.number), item.latinName]
        .filter(Boolean)
        .some((text) => text!.toLocaleLowerCase(locale).includes(needle)),
    )
    .sort((a, b) => a.number - b.number)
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
