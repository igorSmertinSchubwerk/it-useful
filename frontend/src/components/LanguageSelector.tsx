import { useI18n } from '../i18n/context'
import type { UiLanguage } from '../i18n/messages'
import { HeaderMenu } from './HeaderMenu'
import { LanguageIcon } from './icons'

const languages: { value: UiLanguage; name: string }[] = [
  { value: 'en', name: 'English' },
  { value: 'de', name: 'Deutsch' },
  { value: 'ru', name: 'Русский' },
]

export function LanguageMenu() {
  const { language, setLanguage, t } = useI18n()
  return (
    <HeaderMenu label={t.uiLanguage} icon={<LanguageIcon />}>
      <ul className="grid gap-1">
        {languages.map(({ value, name }) => (
          <li key={value}>
            <button
              type="button"
              lang={value}
              aria-pressed={language === value}
              className="w-full rounded px-3 py-2 text-left hover:bg-canvas aria-pressed:font-bold"
              onClick={() => setLanguage(value)}
            >
              {name}
            </button>
          </li>
        ))}
      </ul>
    </HeaderMenu>
  )
}
