import { lazy, Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { cardClass } from '../features/elements/formStyles'
import { mdFileKeys, mdFilesApi } from '../features/mdFiles/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { mdRunnerPath } from '../utils/paths'

// The form carries the text editor, so it loads only when a file is written.
const MdFileForm = lazy(() =>
  import('../features/mdFiles/MdFileForm').then((module) => ({
    default: module.MdFileForm,
  })),
)

function EditLoader({ id }: { id: string }) {
  const { t, language } = useI18n()
  // Separate edit snapshot: focus/reconnect refetches must not reset a draft.
  const query = useQuery({
    queryKey: [...mdFileKeys.all, 'edit', id],
    queryFn: ({ signal }) => mdFilesApi.get(id, signal),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
  if (query.isPending) return <p role="status">{t.mdFileLoading}</p>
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
        <Link to={mdRunnerPath} className="ml-4 text-brand">
          {t.mdBack}
        </Link>
      </div>
    )
  return <MdFileForm key={id} file={query.data} />
}

export function MdFileEditorPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id = '' } = useParams()
  const { t } = useI18n()
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1 className="text-3xl font-bold">
          {mode === 'create' ? t.mdNew : t.mdEdit}
        </h1>
      </div>
      <Suspense fallback={<p role="status">{t.mdFileLoading}</p>}>
        {mode === 'create' ? <MdFileForm /> : <EditLoader key={id} id={id} />}
      </Suspense>
    </div>
  )
}
