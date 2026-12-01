import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { ArtPictureListItem } from '../api/contracts'
import { EditIcon, RefreshIcon, TrashIcon } from '../components/icons'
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
  const columnLabels = { name: t.artName, artist: t.artArtist, year: t.artYear }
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
      <div className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm">
        <div className="flex flex-wrap items-center gap-2 rounded-t-2xl bg-surface p-3 sm:px-5 lg:sticky lg:top-24 lg:z-10 lg:h-16">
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
          ) : (
            <div
              role="region"
              aria-label={t.artPictures}
              tabIndex={0}
              className="overflow-auto rounded-b-2xl border-t border-line max-lg:max-h-[70dvh] lg:overflow-visible"
            >
              <table className="w-full text-left max-lg:min-w-[560px]">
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
          ))}
      </div>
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
