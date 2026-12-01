import { lazy, Suspense, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { cardClass } from '../features/elements/formStyles'
import { beerKeys, beersApi } from '../features/beer/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { beerJoyPath } from '../utils/paths'

// The form loads only when a beer is written.
const BeerForm = lazy(() =>
  import('../features/beer/BeerForm').then((module) => ({
    default: module.BeerForm,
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
    queryKey: [...beerKeys.all, 'edit', id],
    queryFn: ({ signal }) => beersApi.get(id, signal),
    staleTime: 0,
    gcTime: 0,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  })
  if (query.isPending) return <p role="status">{t.beerLoading}</p>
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
        <Link to={beerJoyPath} className="ml-4 text-brand">
          {t.beerBack}
        </Link>
      </div>
    )
  return <BeerForm key={id} beer={query.data} headerSlot={headerSlot} />
}

export function BeerEditorPage({ mode }: { mode: 'create' | 'edit' }) {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const { t } = useI18n()
  // The title stays mounted while the beer loads, so it keeps the focus the
  // route change gave it. The form adds its language tabs to the slot beside it.
  const [headerSlot, setHeaderSlot] = useState<HTMLElement | null>(null)
  return (
    <div className="min-w-0 space-y-5">
      <div
        className={`${cardClass} flex flex-wrap items-center gap-x-4 gap-y-3`}
      >
        <h1 className="mr-auto text-3xl font-bold">
          {mode === 'create' ? t.beerNew : t.beerEdit}
        </h1>
        <div ref={setHeaderSlot} className="contents" />
      </div>
      <Suspense fallback={<p role="status">{t.beerLoading}</p>}>
        {mode === 'create' ? (
          <BeerForm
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
