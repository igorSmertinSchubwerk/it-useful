import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { PlantListItem } from '../api/contracts'
import { EditIcon, RefreshIcon, TrashIcon } from '../components/icons'
import { ViewSwitch } from '../components/ViewSwitch'
import { parseView } from '../utils/listView'
import type { ListView } from '../utils/listView'
import { useCanEdit } from '../features/auth/context'
import { DeletePlantDialog } from '../features/plants/DeletePlantDialog'
import { plantSortKeys, selectPlants } from '../features/plants/list'
import type { PlantSort } from '../features/plants/list'
import { SortHeader } from '../components/SortHeader'
import { usePlants } from '../features/plants/queries'
import { ContentLanguageSwitch } from '../features/elements/ContentLanguageSwitch'
import {
  cardClass,
  deleteIconButtonClass,
  dockPrimaryClass,
  dockClass,
  editIconButtonClass,
  iconButtonClass,
  pillButtonClass,
} from '../features/elements/formStyles'
import { inlineImagePath } from '../features/elements/inlineImages'
import { parseContentLanguage } from '../features/elements/list'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { plantCalendarPath, plantPath, plantsPath } from '../utils/paths'

const headClass =
  'bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)]'

export function PlantListPage() {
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
  const query = usePlants()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<PlantListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const [sort, setSort] = useState<PlantSort>({
    key: 'number',
    descending: false,
  })
  const heading = useRef<HTMLHeadingElement>(null)
  const titleOf = (item: PlantListItem) => item.names[contentLanguage] ?? ''
  const items = selectPlants(query.data ?? [], contentLanguage, search, sort)
  const columnLabels = {
    number: t.plantNumber,
    name: t.plantName,
    latinName: t.plantLatinName,
  }
  const lang = contentLanguage.toLowerCase()
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.plants}
        </h1>
        <p className="mt-4 text-muted">{t.plantsNotice}</p>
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
          label={t.plantLanguage}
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
          aria-label={t.plantSearch}
          placeholder={t.plantSearch}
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
        <Link to={`${plantCalendarPath}${suffix}`} className={pillButtonClass}>
          {t.careCalendar}
        </Link>
        <p role="status" className="ml-auto text-sm text-muted">
          {deleted ? `${t.plantDeleted} ` : ''}
          {query.isPending ? (
            t.plantsLoading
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
          <p className={cardClass}>{t.plantsEmpty}</p>
        ) : items.length === 0 ? (
          <p className={cardClass}>{t.plantsNoMatches}</p>
        ) : view === 'table' ? (
          <div className="min-w-0 overflow-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full text-left">
              <caption className="sr-only">{t.plants}</caption>
              <thead>
                <tr>
                  {plantSortKeys.map((key) => (
                    <SortHeader
                      key={key}
                      label={columnLabels[key]}
                      hideLabel={key === 'number'}
                      sorted={sort.key === key}
                      descending={sort.descending}
                      onSort={() =>
                        setSort({
                          key,
                          descending: sort.key === key && !sort.descending,
                        })
                      }
                      className={`${headClass} ${key === 'number' ? 'w-px' : ''}`}
                    />
                  ))}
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
                    <td className="px-4 py-3 font-semibold">{item.number}</td>
                    <td className="break-words px-4 py-3">
                      <Link
                        to={`${plantPath(item.id)}${suffix}`}
                        className="font-semibold text-brand"
                        lang={lang}
                      >
                        {titleOf(item)}
                      </Link>
                    </td>
                    <td className="break-words px-4 py-3 italic">
                      {item.latinName}
                    </td>
                    {canEdit && (
                      <td className="w-px px-4 py-3">
                        <div className="flex gap-2">
                          <Link
                            to={`${plantPath(item.id, true)}${suffix}`}
                            aria-label={`${t.plantEdit}: ${titleOf(item)}`}
                            title={t.plantEdit}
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
            aria-label={t.plants}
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
                    {t.plantNoImage}
                  </p>
                )}
                <p className="absolute left-3 top-3 rounded-full bg-dock px-2.5 py-0.5 text-xs font-bold text-dock-ink shadow-sm">
                  {`${t.plantNo} ${item.number}`}
                </p>
                {canEdit && (
                  <div className="absolute right-3 top-3 z-10 flex gap-2">
                    <Link
                      to={`${plantPath(item.id, true)}${suffix}`}
                      aria-label={`${t.plantEdit}: ${titleOf(item)}`}
                      title={t.plantEdit}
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
                    lang={lang}
                  >
                    {/* The link reaches above its label, so it covers the whole card. */}
                    <Link
                      to={`${plantPath(item.id)}${suffix}`}
                      className="after:absolute after:-inset-x-3 after:-bottom-3 after:-top-[100vh] focus-visible:outline-none"
                    >
                      {titleOf(item)}
                    </Link>
                  </h2>
                  {item.latinName && (
                    <p className="truncate text-sm italic text-muted">
                      {item.latinName}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ))}
      {canEdit && (
        <div data-dock className={dockClass}>
          <Link to={`${plantsPath}/new${suffix}`} className={dockPrimaryClass}>
            {t.plantNew}
          </Link>
        </div>
      )}
      {selected && (
        <DeletePlantDialog
          plant={selected}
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
