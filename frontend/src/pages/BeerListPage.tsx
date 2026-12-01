import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { BeerListItem } from '../api/contracts'
import { EditIcon, RefreshIcon, TrashIcon } from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import { DeleteBeerDialog } from '../features/beer/DeleteBeerDialog'
import { beerTitle, selectBeers } from '../features/beer/list'
import { useBeers } from '../features/beer/queries'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  deleteIconButtonClass,
  dockPrimaryClass,
  dockClass,
  editIconButtonClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { beerJoyPath, beerPath } from '../utils/paths'

export function BeerListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const suffix = params.size ? `?${params.toString()}` : ''
  const query = useBeers()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<BeerListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const titleOf = (item: BeerListItem) => beerTitle(item, contentLanguage)
  const items = selectBeers(query.data ?? [], contentLanguage, search)
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.beerJoy}
        </h1>
        <p className="mt-4 text-muted">{t.beersNotice}</p>
      </div>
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
      <div className="flex min-w-0 flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-3 shadow-sm sm:px-5">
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
        <input
          type="search"
          aria-label={t.beerSearch}
          placeholder={t.beerSearch}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-36 min-w-0 flex-1 rounded-full border border-line bg-surface px-3 py-1.5 text-sm sm:w-56 sm:flex-none"
        />
        <button
          type="button"
          aria-label={t.refresh}
          title={t.refresh}
          disabled={query.isFetching}
          className={iconButtonClass}
          onClick={() => void query.refetch()}
        >
          <RefreshIcon />
        </button>
        <p role="status" className="ml-auto text-sm text-muted">
          {deleted ? `${t.beerDeleted} ` : ''}
          {query.isPending ? (
            t.beersLoading
          ) : query.isFetching ? (
            t.refreshing
          ) : query.data ? (
            <>
              <span className="max-sm:sr-only">{t.results}: </span>
              {items.length}
              <span className="max-sm:hidden"> </span>/
              <span className="max-sm:hidden"> </span>
              {query.data.length}
            </>
          ) : (
            ''
          )}
        </p>
      </div>
      {query.data &&
        (query.data.length === 0 ? (
          <p className={cardClass}>{t.beersEmpty}</p>
        ) : items.length === 0 ? (
          <p className={cardClass}>{t.beersNoMatches}</p>
        ) : (
          <ul
            aria-label={t.beers}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {items.map((item) => (
              <li
                key={item.id}
                className="relative aspect-[3/4] min-w-0 overflow-hidden rounded-2xl bg-dock text-white shadow-sm transition-shadow focus-within:shadow-lg hover:shadow-lg"
              >
                {item.imageName ? (
                  <img
                    src={inlineImagePath(item.imageName)}
                    alt={titleOf(item)}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover"
                  />
                ) : (
                  <p className="absolute inset-x-0 top-1/3 text-center text-sm">
                    {t.beerNoImage}
                  </p>
                )}
                {/* Darkens the lower part of the image, so the name stays readable on any photo. */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-linear-to-t from-black/90 via-black/75 to-transparent p-3 pt-12 sm:p-4 sm:pt-14">
                  <h2
                    className="break-words text-base font-bold leading-snug sm:text-lg"
                    lang={contentLanguage.toLowerCase()}
                  >
                    {/* The link reaches above its dark band, so it covers the whole card. */}
                    <Link
                      to={`${beerPath(item.id)}${suffix}`}
                      className="after:absolute after:inset-0 after:-top-[100vh]"
                    >
                      {titleOf(item)}
                    </Link>
                  </h2>
                  <div className="flex items-center justify-between gap-2">
                    <p className="rounded-full bg-white px-3 py-1 text-sm font-bold text-black">
                      <span className="sr-only">
                        {t.beerRating}: {item.rating}
                      </span>
                      <span aria-hidden="true">★ {item.rating}</span>
                    </p>
                    {canEdit && (
                      <div className="relative z-10 flex gap-2">
                        <Link
                          to={`${beerPath(item.id, true)}${suffix}`}
                          aria-label={`${t.beerEdit}: ${titleOf(item)}`}
                          title={t.beerEdit}
                          className={`${editIconButtonClass} bg-surface`}
                        >
                          <EditIcon />
                        </Link>
                        <button
                          type="button"
                          aria-label={`${t.delete}: ${titleOf(item)}`}
                          title={t.delete}
                          className={`${deleteIconButtonClass} bg-surface`}
                          onClick={() => {
                            setDeleted(false)
                            setSelected(item)
                          }}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        ))}
      {canEdit && (
        <div data-dock className={dockClass}>
          <Link to={`${beerJoyPath}/new${suffix}`} className={dockPrimaryClass}>
            {t.beerNew}
          </Link>
        </div>
      )}
      {selected && (
        <DeleteBeerDialog
          beer={selected}
          title={titleOf(selected)}
          onCancel={() => setSelected(null)}
          onDeleted={() => {
            setSelected(null)
            setDeleted(true)
            heading.current?.focus()
          }}
        />
      )}
    </div>
  )
}
