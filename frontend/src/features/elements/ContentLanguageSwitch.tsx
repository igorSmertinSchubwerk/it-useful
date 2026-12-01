import type { LanguageCode } from '../../api/contracts'
import { useI18n } from '../../i18n/context'

const names: Record<LanguageCode, string> = {
  EN: 'English',
  DE: 'Deutsch',
  RU: 'Русский',
}

export function ContentLanguageSwitch({
  value,
  onChange,
  label,
}: {
  value: LanguageCode
  /** What the switch changes, when it is not the language of a definition. */
  label?: string
  onChange: (code: LanguageCode) => void
}) {
  const { t } = useI18n()
  return (
    <div
      role="radiogroup"
      aria-label={label ?? t.contentLanguage}
      className="inline-flex shrink-0 rounded-full border border-line bg-canvas p-1"
    >
      {(Object.keys(names) as LanguageCode[]).map((code) => (
        <label
          key={code}
          title={names[code]}
          className="relative cursor-pointer rounded-full px-3 py-1 text-sm font-semibold transition-colors has-checked:bg-brand has-checked:text-on-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
        >
          <input
            type="radio"
            name="content-language"
            value={code}
            checked={value === code}
            onChange={() => onChange(code)}
            className="absolute inset-0 cursor-pointer opacity-0"
          />
          {code}
        </label>
      ))}
    </div>
  )
}
