import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { BackIcon, EditIcon } from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  dockPrimaryClass,
  dockClass,
  pillButtonClass,
} from '../features/elements/formStyles'
import { InlineImage } from '../features/elements/InlineImage'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { SafeMarkdown } from '../features/elements/SafeMarkdown'
import { CareTable } from '../features/plants/CareTable'
import { byDay, today } from '../features/plants/list'
import {
  plantKeys,
  plantsApi,
  usePlant,
  usePlantCalendar,
} from '../features/plants/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { plantCalendarPath, plantPath, plantsPath } from '../utils/paths'

export function PlantPage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const { t, language } = useI18n()
  const client = useQueryClient()
  const query = usePlant(id)
  const calendar = usePlantCalendar()
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const plant = missing ? undefined : query.data
  const translation = plant?.translations.find(
    (entry) => entry.languageCode === contentLanguage,
  )
  const entries = byDay(calendar.data ?? []).filter(
    (entry) => entry.plantId === id,
  )
  const logWatering = useMutation({
    mutationFn: () =>
      plantsApi.addEntry(id, {
        kind: 'WATER',
        dueOn: today(),
        doneOn: today(),
      }),
    onSuccess: () => client.invalidateQueries({ queryKey: plantKeys.calendar }),
  })
  const suffix = params.size ? `?${params.toString()}` : ''
  const lang = contentLanguage.toLowerCase()
  const name = translation?.name ?? ''
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.plant}</h1>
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
        <p role="status" className="text-sm text-muted">
          {query.isPending
            ? t.plantLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.plantMissing
                : `${plant ? `${t.plantStale} ` : ''}${localizeApiError(query.error, language).message}`}
            </p>
            <button
              type="button"
              disabled={query.isFetching}
              onClick={() => void query.refetch()}
              className="mt-2 text-brand disabled:opacity-50"
            >
              {t.retry}
            </button>
          </div>
        )}
      </div>
      {plant && (
        <>
          <section
            aria-label={t.plantData}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <h2
              className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
              lang={lang}
            >
              {name}
            </h2>
            <div className="flex flex-wrap items-center gap-3 p-5 sm:px-6">
              <span className="rounded-full bg-dock px-3 py-1 text-sm font-bold text-dock-ink">
                {`${t.plantNo} ${plant.number}`}
              </span>
              {plant.latinName && (
                <span className="text-lg italic">{plant.latinName}</span>
              )}
            </div>
            {plant.imageNames.length > 0 && (
              <div className="flex flex-wrap justify-center gap-4 px-5 pb-5 sm:px-6">
                {plant.imageNames.map((image, index) => (
                  <InlineImage
                    key={`${image}-${index}`}
                    src={inlineImagePath(image)}
                    alt={`${name} ${index + 1}`}
                    className="inline-block max-w-full [&_img]:max-h-[60vh] [&_img]:w-auto [&_img]:max-w-full [&_img]:rounded-xl"
                  />
                ))}
              </div>
            )}
          </section>
          {[
            [t.plantPassport, translation?.passport],
            [t.plantCare, translation?.care],
          ].map(
            ([heading, text]) =>
              text && (
                <section
                  key={heading}
                  aria-label={heading}
                  className={`${cardClass} min-w-0 space-y-3`}
                >
                  <h2 className="text-2xl font-bold text-brand">{heading}</h2>
                  <div lang={lang}>
                    <SafeMarkdown>{text}</SafeMarkdown>
                  </div>
                </section>
              ),
          )}
          <section
            aria-label={t.careOfPlant}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-3 p-5 sm:px-6">
              <h2 className="mr-auto text-2xl font-bold text-brand">
                {t.careOfPlant}
              </h2>
              {canEdit && (
                <button
                  type="button"
                  disabled={logWatering.isPending}
                  className={pillButtonClass}
                  onClick={() => logWatering.mutate()}
                >
                  {t.careLogWatering}
                </button>
              )}
            </div>
            {logWatering.isError && (
              <p role="alert" className="px-5 pb-3 text-red-800 sm:px-6">
                {localizeApiError(logWatering.error, language).message}
              </p>
            )}
            {calendar.isPending && (
              <p role="status" className="px-5 pb-5 sm:px-6">
                {t.careLoading}
              </p>
            )}
            {calendar.data &&
              (entries.length === 0 ? (
                <p className="px-5 pb-5 sm:px-6">{t.careEmpty}</p>
              ) : (
                <CareTable
                  entries={entries}
                  contentLanguage={contentLanguage}
                  label={t.careOfPlant}
                  showPlant={false}
                />
              ))}
          </section>
        </>
      )}
      <div data-dock className={dockClass}>
        <Link
          to={`${plantsPath}${suffix}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.plantBack}
        </Link>
        <Link
          to={`${plantCalendarPath}${suffix}`}
          className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          {t.careCalendar}
        </Link>
        {plant && canEdit && (
          <Link
            to={`${plantPath(id, true)}${suffix}`}
            className={dockPrimaryClass}
          >
            <EditIcon />
            {t.plantEdit}
          </Link>
        )}
      </div>
    </div>
  )
}
