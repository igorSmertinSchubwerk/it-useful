import { useRef, useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import type { EnglishWord } from '../api/contracts'
import {
  BackIcon,
  EditIcon,
  RefreshIcon,
  StarIcon,
  TrashIcon,
} from '../components/icons'
import { SortHeader } from '../components/SortHeader'
import { useCanEdit } from '../features/auth/context'
import {
  cardClass,
  deleteIconButtonClass,
  dockClass,
  dockPrimaryClass,
  editIconButtonClass,
  iconButtonClass,
} from '../features/elements/formStyles'
import { DeleteWordDialog } from '../features/english/DeleteWordDialog'
import { parseChapter, phrases, selectWords } from '../features/english/list'
import type { WordSort } from '../features/english/list'
import {
  englishApi,
  englishKeys,
  useEnglishWords,
} from '../features/english/queries'
import { WordDialog } from '../features/english/WordDialog'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { englishPath } from '../utils/paths'
import { NotFoundPage } from './NotFoundPage'

const headClass =
  'bg-canvas px-4 py-3 max-sm:px-2 shadow-[inset_0_-1px_0_var(--color-line)]'

export function EnglishChapterPage() {
  const chapter = parseChapter(useParams().chapter)
  // The key starts a fresh search and order when the address names another chapter.
  return chapter ? (
    <WordTable key={chapter} chapter={chapter} />
  ) : (
    <NotFoundPage />
  )
}

/** All entries with a star, words and phrases together. */
export function EnglishFreshPage() {
  return <WordTable chapter={null} />
}

function Star({
  word,
  onMark,
  onLeave,
}: {
  word: EnglishWord
  onMark: () => void
  /** For a list that an entry leaves with its star. Runs while the row is still there. */
  onLeave?: (row: HTMLTableRowElement) => void
}) {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const client = useQueryClient()
  const button = useRef<HTMLButtonElement>(null)
  const mutation = useMutation({
    mutationFn: () => englishApi.markFresh(word.id, !word.fresh),
    retry: false,
    onSuccess: (saved) => {
      if (!saved.fresh && document.activeElement === button.current)
        onLeave?.(button.current!.closest('tr')!)
      // The open table changes in place. Only the list of fresh entries must load again.
      client.setQueriesData<EnglishWord[]>(
        { queryKey: englishKeys.lists },
        (words) => words?.map((item) => (item.id === saved.id ? saved : item)),
      )
      return client.invalidateQueries({
        queryKey: englishKeys.list({ fresh: true }),
      })
    },
  })
  if (!canEdit)
    return word.fresh ? (
      <span role="img" aria-label={t.englishFresh} className="text-brand">
        <StarIcon filled />
      </span>
    ) : null
  return (
    <>
      <button
        ref={button}
        type="button"
        aria-pressed={word.fresh}
        aria-label={`${t.englishFresh}: ${word.word}`}
        title={t.englishFresh}
        // A disabled button would lose the keyboard focus.
        aria-disabled={mutation.isPending}
        // The focus moves on when a row leaves, so a held key would clear the list.
        onKeyDown={(event) => {
          if (event.repeat) event.preventDefault()
        }}
        onClick={() => {
          if (mutation.isPending) return
          onMark()
          mutation.mutate()
        }}
        className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full hover:bg-line aria-disabled:opacity-50 ${word.fresh ? 'text-brand' : 'text-muted'}`}
      >
        <StarIcon filled={word.fresh} />
      </button>
      {mutation.isError && (
        <span role="alert" className="block text-xs text-red-800">
          {localizeApiError(mutation.error, language).message}
        </span>
      )}
    </>
  )
}

/** The entries of a chapter, or every fresh entry when the chapter is null. */
function WordTable({ chapter }: { chapter: string | null }) {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const [params] = useSearchParams()
  const query = useEnglishWords(
    chapter === null ? { fresh: true } : { chapter },
  )
  const [search, setSearch] = useState(params.get('search') ?? '')
  const [sort, setSort] = useState<WordSort>({ key: 'word', descending: false })
  const [edited, setEdited] = useState<EnglishWord | 'new' | null>(null)
  const [selected, setSelected] = useState<EnglishWord | null>(null)
  const [deleted, setDeleted] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const isPhrases = chapter === phrases
  const isFresh = chapter === null
  const title = isFresh
    ? t.englishSetFresh
    : isPhrases
      ? t.englishPhrases
      : chapter
  // The loaded list can still hold an entry that just lost its star.
  const entries = isFresh
    ? query.data?.filter((word) => word.fresh)
    : query.data
  const items = selectWords(entries ?? [], search, sort)
  /** Keeps the keyboard in the list when the row with the focus disappears. */
  function focusNeighbour(row: HTMLTableRowElement) {
    const next = row.nextElementSibling ?? row.previousElementSibling
    ;(next?.querySelector('button') ?? heading.current)?.focus()
  }
  function openEditor(target: EnglishWord | 'new') {
    setDeleted(false)
    setEdited(target)
  }
  const sortHeader = (
    key: WordSort['key'],
    label: string,
    className = headClass,
  ) => (
    <SortHeader
      label={label}
      hideLabel={key === 'fresh'}
      sorted={sort.key === key}
      descending={sort.descending}
      onSort={() =>
        setSort({ key, descending: sort.key === key && !sort.descending })
      }
      className={className}
    />
  )
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          ref={heading}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {`${t.english}: ${title}`}
        </h1>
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
        <input
          type="search"
          aria-label={t.englishSearch}
          placeholder={t.englishSearch}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-36 min-w-0 flex-1 rounded-full border border-line bg-surface px-3 py-1.5 text-sm sm:w-72 sm:flex-none"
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
          {deleted ? `${t.englishDeleted} ` : ''}
          {query.isPending ? (
            t.englishLoading
          ) : entries ? (
            <>
              <span className="max-sm:sr-only">{t.results}: </span>
              {items.length} / {entries.length}
            </>
          ) : (
            ''
          )}
        </p>
      </div>
      {entries &&
        (items.length === 0 ? (
          <p className={cardClass}>
            {entries.length > 0
              ? t.englishNoMatches
              : isFresh
                ? t.englishNoFresh
                : t.englishEmpty}
          </p>
        ) : (
          <div className="min-w-0 overflow-auto rounded-2xl border border-line bg-surface shadow-sm">
            <table className="w-full text-left [overflow-wrap:normal] max-sm:text-sm">
              <caption className="sr-only">{title}</caption>
              <thead>
                <tr>
                  {isFresh ? (
                    <th scope="col" className={`${headClass} w-px`}>
                      <span className="sr-only">{t.englishFresh}</span>
                    </th>
                  ) : (
                    sortHeader('fresh', t.englishFresh, `${headClass} w-px`)
                  )}
                  {sortHeader(
                    'word',
                    isPhrases ? t.englishPhrase : t.englishWord,
                  )}
                  {!isPhrases && (
                    <th scope="col" className={`${headClass} max-sm:hidden`}>
                      {t.englishTranscription}
                    </th>
                  )}
                  {sortHeader('translation', t.englishTranslation)}
                  {canEdit && (
                    <th scope="col" className={`${headClass} w-px`}>
                      {t.actions}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {items.map((word) => (
                  <tr
                    key={word.id}
                    className="border-b border-line last:border-0 hover:bg-canvas"
                  >
                    <td className="px-2 py-2 text-center">
                      <Star
                        word={word}
                        onMark={() => setDeleted(false)}
                        onLeave={isFresh ? focusNeighbour : undefined}
                      />
                    </td>
                    <th
                      scope="row"
                      lang="en"
                      className="px-4 py-2 font-semibold max-sm:px-2"
                    >
                      {word.word}
                      {word.synonyms && (
                        <span className="block text-sm font-normal text-muted">
                          {word.synonyms}
                        </span>
                      )}
                    </th>
                    {!isPhrases && (
                      <td
                        lang="en"
                        className="px-4 py-2 text-muted max-sm:hidden"
                      >
                        {word.transcription}
                      </td>
                    )}
                    <td
                      lang="ru"
                      className="whitespace-pre-line px-4 py-2 max-sm:px-2"
                    >
                      {/* A phone has no room for the transcription column. */}
                      {word.transcription && (
                        <span
                          lang="en"
                          className="block text-sm text-muted sm:hidden"
                        >
                          {word.transcription}
                        </span>
                      )}
                      {word.translation}
                    </td>
                    {canEdit && (
                      <td className="w-px px-4 py-2">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            aria-label={`${t.englishEdit}: ${word.word}`}
                            title={t.englishEdit}
                            className={editIconButtonClass}
                            onClick={() => openEditor(word)}
                          >
                            <EditIcon />
                          </button>
                          <button
                            type="button"
                            aria-label={`${t.delete}: ${word.word}`}
                            title={t.delete}
                            className={deleteIconButtonClass}
                            onClick={() => {
                              setDeleted(false)
                              setSelected(word)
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
      <div data-dock className={dockClass}>
        <Link
          to={englishPath}
          className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
        >
          <BackIcon />
          {t.englishBack}
        </Link>
        {canEdit && !isFresh && (
          <button
            type="button"
            className={dockPrimaryClass}
            onClick={() => openEditor('new')}
          >
            {isPhrases ? t.englishNewPhrase : t.englishNewWord}
          </button>
        )}
      </div>
      {edited && (
        <WordDialog
          chapter={edited === 'new' ? chapter! : edited.chapter}
          word={edited === 'new' ? undefined : edited}
          onCancel={() => setEdited(null)}
          onSaved={(saved) => {
            // The saved entry stays in view, also when the search would hide it.
            if (selectWords([saved], search, sort).length === 0) setSearch('')
            setEdited(null)
          }}
        />
      )}
      {selected && (
        <DeleteWordDialog
          word={selected}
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
