import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../api/errors'
import { BackIcon, EditIcon } from '../components/icons'
import { useCanEdit } from '../features/auth/context'
import {
  cardClass,
  dockClass,
  dockPrimaryClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { SafeMarkdown } from '../features/elements/SafeMarkdown'
import { useMdFile } from '../features/mdFiles/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { mdFilePath, mdRunnerPath } from '../utils/paths'

export function MdFileReaderPage() {
  const canEdit = useCanEdit()
  const { id = '' } = useParams()
  const { t, language } = useI18n()
  const query = useMdFile(id)
  const missing = query.error instanceof ApiError && query.error.status === 404
  // Do not display cached content after the server confirms deletion.
  const file = missing ? undefined : query.data
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-bold">{t.mdFile}</h1>
          {file && canEdit && (
            <Link
              to={mdFilePath(id, true)}
              aria-label={t.mdEdit}
              title={t.mdEdit}
              className={`${iconButtonClass} text-brand`}
            >
              <EditIcon />
            </Link>
          )}
        </div>
        <p role="status" className="text-sm text-muted">
          {query.isPending
            ? t.mdFileLoading
            : query.isFetching
              ? t.refreshing
              : ''}
        </p>
        {query.isError && (
          <div role="alert" className="mt-3">
            <p>
              {missing
                ? t.mdMissing
                : `${file ? `${t.mdStale} ` : ''}${localizeApiError(query.error, language).message}`}
            </p>
            <button
              type="button"
              disabled={query.isFetching}
              onClick={() => void query.refetch()}
              className="mt-2 text-brand disabled:opacity-50"
            >
              {t.retry}
            </button>
          </div>
        )}
      </div>
      {file && (
        <section
          aria-labelledby="md-file-name"
          className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm"
        >
          <h2
            id="md-file-name"
            className="break-words rounded-t-[15px] bg-brand px-5 py-4 text-2xl font-bold text-on-brand sm:px-6"
          >
            {file.name}
          </h2>
          <div className="p-5 sm:p-6">
            {file.content.trim() ? (
              <SafeMarkdown>{file.content}</SafeMarkdown>
            ) : (
              <p>{t.mdContentMissing}</p>
            )}
          </div>
        </section>
      )}
      <div data-dock className={dockClass}>
        <Link to={mdRunnerPath} className={dockPrimaryClass}>
          <BackIcon />
          {t.mdBack}
        </Link>
      </div>
    </div>
  )
}
