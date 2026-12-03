import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { BeerListItem } from '../api/contracts'
import { EditIcon, RefreshIcon, TrashIcon } from '../components/icons'
import { ViewSwitch } from '../components/ViewSwitch'
import { parseView } from '../utils/listView'
import type { ListView } from '../utils/listView'
import { useCanEdit } from '../features/auth/context'
import { DeleteBeerDialog } from '../features/beer/DeleteBeerDialog'
import { beerSortKeys, beerTitle, selectBeers } from '../features/beer/list'
import type { BeerSort } from '../features/beer/list'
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

const headClass =
  'whitespace-nowrap bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)]'

export function BeerListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const view = parseView(params.get('view'))
  const changeView = (next: ListView) =>
    setParams((previous) => {
      const params = new URLSearchParams(previous)
      if (next === 'table') params.set('view', next)
      else params.delete('view')
      return params
    })
  const suffix = params.size ? `?${params.toString()}` : ''
  const query = useBeers()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<BeerListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const [sort, setSort] = useState<BeerSort>({ key: 'name', descending: false })
  const heading = useRef<HTMLHeadingElement>(null)
  const titleOf = (item: BeerListItem) => beerTitle(item, contentLanguage)
  const items = selectBeers(query.data ?? [], contentLanguage, search, sort)
  const lang = contentLanguage.toLowerCase()
  const columnLabels = {
    name: t.beerName,
    origin: t.beerOrigin,
    kind: t.beerKind,
    strength: t.beerStrength,
    rating: t.beerRating,
  }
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
        <ViewSwitch value={view} onChange={changeView} />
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
        ) : view === 'table' ? (
          <div className="min-w-0 overflow-auto rounded-2xl border border-line bg-surface shadow-sm">
            {/* Words wrap between, never inside, so a narrow screen scrolls the table instead. */}
            <table className="w-full [overflow-wrap:normal] text-left max-md:min-w-[640px]">
              <caption className="sr-only">{t.beers}</caption>
              <thead>
                <tr>
                  {beerSortKeys.map((key) => {
                    const sorted = sort.key === key
                    return (
                      <th
                        key={key}
                        scope="col"
                        aria-sort={
                          sorted
                            ? sort.descending
                              ? 'descending'
                              : 'ascending'
                            : 'none'
                        }
                        className={headClass}
                      >
                        <button
                          type="button"
                          className="inline-flex cursor-pointer items-center gap-1 font-bold hover:text-brand"
                          onClick={() =>
                            setSort({
                              key,
                              descending: sorted && !sort.descending,
                            })
                          }
                        >
                          {columnLabels[key]}
                          <span aria-hidden="true" className="w-3 text-xs">
                            {sorted ? (sort.descending ? '▼' : '▲') : ''}
                          </span>
                        </button>
                      </th>
                    )
                  })}
                  {canEdit && (
                    <th scope="col" className={`${headClass} w-px`}>
                      {t.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-line last:border-0 hover:bg-canvas"
                  >
                    <td className="break-words px-4 py-3">
                      <Link
                        to={`${beerPath(item.id)}${suffix}`}
                        className="font-semibold text-brand"
                        lang={contentLanguage.toLowerCase()}
                      >
                        {titleOf(item)}
                      </Link>
                    </td>
                    <td className="px-4 py-3" lang={lang}>
                      {item.origins[contentLanguage]}
                    </td>
                    <td className="px-4 py-3" lang={lang}>
                      {item.kinds[contentLanguage]}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      {item.strength} %
                    </td>
                    <td className="px-4 py-3">{item.rating}</td>
                    {canEdit && (
                      <td className="w-px px-4 py-3">
                        <div className="flex gap-2">
                          <Link
                            to={`${beerPath(item.id, true)}${suffix}`}
                            aria-label={`${t.beerEdit}: ${titleOf(item)}`}
                            title={t.beerEdit}
                            className={editIconButtonClass}
                          >
                            <EditIcon />
                          </Link>
                          <button
                            type="button"
                            aria-label={`${t.delete}: ${titleOf(item)}`}
                            title={t.delete}
                            className={deleteIconButtonClass}
                            onClick={() => {
                              setDeleted(false)
                              setSelected(item)
                            }}
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ul
            aria-label={t.beers}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            {items.map((item) => (
              <li
                key={item.id}
                className="group relative aspect-[3/4] min-w-0 overflow-hidden rounded-2xl bg-dock text-dock-ink shadow-sm transition duration-300 focus-within:-translate-y-1 focus-within:shadow-xl hover:-translate-y-1 hover:shadow-xl has-[h2_a:focus-visible]:outline-3 has-[h2_a:focus-visible]:outline-offset-2 has-[h2_a:focus-visible]:outline-brand"
              >
                {item.imageName ? (
                  <img
                    src={inlineImagePath(item.imageName)}
                    alt={titleOf(item)}
                    loading="lazy"
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <p className="absolute inset-x-0 top-1/3 text-center text-sm">
                    {t.beerNoImage}
                  </p>
                )}
                <p className="absolute left-3 top-3 rounded-full bg-dock px-2.5 py-0.5 text-xs font-bold text-dock-ink shadow-sm">
                  <span className="sr-only">
                    {t.beerRating}: {item.rating}
                  </span>
                  <span aria-hidden="true">★ {item.rating}</span>
                </p>
                {canEdit && (
                  <div className="absolute right-3 top-3 z-10 flex gap-2">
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
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-surface/95 px-3.5 py-2.5 text-ink shadow-md backdrop-blur-sm">
                  <h2
                    className="line-clamp-2 break-words font-bold leading-snug"
                    lang={contentLanguage.toLowerCase()}
                  >
                    {/* The link reaches above its label, so it covers the whole card. */}
                    <Link
                      to={`${beerPath(item.id)}${suffix}`}
                      className="after:absolute after:-inset-x-3 after:-bottom-3 after:-top-[100vh] focus-visible:outline-none"
                    >
                      {titleOf(item)}
                    </Link>
                  </h2>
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
