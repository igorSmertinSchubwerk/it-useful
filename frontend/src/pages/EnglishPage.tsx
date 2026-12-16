import { Link } from 'react-router-dom'
import { formatCount } from '../features/dashboard/counts'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
} from '../features/elements/formStyles'
import { chapters, phrases } from '../features/english/list'
import {
  useEnglishChapters,
  useEnglishWords,
} from '../features/english/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { StarIcon } from '../components/icons'
import {
  englishChapterPath,
  englishFreshPath,
  englishLearnPath,
} from '../utils/paths'

export function EnglishPage() {
  const { t, language } = useI18n()
  const query = useEnglishChapters()
  const fresh = useEnglishWords({ fresh: true })
  const countOf = (chapter: string) =>
    query.data?.find((item) => item.chapter === chapter)?.count ?? 0
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.english}
        </h1>
        <p className="mt-4 text-muted">{t.englishNotice}</p>
      </div>
      {query.isPending && (
        <p role="status" className={cardClass}>
          {t.englishLoading}
        </p>
      )}
      {query.isError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-red-900"
        >
          <p>
            {query.data
              ? t.stale
              : localizeApiError(query.error, language).message}
          </p>
          <button
            type="button"
            disabled={query.isFetching}
            onClick={() => void query.refetch()}
            className="mt-2 text-brand"
          >
            {t.retry}
          </button>
        </div>
      )}
      <Link
        to={englishFreshPath}
        className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-line bg-surface px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
      >
        <span className="text-brand">
          <StarIcon filled />
        </span>
        <span className="text-xl font-extrabold text-brand">
          {t.englishSetFresh}
        </span>
        {fresh.data && (
          <span className="text-sm text-muted">
            {formatCount(
              language,
              fresh.data.filter((word) => word.fresh).length,
              {
                one: t.englishEntriesOne,
                few: t.englishEntriesFew,
                many: t.englishEntriesMany,
                other: t.englishEntriesOther,
              },
            )}
          </span>
        )}
      </Link>
      {query.data && (
        <ul
          aria-label={t.englishChapters}
          className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7"
        >
          {chapters.map((chapter) => (
            <li
              key={chapter}
              className={chapter === phrases ? 'col-span-2' : undefined}
            >
              <Link
                to={englishChapterPath(chapter)}
                className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-surface px-2 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
              >
                <span className="text-3xl font-extrabold text-brand">
                  {chapter === phrases ? t.englishPhrases : chapter}
                </span>
                <span className="mt-1 text-sm text-muted">
                  {formatCount(
                    language,
                    countOf(chapter),
                    chapter === phrases
                      ? {
                          one: t.englishPhrasesOne,
                          few: t.englishPhrasesFew,
                          many: t.englishPhrasesMany,
                          other: t.englishPhrasesOther,
                        }
                      : {
                          one: t.englishWordsOne,
                          few: t.englishWordsFew,
                          many: t.englishWordsMany,
                          other: t.englishWordsOther,
                        },
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <div data-dock className={dockClass}>
        <Link to={englishLearnPath} className={dockPrimaryClass}>
          {t.englishLearn}
        </Link>
      </div>
    </div>
  )
}
