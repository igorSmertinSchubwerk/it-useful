/**
 * A table column heading that sorts the table by its column. A first click
 * sorts ascending, a second one descending. A heading with a hidden label
 * shows only its arrow, a neutral one while another column sorts, and keeps
 * the label for screen readers.
 */
export function SortHeader({
  label,
  hideLabel = false,
  sorted,
  descending,
  onSort,
  className,
}: {
  label: string
  hideLabel?: boolean
  sorted: boolean
  descending: boolean
  onSort: () => void
  className: string
}) {
  return (
    <th
      scope="col"
      aria-sort={sorted ? (descending ? 'descending' : 'ascending') : 'none'}
      className={className}
    >
      <button
        type="button"
        className="inline-flex min-h-6 min-w-6 cursor-pointer items-center gap-1 font-bold hover:text-brand"
        onClick={onSort}
      >
        <span className={hideLabel ? 'sr-only' : undefined}>{label}</span>
        <span aria-hidden="true" className="w-3 text-xs">
          {sorted ? (descending ? '▼' : '▲') : hideLabel ? '↕' : ''}
        </span>
      </button>
    </th>
  )
}
