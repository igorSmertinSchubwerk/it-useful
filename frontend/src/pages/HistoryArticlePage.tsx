import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { BackIcon, EditIcon } from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
} from '../features/elements/formStyles'
import { parseContentLanguage } from '../features/elements/list'
import { SafeMarkdown } from '../features/elements/SafeMarkdown'
import { useHistoryArticle } from '../features/history/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { historyArticlePath, historyPath } from '../utils/paths'

export function HistoryArticlePage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const { t, language } = useI18n()
  const query = useHistoryArticle(id)
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const article = missing ? undefined : query.data
  const translation = article?.translations.find(
    (entry) => entry.languageCode === contentLanguage,
  )
  const suffix = params.size ? `?${params.toString()}` : ''
  const lang = contentLanguage.toLowerCase()
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.historyArticle}</h1>
          <ContentLanguageSwitch
            label={t.historyLanguage}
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
            ? t.historyArticleLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.historyMissing
                : `${article ? `${t.historyStale} ` : ''}${localizeApiError(query.error, language).message}`}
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
      {article && (
        <>
          <section
            aria-label={t.historyInfo}
            className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
          >
            <h2
              className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
              lang={translation ? lang : language}
            >
              {translation?.title ?? t.missingTitle}
            </h2>
            <div className="p-5 sm:p-6">
              {translation?.info?.trim() ? (
                <div lang={lang}>
                  <SafeMarkdown>{translation.info}</SafeMarkdown>
                </div>
              ) : (
                <p>{t.historyInfoMissing}</p>
              )}
            </div>
          </section>
          {translation?.description?.trim() && (
            <section
              aria-labelledby="history-description"
              className={`${cardClass} space-y-3`}
            >
              <h2 id="history-description" className="text-xl font-semibold">
                {t.historyDescription}
              </h2>
              <div lang={lang}>
                <SafeMarkdown>{translation.description}</SafeMarkdown>
              </div>
            </section>
          )}
        </>
      )}
      <div data-dock className={dockClass}>
        <Link
          to={`${historyPath}${suffix}`}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.historyBack}
        </Link>
        {article && canEdit && (
          <Link
            to={`${historyArticlePath(id, true)}${suffix}`}
            className={dockPrimaryClass}
          >
            <EditIcon />
            {t.historyEdit}
          </Link>
        )}
      </div>
    </div>
  )
}
