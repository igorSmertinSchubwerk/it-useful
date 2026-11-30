import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { useElement } from '../features/elements/queries'
import { parseContentLanguage } from '../features/elements/list'
import { SafeMarkdown } from '../features/elements/SafeMarkdown'
import { DetailImage } from '../features/elements/DetailImage'
import { useCanEdit } from '../features/auth/context'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { definitionsPath, elementPath } from '../utils/paths'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import { BackIcon, EditIcon } from '../components/icons'

const cardSpaced = `${cardClass} space-y-3`

export function ElementDetailPage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const { t, language } = useI18n()
  const query = useElement(id)
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const element = missing ? undefined : query.data
  const translation = element?.translations.find(
    (entry) => entry.languageCode === contentLanguage,
  )
  const suffix = params.size ? `?${params.toString()}` : ''
  const images = [...(element?.images ?? [])].sort(
    (a, b) => a.displayOrder - b.displayOrder || a.id.localeCompare(b.id),
  )
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.detail}</h1>
          <div className="flex flex-wrap items-center gap-2">
            <ContentLanguageSwitch
              value={contentLanguage}
              onChange={(code) =>
                setParams((previous) => {
                  const next = new URLSearchParams(previous)
                  next.set('language', code)
                  return next
                })
              }
            />
            {element && canEdit && (
              <Link
                to={`${elementPath(id, true)}${suffix}`}
                aria-label={t.edit}
                title={t.edit}
                className={`${iconButtonClass} text-brand`}
              >
                <EditIcon />
              </Link>
            )}
          </div>
        </div>
        <p role="status" className="text-sm text-muted">
          {query.isPending
            ? t.detailLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.definitionMissing
                : `${element ? `${t.detailStale} ` : ''}${localizeApiError(query.error, language).message}`}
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
      {element && (
        <>
          <section
            aria-label={t.explanationHeading}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <h2
              className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
              lang={
                translation?.title.trim()
                  ? contentLanguage.toLowerCase()
                  : language
              }
            >
              {translation?.title.trim() || t.missingTitle}
            </h2>
            <div className="p-5 sm:p-6">
              {!translation && <p role="status">{t.translationMissing}</p>}
              {translation &&
                (translation.content.trim() ? (
                  <div lang={contentLanguage.toLowerCase()}>
                    <SafeMarkdown>{translation.content}</SafeMarkdown>
                  </div>
                ) : (
                  <p>{t.contentMissing}</p>
                ))}
            </div>
          </section>
          {translation?.examples?.trim() && (
            <section aria-labelledby="examples-heading" className={cardSpaced}>
              <h2 id="examples-heading" className="text-xl font-semibold">
                {t.examplesHeading}
              </h2>
              <div lang={contentLanguage.toLowerCase()}>
                <SafeMarkdown>{translation.examples}</SafeMarkdown>
              </div>
            </section>
          )}
          {images.length > 0 && (
            <section aria-labelledby="images-heading" className={cardSpaced}>
              <h2 id="images-heading" className="text-xl font-semibold">
                {t.imagesHeading}
              </h2>
              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                {images.map((image) => (
                  <DetailImage key={`${id}:${image.id}`} image={image} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
      <div data-dock className={dockClass}>
        <Link to={`${definitionsPath}${suffix}`} className={dockPrimaryClass}>
          <BackIcon />
          {t.back}
        </Link>
      </div>
    </div>
  )
}
