import type { BeerListItem, LanguageCode } from '../../api/contracts'

/** What a beer is called: its brand, then its name where it has one. */
export function beerTitle(
  beer: Pick<BeerListItem, 'brand' | 'names'>,
  language: LanguageCode,
) {
  const name = beer.names[language]
  return name ? `${beer.brand} ${name}` : beer.brand
}

export const beerSortKeys = [
  'name',
  'origin',
  'kind',
  'strength',
  'rating',
] as const
export type BeerSort = {
  key: (typeof beerSortKeys)[number]
  descending: boolean
}

/** The beers matching the search, ordered by one column of the table, by name unless chosen. */
export function selectBeers(
  items: BeerListItem[],
  language: LanguageCode,
  search: string,
  sort: BeerSort = { key: 'name', descending: false },
) {
  const locale = language.toLowerCase()
  const needle = search.trim().toLocaleLowerCase(locale)
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true,
  })
  const title = (item: BeerListItem) => beerTitle(item, language)
  const text = (item: BeerListItem) =>
    sort.key === 'origin'
      ? (item.origins[language] ?? '')
      : sort.key === 'kind'
        ? (item.kinds[language] ?? '')
        : title(item)
  const direction = sort.descending ? -1 : 1
  return items
    .filter((item) => title(item).toLocaleLowerCase(locale).includes(needle))
    .sort(
      (a, b) =>
        (sort.key === 'strength' || sort.key === 'rating'
          ? a[sort.key] - b[sort.key]
          : collator.compare(text(a), text(b))) * direction ||
        collator.compare(title(a), title(b)),
    )
}
