import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { SortHeader } from '../components/SortHeader'
import { sortByTextOrDate } from '../utils/listSort'
import type { TextOrDateSort } from '../utils/listSort'
import { useQueryClient } from '@tanstack/react-query'
import type { MdFileListItem } from '../api/contracts'
import {
  EditIcon,
  RefreshIcon,
  TrashIcon,
  UploadIcon,
} from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
  deleteIconButtonClass,
  editIconButtonClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { DeleteMdFileDialog } from '../features/mdFiles/DeleteMdFileDialog'
import { mdFileKeys, useMdFiles } from '../features/mdFiles/queries'
import { uploadMdFiles } from '../features/mdFiles/upload'
import type { MdUploadOutcome } from '../features/mdFiles/upload'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { mdFilePath, mdRunnerPath } from '../utils/paths'

function UploadResult({ outcome }: { outcome: MdUploadOutcome }) {
  const { t } = useI18n()
  const problem = outcome.failed || outcome.rejected.length > 0
  return (
    <p
      role={problem ? 'alert' : undefined}
      data-testid="md-upload-result"
      className={
        problem
          ? 'rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-red-900'
          : 'rounded-2xl border border-line bg-surface px-5 py-4 shadow-sm'
      }
    >
      {t.mdUploaded}: {outcome.uploaded}.
      {outcome.rejected.length > 0 &&
        ` ${t.mdRejected}: ${outcome.rejected.join(', ')}.`}
      {outcome.failed && ` ${t.mdUploadFailed}`}
    </p>
  )
}

export function MdFileListPage() {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const navigate = useNavigate()
  const client = useQueryClient()
  const query = useMdFiles()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<MdFileListItem | null>(null)
  const [deleted, setDeleted] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState<MdUploadOutcome>()
  const heading = useRef<HTMLHeadingElement>(null)
  const [sort, setSort] = useState<TextOrDateSort>({
    key: 'text',
    descending: false,
  })
  const needle = search.trim().toLocaleLowerCase()
  const items = sortByTextOrDate(
    (query.data ?? []).filter((item) =>
      item.name.toLocaleLowerCase().includes(needle),
    ),
    (item) => item.name,
    sort,
    language,
  )
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: 'medium' })
  const headClass =
    'sticky top-0 z-10 bg-canvas px-4 py-3 shadow-[inset_0_-1px_0_var(--color-line)] lg:top-40'
  async function upload(files: File[]) {
    setUploading(true)
    try {
      setUploaded(await uploadMdFiles(files))
      await client.invalidateQueries({ queryKey: mdFileKeys.list })
    } finally {
      setUploading(false)
    }
  }
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.mdRunner}
        </h1>
        <p className="mt-4 text-muted">{t.mdNotice}</p>
      </div>
      {uploaded && <UploadResult outcome={uploaded} />}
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
          <input
            type="search"
            aria-label={t.mdSearch}
            placeholder={t.mdSearch}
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
            {deleted ? `${t.mdDeleted} ` : ''}
            {query.isPending ? (
              t.mdLoading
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
            <p className="border-t border-line p-5">{t.mdEmpty}</p>
          ) : items.length === 0 ? (
            <p className="border-t border-line p-5">{t.mdNoMatches}</p>
          ) : (
            <div
              role="region"
              aria-label={t.mdFiles}
              tabIndex={0}
              className="overflow-auto rounded-b-2xl border-t border-line max-lg:max-h-[70dvh] lg:overflow-visible"
            >
              <table className="w-full text-left max-lg:min-w-[480px]">
                <caption className="sr-only">{t.mdFiles}</caption>
                <thead>
                  <tr>
                    <SortHeader
                      label={t.mdName}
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
                          void navigate(mdFilePath(item.id))
                      }}
                    >
                      <td className="max-w-md break-words px-4 py-4">
                        <Link
                          to={mdFilePath(item.id)}
                          className="font-semibold text-brand"
                        >
                          {item.name}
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
                              to={mdFilePath(item.id, true)}
                              aria-label={`${t.mdEdit}: ${item.name}`}
                              title={t.mdEdit}
                              className={editIconButtonClass}
                            >
                              <EditIcon />
                            </Link>
                            <button
                              type="button"
                              aria-label={`${t.delete}: ${item.name}`}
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
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-disabled:cursor-default has-disabled:opacity-50">
            <UploadIcon />
            {uploading ? t.mdUploading : t.mdUpload}
            <input
              type="file"
              multiple
              aria-label={t.mdUpload}
              disabled={uploading}
              accept=".md,.markdown,.txt"
              className="sr-only"
              onChange={(event) => {
                const files = [...(event.target.files ?? [])]
                event.target.value = ''
                if (files.length) void upload(files)
              }}
            />
          </label>
          <Link to={`${mdRunnerPath}/new`} className={dockPrimaryClass}>
            {t.mdNew}
          </Link>
        </div>
      )}
      {selected && (
        <DeleteMdFileDialog
          file={selected}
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
