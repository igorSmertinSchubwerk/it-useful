import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BackIcon } from '../components/icons'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import { cardClass, dockClass } from '../features/elements/formStyles'
import { parseContentLanguage } from '../features/elements/list'
import { CareTable } from '../features/plants/CareTable'
import { byDay } from '../features/plants/list'
import { usePlantCalendar } from '../features/plants/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { plantsPath } from '../utils/paths'

export function PlantCalendarPage() {
  const { t, language } = useI18n()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const query = usePlantCalendar()
  const [plantId, setPlantId] = useState('')
  const suffix = params.size ? `?${params.toString()}` : ''
  const entries = byDay(query.data ?? []).filter(
    (entry) => !plantId || entry.plantId === plantId,
  )
  // One option per plant, in number order, taken from the entries themselves.
  const plants = [
    ...new Map(
      [...(query.data ?? [])]
        .sort((a, b) => a.plantNumber - b.plantNumber)
        .map((entry) => [
          entry.plantId,
          `${t.plantNo} ${entry.plantNumber} ${entry.plantNames[contentLanguage] ?? ''}`,
        ]),
    ),
  ]
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.careCalendar}
          </h1>
          <ContentLanguageSwitch
            label={t.plantLanguage}
            value={contentLanguage}
            onChange={(code) =>
              setParams((previous) => {
                const next = new URLSearchParams(previous)
                next.set('language', code)
                return next
              })
            }
          />
        </div>
        <p className="mt-4 text-muted">{t.careCalendarNotice}</p>
      </div>
      <div className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex flex-wrap items-center gap-3 p-3 sm:px-5">
          <label htmlFor="care-plant" className="font-semibold">
            {t.carePlant}
          </label>
          <select
            id="care-plant"
            value={plantId}
            onChange={(event) => setPlantId(event.target.value)}
            className="min-w-0 rounded-full border border-line bg-surface px-3 py-1.5 text-sm"
          >
            <option value="">{t.careAllPlants}</option>
            {plants.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          <p role="status" className="ml-auto text-sm text-muted">
            {query.isPending ? t.careLoading : ''}
          </p>
        </div>
        {query.isError && (
          <p role="alert" className="border-t border-line p-5 text-red-800">
            {localizeApiError(query.error, language).message}
          </p>
        )}
        {query.data &&
          (entries.length === 0 ? (
            <p className="border-t border-line p-5">{t.careEmpty}</p>
          ) : (
            <div className="border-t border-line">
              <CareTable
                entries={entries}
                contentLanguage={contentLanguage}
                label={t.careCalendar}
                showPlant
              />
            </div>
          ))}
      </div>
      <div data-dock className={dockClass}>
        <Link
          to={`${plantsPath}${suffix}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.plantBack}
        </Link>
      </div>
    </div>
  )
}
