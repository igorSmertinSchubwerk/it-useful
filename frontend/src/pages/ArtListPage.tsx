import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { ArtPictureListItem } from '../api/contracts'
import { EditIcon, RefreshIcon, TrashIcon } from '../components/icons'
import { ViewSwitch } from '../components/ViewSwitch'
import { parseView } from '../utils/listView'
import type { ListView } from '../utils/listView'
import { useCanEdit } from '../features/auth/context'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
  deleteIconButtonClass,
  editIconButtonClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { DeleteArtPictureDialog } from '../features/art/DeleteArtPictureDialog'
import { selectPictures, sortKeys } from '../features/art/list'
import type { PictureSort } from '../features/art/list'
import { useArtPictures } from '../features/art/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { artPicturePath, artPath } from '../utils/paths'

const headClass =
  'sticky top-0 z-10 bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)] lg:top-40'

export function ArtListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const navigate = useNavigate()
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
  const query = useArtPictures()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<ArtPictureListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const [sort, setSort] = useState<PictureSort>({
    key: 'name',
    descending: false,
  })
  const locale = contentLanguage.toLowerCase()
  const nameOf = (item: ArtPictureListItem) => item.names[contentLanguage] ?? ''
  const items = selectPictures(query.data ?? [], contentLanguage, search, sort)
  const columnLabels = {
    name: t.artName,
    artist: t.artArtist,
    year: t.artYear,
    museum: t.artMuseum,
  }
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.art}
        </h1>
        <p className="mt-4 text-muted">{t.artNotice}</p>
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
      <div
        className={`min-w-0 rounded-2xl border border-line bg-surface shadow-sm ${view === 'gallery' ? 'lg:sticky lg:top-24 lg:z-20' : ''}`}
      >
        <div
          className={`flex flex-wrap items-center gap-2 ${view === 'table' ? 'rounded-t-2xl' : 'rounded-2xl'} bg-surface p-3 sm:px-5 lg:sticky lg:top-24 lg:z-10 lg:h-16`}
        >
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
          <ViewSwitch value={view} onChange={changeView} />
          <input
            type="search"
            aria-label={t.artSearch}
            placeholder={t.artSearch}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-36 min-w-0 flex-1 rounded-full border border-line bg-surface px-3 py-1.5 text-sm sm:w-52 sm:flex-none"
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
            {deleted ? `${t.artDeleted} ` : ''}
            {query.isPending ? (
              t.artLoading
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
            <p className="border-t border-line p-5">{t.artEmpty}</p>
          ) : items.length === 0 ? (
            <p className="border-t border-line p-5">{t.artNoMatches}</p>
          ) : view === 'table' ? (
            <div
              role="region"
              aria-label={t.artPictures}
              tabIndex={0}
              className="overflow-auto rounded-b-2xl border-t border-line max-lg:max-h-[70dvh] lg:overflow-visible"
            >
              <table className="w-full text-left max-lg:min-w-[680px]">
                <caption className="sr-only">{t.artPictures}</caption>
                <thead>
                  <tr>
                    {sortKeys.map((key) => {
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
                      className="cursor-pointer border-b border-line last:border-0 hover:bg-canvas"
                      onClick={(event) => {
                        if (!(event.target as Element).closest('a, button'))
                          void navigate(`${artPicturePath(item.id)}${suffix}`)
                      }}
                    >
                      <td className="max-w-md break-words px-4 py-4">
                        <Link
                          to={`${artPicturePath(item.id)}${suffix}`}
                          className="font-semibold text-brand"
                          lang={nameOf(item) ? locale : language}
                        >
                          {nameOf(item) || t.missingTitle}
                        </Link>
                      </td>
                      <td
                        className="max-w-xs break-words px-4 py-4"
                        lang={locale}
                      >
                        {item.artists[contentLanguage]}
                      </td>
                      <td className="px-4 py-4">{item.year}</td>
                      <td
                        className="max-w-xs break-words px-4 py-4"
                        lang={locale}
                      >
                        {item.museums[contentLanguage]}
                      </td>
                      {canEdit && (
                        <td className="w-px px-4 py-4">
                          <div className="flex gap-2">
                            <Link
                              to={`${artPicturePath(item.id, true)}${suffix}`}
                              aria-label={`${t.artEdit}: ${nameOf(item)}`}
                              title={t.artEdit}
                              className={editIconButtonClass}
                            >
                              <EditIcon />
                            </Link>
                            <button
                              type="button"
                              aria-label={`${t.delete}: ${nameOf(item)}`}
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
          ) : null)}
      </div>
      {query.data && view === 'gallery' && items.length > 0 && (
        <ul
          aria-label={t.artPictures}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-2xl bg-dock shadow-sm transition duration-300 focus-within:-translate-y-1 focus-within:shadow-xl hover:-translate-y-1 hover:shadow-xl has-[h2_a:focus-visible]:outline-3 has-[h2_a:focus-visible]:outline-offset-2 has-[h2_a:focus-visible]:outline-brand"
            >
              <img
                src={inlineImagePath(item.imageName)}
                alt={nameOf(item)}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <p className="absolute left-3 top-3 rounded-full bg-dock px-2.5 py-0.5 text-xs font-bold text-dock-ink shadow-sm">
                {item.year}
              </p>
              {canEdit && (
                <div className="absolute right-3 top-3 z-10 flex gap-2">
                  <Link
                    to={`${artPicturePath(item.id, true)}${suffix}`}
                    aria-label={`${t.artEdit}: ${nameOf(item)}`}
                    title={t.artEdit}
                    className={`${editIconButtonClass} bg-surface`}
                  >
                    <EditIcon />
                  </Link>
                  <button
                    type="button"
                    aria-label={`${t.delete}: ${nameOf(item)}`}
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
                  className="truncate font-bold"
                  lang={nameOf(item) ? locale : language}
                >
                  {/* The link reaches above its label, so it covers the whole picture. */}
                  <Link
                    to={`${artPicturePath(item.id)}${suffix}`}
                    className="after:absolute after:-inset-x-3 after:-bottom-3 after:-top-[100vh] focus-visible:outline-none"
                  >
                    {nameOf(item) || t.missingTitle}
                  </Link>
                </h2>
                <p className="truncate text-sm text-muted" lang={locale}>
                  {item.artists[contentLanguage]}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      {canEdit && (
        <div data-dock className={dockClass}>
          <Link to={`${artPath}/new${suffix}`} className={dockPrimaryClass}>
            {t.artNew}
          </Link>
        </div>
      )}
      {selected && (
        <DeleteArtPictureDialog
          picture={selected}
          title={nameOf(selected)}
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
