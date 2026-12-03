import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { SortHeader } from '../components/SortHeader'
import type { ElementListItem } from '../api/contracts'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { definitionsPath, elementPath } from '../utils/paths'
import { useElements } from '../features/elements/queries'
import {
  parseContentLanguage,
  parseSort,
  selectElements,
} from '../features/elements/list'
import { DeleteElementDialog } from '../features/elements/DeleteElementDialog'
import { useCanEdit } from '../features/auth/context'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
  deleteIconButtonClass,
  editIconButtonClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import {
  BulkImportButton,
  BulkImportResult,
} from '../features/elements/BulkImport'
import type { BulkImportOutcome } from '../features/elements/BulkImport'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  ClearIcon,
  EditIcon,
  RefreshIcon,
  TrashIcon,
} from '../components/icons'

export default function ElementListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const suffix = params.size ? `?${params.toString()}` : ''
  const contentLanguage = parseContentLanguage(params.get('language'))
  const search = params.get('q') ?? ''
  const sort = parseSort(params.get('sort'))
  const query = useElements()
  const [selected, setSelected] = useState<ElementListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const [imported, setImported] = useState<BulkImportOutcome>()
  const heading = useRef<HTMLHeadingElement>(null)
  const items = selectElements(query.data ?? [], contentLanguage, search, sort)
  function updateParam(key: string, value: string, replace = false) {
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace },
    )
  }
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  const headClass =
    'sticky top-0 z-10 bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)] lg:top-40'
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1
            ref={heading}
            tabIndex={-1}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {t.homeTitle}
          </h1>
        </div>
        <p className="mt-4 text-muted">{t.editorNotice}</p>
      </div>
      {imported && <BulkImportResult outcome={imported} />}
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
            value={contentLanguage}
            onChange={(code) => updateParam('language', code)}
          />
          <input
            id="search"
            type="search"
            aria-label={t.search}
            placeholder={t.search}
            value={search}
            onChange={(event) => updateParam('q', event.target.value, true)}
            className="w-36 min-w-0 flex-1 rounded-full border border-line bg-surface px-3 py-1.5 text-sm sm:w-52 sm:flex-none"
          />
          <select
            id="sort"
            aria-label={t.sort}
            title={t.sort}
            value={sort}
            onChange={(event) => updateParam('sort', event.target.value)}
            className="max-w-full rounded-full border border-line bg-surface px-3 py-1.5 text-sm"
          >
            <option value="title-asc">{t.titleAsc}</option>
            <option value="title-desc">{t.titleDesc}</option>
            <option value="newest">{t.newest}</option>
            <option value="oldest">{t.oldest}</option>
          </select>
          <button
            type="button"
            aria-label={t.clearFilters}
            title={t.clearFilters}
            className={iconButtonClass}
            onClick={() =>
              setParams((previous) => {
                const next = new URLSearchParams(previous)
                next.delete('q')
                next.delete('sort')
                return next
              })
            }
          >
            <ClearIcon />
          </button>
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
            {deleted ? `${t.deleted} ` : ''}
            {query.isPending ? (
              t.loading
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
            <p className="border-t border-line p-5">{t.empty}</p>
          ) : items.length === 0 ? (
            <p className="border-t border-line p-5">{t.noMatches}</p>
          ) : (
            <div
              role="region"
              aria-label={t.definitions}
              tabIndex={0}
              className="overflow-auto rounded-b-2xl border-t border-line max-lg:max-h-[70dvh] lg:overflow-visible"
            >
              <table className="w-full text-left max-lg:min-w-[640px]">
                <caption className="sr-only">{t.definitions}</caption>
                <thead>
                  <tr>
                    <SortHeader
                      label={t.title}
                      sorted={sort === 'title-asc' || sort === 'title-desc'}
                      descending={sort === 'title-desc'}
                      onSort={() =>
                        updateParam(
                          'sort',
                          sort === 'title-asc' ? 'title-desc' : 'title-asc',
                        )
                      }
                      className={headClass}
                    />
                    <SortHeader
                      label={t.updated}
                      sorted={sort === 'newest' || sort === 'oldest'}
                      descending={sort === 'newest'}
                      onSort={() =>
                        updateParam(
                          'sort',
                          sort === 'oldest' ? 'newest' : 'oldest',
                        )
                      }
                      className={headClass}
                    />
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
                          void navigate(`${elementPath(item.id)}${suffix}`)
                      }}
                    >
                      <td className="max-w-xs break-words px-4 py-4">
                        <Link
                          to={`${elementPath(item.id)}${suffix}`}
                          className="font-semibold text-brand"
                          lang={
                            item.titles[contentLanguage]?.trim()
                              ? contentLanguage.toLowerCase()
                              : language
                          }
                        >
                          {item.titles[contentLanguage]?.trim() ||
                            `${t.missingTitle} (${item.slug})`}
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        {Number.isNaN(Date.parse(item.updatedAt)) ? (
                          '—'
                        ) : (
                          <time dateTime={item.updatedAt}>
                            {dateFormat.format(new Date(item.updatedAt))}
                          </time>
                        )}
                      </td>
                      {canEdit && (
                        <td className="w-px px-4 py-4">
                          <div className="flex gap-2">
                            <Link
                              to={`${elementPath(item.id, true)}${suffix}`}
                              aria-label={`${t.edit}: ${item.titles[contentLanguage] || item.slug}`}
                              title={t.edit}
                              className={editIconButtonClass}
                            >
                              <EditIcon />
                            </Link>
                            <button
                              type="button"
                              aria-label={`${t.delete}: ${item.titles[contentLanguage] || item.slug}`}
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
          <BulkImportButton existing={query.data ?? []} onDone={setImported} />
          <Link
            to={`${definitionsPath}/new${suffix}`}
            className={dockPrimaryClass}
          >
            {t.create}
          </Link>
        </div>
      )}
      {selected && (
        <DeleteElementDialog
          element={selected}
          contentLanguage={contentLanguage}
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
