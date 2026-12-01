import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Link,
  useBlocker,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import type { HistoryArticleDetail } from '../../api/contracts'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import { languages } from '../../schemas/elementSchema'
import {
  cardClass,
  cardLabelClass,
  dockClass,
  dockPrimaryClass,
} from '../elements/formStyles'
import { LanguageSwitch } from '../elements/LanguageSwitch'
import { parseContentLanguage } from '../elements/list'
import { RichTextEditor } from '../elements/RichTextEditor'
import { UnsavedChanges } from '../elements/UnsavedChanges'
import { historyArticlePath, historyPath } from '../../utils/paths'
import { historyArticleKeys, historyArticlesApi } from './queries'

const fieldNames = ['title', 'info', 'description'] as const
const text = z.string().refine((value) => value.length <= 50_000, 'textLimit')
const articleSchema = z.object({
  translations: z
    .array(
      z.object({
        languageCode: z.enum(languages),
        title: z
          .string()
          .trim()
          .min(1, 'requiredField')
          .refine((value) => value.length <= 255, 'titleLimit'),
        info: text,
        description: text,
      }),
    )
    .length(3),
})
type ArticleValues = z.infer<typeof articleSchema>
type FieldMessage = 'requiredField' | 'titleLimit' | 'textLimit'
type Index = 0 | 1 | 2

function initialValues(article?: HistoryArticleDetail): ArticleValues {
  return {
    translations: languages.map((languageCode) => {
      const saved = article?.translations.find(
        (entry) => entry.languageCode === languageCode,
      )
      return {
        languageCode,
        title: saved?.title ?? '',
        info: saved?.info ?? '',
        description: saved?.description ?? '',
      }
    }),
  }
}

export function HistoryArticleForm({
  article,
  headerSlot,
}: {
  article?: HistoryArticleDetail
  /** Where the language tabs go, next to the page title. */
  headerSlot: HTMLElement | null
}) {
  const { t, language } = useI18n()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const client = useQueryClient()
  const [active, setActive] = useState(() =>
    languages.indexOf(parseContentLanguage(params.get('language'))),
  )
  const [saveError, setSaveError] = useState<unknown>(null)
  const saved = useRef(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ArticleValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: initialValues(article),
    shouldFocusError: false,
  })
  const blocker = useBlocker(
    useCallback(() => !saved.current && isDirty, [isDirty]),
  )
  useEffect(() => {
    if (!isDirty) return
    const warn = (event: BeforeUnloadEvent) => {
      if (!saved.current) event.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])
  async function submit(values: ArticleValues) {
    setSaveError(null)
    try {
      const result = article
        ? await historyArticlesApi.update(article.id, values)
        : await historyArticlesApi.create(values)
      client.setQueryData(historyArticleKeys.detail(result.id), result)
      void client.invalidateQueries({ queryKey: historyArticleKeys.list })
      saved.current = true
      if (blocker.state === 'blocked') blocker.reset()
      void navigate(
        `${historyArticlePath(result.id)}?language=${languages[active]}`,
        { replace: true },
      )
    } catch (error) {
      setSaveError(error)
    }
  }
  const suffix = params.size ? `?${params.toString()}` : ''
  const failed = Object.keys(errors).length > 0

  function fieldCard(field: (typeof fieldNames)[number]) {
    return (
      <fieldset disabled={isSubmitting} className={cardClass}>
        {([0, 1, 2] as Index[]).map((index) => {
          const code = languages[index]
          const id = `${code}-${field}`
          const error = errors.translations?.[index]?.[field]
          const label = {
            title: t.titleLabel,
            info: t.historyInfo,
            description: t.historyDescription,
          }[field]
          return (
            <div
              key={code}
              id={`panel-${code}-${field}`}
              role="tabpanel"
              aria-labelledby={`tab-${code}`}
              hidden={active !== index}
            >
              <label id={`${id}-label`} htmlFor={id} className={cardLabelClass}>
                {label}
                {field === 'title' && (
                  <span aria-hidden="true" className="ml-1 text-red-800">
                    *
                  </span>
                )}
              </label>
              {field === 'title' ? (
                <input
                  id={id}
                  {...register(`translations.${index}.title`)}
                  lang={code.toLowerCase()}
                  aria-required="true"
                  aria-invalid={!!error}
                  aria-describedby={error ? `${id}-error` : undefined}
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg aria-invalid:border-red-800"
                />
              ) : (
                // Six mounted editors make the page slow. The form keeps the hidden values.
                active === index && (
                  <Controller
                    control={control}
                    name={`translations.${index}.${field}`}
                    render={({ field: bound }) => (
                      <RichTextEditor
                        ref={bound.ref}
                        id={id}
                        labelledBy={`${id}-label`}
                        describedBy={error ? `${id}-error` : undefined}
                        lang={code.toLowerCase()}
                        value={bound.value}
                        onChange={bound.onChange}
                        required={false}
                        invalid={!!error}
                        disabled={isSubmitting}
                      />
                    )}
                  />
                )
              )}
              {error && (
                <p id={`${id}-error`} className="mt-2 text-red-800">
                  {t[error.message as FieldMessage]}
                </p>
              )}
            </div>
          )
        })}
      </fieldset>
    )
  }
  return (
    <>
      <form
        noValidate
        className="min-w-0 space-y-5"
        onSubmit={(event) =>
          void handleSubmit(submit, (fields) => {
            // Show the first language that still has a marked field.
            const first = [0, 1, 2].find(
              (index) => fields.translations?.[index],
            )
            if (first !== undefined) setActive(first)
          })(event)
        }
      >
        {headerSlot &&
          createPortal(
            <LanguageSwitch
              fields={fieldNames}
              active={active}
              flagged={(index) => !!errors.translations?.[index]}
              onSelect={setActive}
            />,
            headerSlot,
          )}
        {(failed || saveError !== null) && (
          <p
            role="alert"
            className="rounded-2xl border border-red-300 bg-red-50 px-5 py-3 text-red-900"
          >
            {failed
              ? t.formErrors
              : localizeApiError(saveError, language).message}
          </p>
        )}
        {fieldNames.map((field) => (
          <div key={field}>{fieldCard(field)}</div>
        ))}
        <div data-dock className={dockClass}>
          <Link
            to={`${article ? historyArticlePath(article.id) : historyPath}${suffix}`}
            className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
          >
            {t.cancel}
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className={dockPrimaryClass}
          >
            {isSubmitting ? t.saving : t.historySave}
          </button>
        </div>
      </form>
      <UnsavedChanges blocker={blocker} saving={isSubmitting} />
    </>
  )
}
