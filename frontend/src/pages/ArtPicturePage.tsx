import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { BackIcon, EditIcon } from '../components/icons'
import { useArtPicture } from '../features/art/queries'
import { useCanEdit } from '../features/auth/context'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  cardLabelClass,
  dockClass,
  dockPrimaryClass,
} from '../features/elements/formStyles'
import { InlineImage } from '../features/elements/InlineImage'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { SafeMarkdown } from '../features/elements/SafeMarkdown'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { artPath, artPicturePath } from '../utils/paths'

export function ArtPicturePage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const { t, language } = useI18n()
  const query = useArtPicture(id)
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const picture = missing ? undefined : query.data
  const translation = picture?.translations.find(
    (entry) => entry.languageCode === contentLanguage,
  )
  const suffix = params.size ? `?${params.toString()}` : ''
  const lang = contentLanguage.toLowerCase()
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.artPicture}</h1>
          <ContentLanguageSwitch
            label={t.artLanguage}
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
            ? t.artPictureLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.artMissing
                : `${picture ? `${t.artStale} ` : ''}${localizeApiError(query.error, language).message}`}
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
      {picture && (
        <>
          <section
            aria-label={t.artMainInfo}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <h2
              className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
              lang={translation ? lang : language}
            >
              {translation?.name ?? t.missingTitle}
            </h2>
            <dl className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <dt className={cardLabelClass}>{t.artArtist}</dt>
                <dd className="mt-1 text-lg" lang={lang}>
                  {translation?.artistCountry
                    ? `${translation.artist} (${translation.artistCountry})`
                    : translation?.artist}
                </dd>
              </div>
              {translation?.museum && (
                <div>
                  <dt className={cardLabelClass}>{t.artMuseum}</dt>
                  <dd className="mt-1 text-lg" lang={lang}>
                    {translation.museum}
                  </dd>
                </div>
              )}
              <div>
                <dt className={cardLabelClass}>{t.artYear}</dt>
                <dd className="mt-1 text-lg">{picture.year}</dd>
              </div>
            </dl>
          </section>
          <section
            aria-label={t.artImage}
            className={`${cardClass} text-center`}
          >
            <InlineImage
              src={inlineImagePath(picture.imageName)}
              alt={translation?.name ?? ''}
              className="inline-block max-w-full [&_img]:max-h-[70vh] [&_img]:w-auto [&_img]:max-w-full"
            />
          </section>
          {translation?.info?.trim() && (
            <section
              aria-labelledby="art-info"
              className={`${cardClass} space-y-3`}
            >
              <h2 id="art-info" className="text-xl font-semibold">
                {t.artInfo}
              </h2>
              <div lang={lang}>
                <SafeMarkdown>{translation.info}</SafeMarkdown>
              </div>
            </section>
          )}
        </>
      )}
      <div data-dock className={dockClass}>
        <Link
          to={`${artPath}${suffix}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.artBack}
        </Link>
        {picture && canEdit && (
          <Link
            to={`${artPicturePath(id, true)}${suffix}`}
            className={dockPrimaryClass}
          >
            <EditIcon />
            {t.artEdit}
          </Link>
        )}
      </div>
    </div>
  )
}
