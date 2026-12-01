import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { BackIcon, EditIcon } from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import { useBeer } from '../features/beer/queries'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  cardLabelClass,
  dockPrimaryClass,
  dockClass,
} from '../features/elements/formStyles'
import { InlineImage } from '../features/elements/InlineImage'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { beerJoyPath, beerPath } from '../utils/paths'

export function BeerPage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const { t, language } = useI18n()
  const query = useBeer(id)
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const beer = missing ? undefined : query.data
  const translation = beer?.translations.find(
    (entry) => entry.languageCode === contentLanguage,
  )
  const suffix = params.size ? `?${params.toString()}` : ''
  const lang = contentLanguage.toLowerCase()
  const title = beer
    ? [beer.brand, translation?.name].filter(Boolean).join(' ')
    : ''
  const translated: [string, string | undefined][] = [
    [t.beerSort, translation?.sort],
    [t.beerKind, translation?.kind],
    [t.beerOrigin, translation?.origin],
    [t.beerBrewed, translation?.brewed],
  ]
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.beer}</h1>
          <ContentLanguageSwitch
            label={t.beerLanguage}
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
            ? t.beerLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.beerMissing
                : `${beer ? `${t.beerStale} ` : ''}${localizeApiError(query.error, language).message}`}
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
      {beer && (
        <>
          {beer.imageNames.length > 0 && (
            <section
              aria-label={t.beerImages}
              className={`${cardClass} flex flex-wrap justify-center gap-4`}
            >
              {beer.imageNames.map((name, index) => (
                <InlineImage
                  key={`${name}-${index}`}
                  src={inlineImagePath(name)}
                  alt={`${title} ${index + 1}`}
                  className="inline-block max-w-full [&_img]:max-h-[60vh] [&_img]:w-auto [&_img]:max-w-full"
                />
              ))}
            </section>
          )}
          <section
            aria-label={t.beerData}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <h2
              className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
              lang={lang}
            >
              {title}
            </h2>
            <dl className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
              {translated.map(([label, value]) => (
                <div key={label}>
                  <dt className={cardLabelClass}>{label}</dt>
                  <dd className="mt-1 text-lg" lang={lang}>
                    {value}
                  </dd>
                </div>
              ))}
              <div>
                <dt className={cardLabelClass}>{t.beerStrength}</dt>
                <dd className="mt-1 text-lg">{beer.strength} %</dd>
              </div>
              <div>
                <dt className={cardLabelClass}>{t.beerSugarFree}</dt>
                <dd className="mt-1 text-lg">
                  {beer.sugarFree ? t.beerYes : t.beerNo}
                </dd>
              </div>
              <div>
                <dt className={cardLabelClass}>{t.beerRating}</dt>
                <dd className="mt-1 text-lg font-bold">{beer.rating} / 10</dd>
              </div>
            </dl>
          </section>
        </>
      )}
      <div data-dock className={dockClass}>
        <Link
          to={`${beerJoyPath}${suffix}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.beerBack}
        </Link>
        {beer && canEdit && (
          <Link
            to={`${beerPath(id, true)}${suffix}`}
            className={dockPrimaryClass}
          >
            <EditIcon />
            {t.beerEdit}
          </Link>
        )}
      </div>
    </div>
  )
}
