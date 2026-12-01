import { useRef } from 'react'
import { useI18n } from '../../i18n/context'
import { languages } from '../../schemas/elementSchema'

const names = ['English', 'Deutsch', 'Русский']

/** The tabs of a form that edits the same fields in three languages. */
export function LanguageSwitch({
  fields,
  active,
  flagged,
  onSelect,
}: {
  /** The fields with one tab panel per language, named `panel-<code>-<field>`. */
  fields: readonly string[]
  active: number
  flagged: (index: number) => boolean
  onSelect: (index: number) => void
}) {
  const { t } = useI18n()
  const tabs = useRef<Array<HTMLButtonElement | null>>([])
  const keys: Record<string, number> = {
    ArrowRight: (active + 1) % 3,
    ArrowLeft: (active + 2) % 3,
    Home: 0,
    End: 2,
  }
  return (
    <div
      role="tablist"
      aria-label={t.translationTabs}
      className="relative grid w-full grid-cols-3 rounded-full border border-line bg-canvas p-1 sm:w-auto"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-brand shadow transition-transform duration-200"
        style={{ transform: `translateX(${active * 100}%)` }}
      />
      {languages.map((code, index) => (
        <button
          key={code}
          ref={(node) => {
            tabs.current[index] = node
          }}
          id={`tab-${code}`}
          type="button"
          role="tab"
          aria-selected={active === index}
          aria-controls={fields
            .map((field) => `panel-${code}-${field}`)
            .join(' ')}
          tabIndex={active === index ? 0 : -1}
          className="relative z-10 rounded-full px-2 py-1.5 text-sm font-semibold transition-colors aria-selected:text-on-brand sm:px-4"
          onClick={() => onSelect(index)}
          onKeyDown={(event) => {
            const target = keys[event.key]
            if (target === undefined) return
            event.preventDefault()
            onSelect(target)
            tabs.current[target]?.focus()
          }}
        >
          <span lang={code.toLowerCase()}>{names[index]}</span>
          {flagged(index) && (
            <>
              {' '}
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block size-2 rounded-full bg-red-600 align-middle ring-2 ring-surface"
              />
              <span className="sr-only">— {t.hasErrors}</span>
            </>
          )}
        </button>
      ))}
    </div>
  )
}
