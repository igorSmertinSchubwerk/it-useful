import { useI18n } from '../i18n/context'
import type { ListView } from '../utils/listView'

/** Switches a list between its gallery and its table, in the style of the language switch. */
export function ViewSwitch({
  value,
  onChange,
}: {
  value: ListView
  onChange: (view: ListView) => void
}) {
  const { t } = useI18n()
  const labels: Record<ListView, string> = {
    gallery: t.viewGallery,
    table: t.viewTable,
  }
  return (
    <div
      role="radiogroup"
      aria-label={t.view}
      className="inline-flex shrink-0 rounded-full border border-line bg-canvas p-1"
    >
      {(Object.keys(labels) as ListView[]).map((view) => (
        <label
          key={view}
          className="relative cursor-pointer rounded-full px-3 py-1 text-sm font-semibold transition-colors has-checked:bg-brand has-checked:text-on-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
        >
          <input
            type="radio"
            name="list-view"
            value={view}
            checked={value === view}
            onChange={() => onChange(view)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {labels[view]}
        </label>
      ))}
    </div>
  )
}
