/** A table ordered by its text column or by its date column. */
export type TextOrDateSort = { key: 'text' | 'updated'; descending: boolean }

/**
 * The items ordered by the chosen column, ties by text and then id, so the order never jumps.
 * An item without text in the chosen language stays last in either direction.
 */
export function sortByTextOrDate<T extends { id: string; updatedAt: string }>(
  items: T[],
  text: (item: T) => string,
  sort: TextOrDateSort,
  locale: string,
) {
  const collator = new Intl.Collator(locale, {
    sensitivity: 'base',
    numeric: true,
  })
  const direction = sort.descending ? -1 : 1
  // Timestamps differ in their fraction digits, so they compare as times, not as text.
  const time = (item: T) => Date.parse(item.updatedAt) || 0
  return [...items].sort((a, b) => {
    if (sort.key === 'text' && !text(a) !== !text(b)) return text(a) ? -1 : 1
    return (
      (sort.key === 'updated'
        ? time(a) - time(b)
        : collator.compare(text(a), text(b))) * direction ||
      collator.compare(text(a), text(b)) ||
      a.id.localeCompare(b.id)
    )
  })
}
