import type { ArtPictureListItem, LanguageCode } from '../../api/contracts'

export const sortKeys = ['name', 'artist', 'year', 'museum'] as const
export type PictureSort = {
  key: (typeof sortKeys)[number]
  descending: boolean
}

/** A year is free text, so its first number is what it sorts by. */
function yearNumber(year: string) {
  const digits = /\d+/.exec(year)
  return digits ? Number(digits[0]) : undefined
}

/** The pictures matching the search, ordered by one column of the table. */
export function selectPictures(
  items: ArtPictureListItem[],
  language: LanguageCode,
  search: string,
  sort: PictureSort,
) {
  const locale = language.toLowerCase()
  const needle = search.trim().toLocaleLowerCase(locale)
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true,
  })
  const text = (item: ArtPictureListItem, key: PictureSort['key']) =>
    key === 'year'
      ? item.year
      : ({ name: item.names, artist: item.artists, museum: item.museums }[key][
          language
        ] ?? '')
  const direction = sort.descending ? -1 : 1
  return items
    .filter((item) =>
      sortKeys.some((key) =>
        text(item, key).toLocaleLowerCase(locale).includes(needle),
      ),
    )
    .sort((a, b) => {
      if (sort.key === 'year') {
        const [left, right] = [yearNumber(a.year), yearNumber(b.year)]
        // A year without a number stays last in either direction.
        if ((left === undefined) !== (right === undefined))
          return left === undefined ? 1 : -1
        if (left !== right) return ((left ?? 0) - (right ?? 0)) * direction
      }
      return (
        collator.compare(text(a, sort.key), text(b, sort.key)) * direction ||
        collator.compare(text(a, 'name'), text(b, 'name')) ||
        a.id.localeCompare(b.id)
      )
    })
}
