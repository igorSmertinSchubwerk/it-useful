import { lazy, Suspense, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { cardClass } from '../features/elements/formStyles'
import {
  historyArticleKeys,
  historyArticlesApi,
} from '../features/history/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { historyPath } from '../utils/paths'

// The form carries the text editor, so it loads only when an article is written.
const HistoryArticleForm = lazy(() =>
  import('../features/history/HistoryArticleForm').then((module) => ({
    default: module.HistoryArticleForm,
  })),
)

function EditLoader({
  id,
  headerSlot,
}: {
  id: string
  headerSlot: HTMLElement | null
}) {
  const { t, language } = useI18n()
  // Separate edit snapshot: focus/reconnect refetches must not reset a draft.
  const query = useQuery({
    queryKey: [...historyArticleKeys.all, 'edit', id],
    queryFn: ({ signal }) => historyArticlesApi.get(id, signal),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
  if (query.isPending) return <p role="status">{t.historyArticleLoading}</p>
  if (query.isError)
    return (
      <div className={`${cardClass} space-y-4`}>
        <p role="alert">{localizeApiError(query.error, language).message}</p>
        <button
          type="button"
          onClick={() => void query.refetch()}
          className="text-brand"
        >
          {t.retry}
        </button>
        <Link to={historyPath} className="ml-4 text-brand">
          {t.historyBack}
        </Link>
      </div>
    )
  return (
    <HistoryArticleForm key={id} article={query.data} headerSlot={headerSlot} />
  )
}

export function HistoryEditorPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const { t } = useI18n()
  // The title stays mounted while the article loads, so it keeps the focus the
  // route change gave it. The form adds its language tabs to the slot beside it.
  const [headerSlot, setHeaderSlot] = useState<HTMLElement | null>(null)
  return (
    <div className="min-w-0 space-y-5">
      <div
        className={`${cardClass} flex flex-wrap items-center gap-x-4 gap-y-3`}
      >
        <h1 className="mr-auto text-3xl font-bold">
          {mode === 'create' ? t.historyNew : t.historyEdit}
        </h1>
        <div ref={setHeaderSlot} className="contents" />
      </div>
      <Suspense fallback={<p role="status">{t.historyArticleLoading}</p>}>
        {mode === 'create' ? (
          <HistoryArticleForm
            key={`new:${params.get('language') ?? 'EN'}`}
            headerSlot={headerSlot}
          />
        ) : (
          <EditLoader key={id} id={id} headerSlot={headerSlot} />
        )}
      </Suspense>
    </div>
  )
}
