import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import type { EnglishWord } from '../../api/contracts'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import type { MessageKey } from '../../i18n/messages'
import { cardLabelClass } from '../elements/formStyles'
import { phrases } from './list'
import { englishApi, englishKeys } from './queries'

const shortText = z.string().trim().max(255, 'titleLimit')
const wordSchema = z.object({
  word: shortText.min(1, 'requiredField'),
  synonyms: shortText,
  transcription: shortText,
  translation: z
    .string()
    .trim()
    .min(1, 'requiredField')
    .max(1000, 'englishTranslationLimit'),
})
type WordValues = z.infer<typeof wordSchema>

const inputClass =
  'mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2'

/** Adds an entry to a chapter, or edits one when a word is given. */
export function WordDialog({
  chapter,
  word,
  onCancel,
  onSaved,
}: {
  chapter: string
  word?: EnglishWord
  onCancel: () => void
  onSaved: (saved: EnglishWord) => void
}) {
  const { t, language } = useI18n()
  const client = useQueryClient()
  const dialog = useRef<HTMLDialogElement>(null)
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<WordValues>({
    resolver: zodResolver(wordSchema),
    defaultValues: {
      word: word?.word ?? '',
      synonyms: word?.synonyms ?? '',
      transcription: word?.transcription ?? '',
      translation: word?.translation ?? '',
    },
  })
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    setFocus('word')
    return () => node.close()
  }, [setFocus])
  const mutation = useMutation({
    mutationFn: (values: WordValues) =>
      word
        ? englishApi.update(word.id, { ...values, chapter })
        : englishApi.create({ ...values, chapter }),
    retry: false,
    onSuccess: async (saved) => {
      await client.invalidateQueries({ queryKey: englishKeys.all })
      dialog.current?.close()
      onSaved(saved)
    },
  })
  function dismiss() {
    if (mutation.isPending) return
    // The browser gives the focus back only when an attached dialog closes.
    dialog.current?.close()
    onCancel()
  }
  const isPhrase = chapter === phrases
  // A phrase is a text and its translation only.
  const fields = [
    { name: 'word', label: isPhrase ? t.englishPhrase : t.englishWord },
    ...(isPhrase
      ? []
      : ([
          { name: 'synonyms', label: t.englishSynonyms },
          { name: 'transcription', label: t.englishTranscription },
        ] as const)),
    { name: 'translation', label: t.englishTranslation },
  ] as const
  return (
    <dialog
      ref={dialog}
      aria-labelledby="word-dialog-heading"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-surface p-6 text-ink backdrop:bg-black/50"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
    >
      <h2 id="word-dialog-heading" className="text-xl font-bold">
        {word
          ? t.englishEdit
          : isPhrase
            ? t.englishNewPhrase
            : t.englishNewWord}
      </h2>
      <form
        noValidate
        className="mt-5 space-y-4"
        onSubmit={(event) =>
          void handleSubmit((values) => mutation.mutate(values))(event)
        }
      >
        {fields.map(({ name, label }) => {
          const id = `english-${name}`
          const required = name === 'word' || name === 'translation'
          const error = errors[name]?.message
          const shared = {
            id,
            lang: name === 'translation' ? 'ru' : 'en',
            disabled: mutation.isPending,
            'aria-required': required,
            'aria-invalid': !!error,
            'aria-describedby': error ? `${id}-error` : undefined,
            className: inputClass,
          }
          return (
            <div key={name}>
              <label htmlFor={id} className={cardLabelClass}>
                {label}
                {required && (
                  <span aria-hidden="true" className="ml-1 text-red-800">
                    *
                  </span>
                )}
              </label>
              {name === 'translation' ? (
                <textarea rows={3} {...register(name)} {...shared} />
              ) : (
                <input type="text" {...register(name)} {...shared} />
              )}
              {error && (
                <p id={`${id}-error`} className="mt-1 text-sm text-red-800">
                  {t[error as MessageKey]}
                </p>
              )}
            </div>
          )
        })}
        {mutation.isError && (
          <p role="alert" className="text-red-800">
            {localizeApiError(mutation.error, language).message}
          </p>
        )}
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            disabled={mutation.isPending}
            onClick={dismiss}
            className="rounded-full border border-line px-5 py-2 font-semibold hover:bg-canvas disabled:opacity-50"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="rounded-full bg-brand px-5 py-2 font-semibold text-on-brand disabled:opacity-50"
          >
            {mutation.isPending ? t.saving : t.englishSave}
          </button>
        </div>
      </form>
    </dialog>
  )
}
