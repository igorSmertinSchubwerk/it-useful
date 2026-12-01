import type { BeerListItem, LanguageCode } from '../../api/contracts'

/** What a beer is called: its brand, then its name where it has one. */
export function beerTitle(
  beer: Pick<BeerListItem, 'brand' | 'names'>,
  language: LanguageCode,
) {
  const name = beer.names[language]
  return name ? `${beer.brand} ${name}` : beer.brand
}

/** The beers matching the search, in alphabetical order. */
export function selectBeers(
  items: BeerListItem[],
  language: LanguageCode,
  search: string,
) {
  const locale = language.toLowerCase()
  const needle = search.trim().toLocaleLowerCase(locale)
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true,
  })
  return items
    .filter((item) =>
      beerTitle(item, language).toLocaleLowerCase(locale).includes(needle),
    )
    .sort((a, b) =>
      collator.compare(beerTitle(a, language), beerTitle(b, language)),
    )
}
