import { useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { SortHeader } from '../components/SortHeader'
import { sortByTextOrDate } from '../utils/listSort'
import type { TextOrDateSort } from '../utils/listSort'
import type { HistoryArticleListItem } from '../api/contracts'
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
import { DeleteHistoryArticleDialog } from '../features/history/DeleteHistoryArticleDialog'
import { useHistoryArticles } from '../features/history/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { historyArticlePath, historyPath } from '../utils/paths'

export function HistoryListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const contentLanguage = parseContentLanguage(params.get('language'))
  const suffix = params.size ? `?${params.toString()}` : ''
  const query = useHistoryArticles()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<HistoryArticleListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const locale = contentLanguage.toLowerCase()
  const titleOf = (item: HistoryArticleListItem) =>
    item.titles[contentLanguage] ?? ''
  const [sort, setSort] = useState<TextOrDateSort>({
    key: 'text',
    descending: false,
  })
  const needle = search.trim().toLocaleLowerCase(locale)
  const items = sortByTextOrDate(
    (query.data ?? []).filter((item) =>
      titleOf(item).toLocaleLowerCase(locale).includes(needle),
    ),
    titleOf,
    sort,
    locale,
  )
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  const headClass =
    'sticky top-0 z-10 bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)] lg:top-40'
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.history}
        </h1>
        <p className="mt-4 text-muted">{t.historyNotice}</p>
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
          <input
            type="search"
            aria-label={t.historySearch}
            placeholder={t.historySearch}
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
            {deleted ? `${t.historyDeleted} ` : ''}
            {query.isPending ? (
              t.historyLoading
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
            <p className="border-t border-line p-5">{t.historyEmpty}</p>
          ) : items.length === 0 ? (
            <p className="border-t border-line p-5">{t.historyNoMatches}</p>
          ) : (
            <div
              role="region"
              aria-label={t.historyArticles}
              tabIndex={0}
              className="overflow-auto rounded-b-2xl border-t border-line max-lg:max-h-[70dvh] lg:overflow-visible"
            >
              <table className="w-full text-left max-lg:min-w-[480px]">
                <caption className="sr-only">{t.historyArticles}</caption>
                <thead>
                  <tr>
                    <SortHeader
                      label={t.title}
                      sorted={sort.key === 'text'}
                      descending={sort.descending}
                      onSort={() =>
                        setSort({
                          key: 'text',
                          descending: sort.key === 'text' && !sort.descending,
                        })
                      }
                      className={headClass}
                    />
                    <SortHeader
                      label={t.updated}
                      sorted={sort.key === 'updated'}
                      descending={sort.descending}
                      onSort={() =>
                        setSort({
                          key: 'updated',
                          descending:
                            sort.key === 'updated' && !sort.descending,
                        })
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
                          void navigate(
                            `${historyArticlePath(item.id)}${suffix}`,
                          )
                      }}
                    >
                      <td className="max-w-md break-words px-4 py-4">
                        <Link
                          to={`${historyArticlePath(item.id)}${suffix}`}
                          className="font-semibold text-brand"
                          lang={titleOf(item) ? locale : language}
                        >
                          {titleOf(item) || t.missingTitle}
                        </Link>
                      </td>
                      <td className="px-4 py-4">
                        <time dateTime={item.updatedAt}>
                          {dateFormat.format(new Date(item.updatedAt))}
                        </time>
                      </td>
                      {canEdit && (
                        <td className="w-px px-4 py-4">
                          <div className="flex gap-2">
                            <Link
                              to={`${historyArticlePath(item.id, true)}${suffix}`}
                              aria-label={`${t.historyEdit}: ${titleOf(item)}`}
                              title={t.historyEdit}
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
          ))}
      </div>
      {canEdit && (
        <div data-dock className={dockClass}>
          <Link to={`${historyPath}/new${suffix}`} className={dockPrimaryClass}>
            {t.historyNew}
          </Link>
        </div>
      )}
      {selected && (
        <DeleteHistoryArticleDialog
          article={selected}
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
