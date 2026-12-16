import { useEffect, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { HistoryArticleListItem } from '../../api/contracts'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import { historyArticleKeys, historyArticlesApi } from './queries'

export function DeleteHistoryArticleDialog({
  article,
  title,
  onCancel,
  onDeleted,
}: {
  article: HistoryArticleListItem
  /** The title in the language the list shows. */
  title: string
  onCancel: () => void
  onDeleted: () => void
}) {
  const { t, language } = useI18n()
  const client = useQueryClient()
  const dialog = useRef<HTMLDialogElement>(null)
  const cancel = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    cancel.current?.focus()
    return () => node.close()
  }, [])
  const mutation = useMutation({
    mutationFn: () => historyArticlesApi.remove(article.id),
    retry: false,
    onSuccess: async () => {
      client.removeQueries({ queryKey: historyArticleKeys.detail(article.id) })
      await client.invalidateQueries({ queryKey: historyArticleKeys.list })
      dialog.current?.close()
      onDeleted()
    },
  })
  function dismiss() {
    if (mutation.isPending) return
    // The browser gives the focus back only when an attached dialog closes.
    dialog.current?.close()
    onCancel()
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="delete-history-heading"
      aria-describedby="delete-history-target delete-history-description"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-line bg-surface p-6 text-ink backdrop:bg-black/50"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
    >
      <h2 id="delete-history-heading" className="text-xl font-bold">
        {t.historyDeleteTitle}
      </h2>
      <p id="delete-history-target" className="mt-4 break-words font-semibold">
        {title}
      </p>
      <p id="delete-history-description" className="mt-4">
        {t.historyDeleteWarning}
      </p>
      {mutation.isError && (
        <p role="alert" className="mt-4 text-red-800">
          {localizeApiError(mutation.error, language).message}
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-4">
        <button
          ref={cancel}
          type="button"
          disabled={mutation.isPending}
          onClick={dismiss}
          className="rounded border border-line px-4 py-2 disabled:opacity-50"
        >
          {t.cancel}
        </button>
        <button
          type="button"
          disabled={mutation.isPending}
          onClick={() => mutation.mutate()}
          className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
        >
          {mutation.isPending ? t.deleting : t.delete}
        </button>
      </div>
    </dialog>
  )
}
