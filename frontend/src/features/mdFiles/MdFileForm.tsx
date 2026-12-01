import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useBlocker, useNavigate } from 'react-router-dom'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import type { MdFileDetail } from '../../api/contracts'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import {
  cardClass,
  cardLabelClass,
  dockClass,
  dockPrimaryClass,
} from '../elements/formStyles'
import { RichTextEditor } from '../elements/RichTextEditor'
import { UnsavedChanges } from '../elements/UnsavedChanges'
import { mdFilePath, mdRunnerPath } from '../../utils/paths'
import { mdFileKeys, mdFilesApi } from './queries'
import { maxMdCharacters } from './upload'

const mdFileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'requiredField')
    .refine((value) => value.length <= 255, 'titleLimit'),
  content: z
    .string()
    .refine((value) => value.length <= maxMdCharacters, 'mdTextLimit'),
})
type MdFileValues = z.infer<typeof mdFileSchema>
type FieldMessage = 'requiredField' | 'titleLimit' | 'mdTextLimit'

export function MdFileForm({ file }: { file?: MdFileDetail }) {
  const { t, language } = useI18n()
  const navigate = useNavigate()
  const client = useQueryClient()
  const [saveError, setSaveError] = useState<unknown>(null)
  const saved = useRef(false)
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<MdFileValues>({
    resolver: zodResolver(mdFileSchema),
    defaultValues: { name: file?.name ?? '', content: file?.content ?? '' },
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
  async function submit(values: MdFileValues) {
    setSaveError(null)
    try {
      const result = file
        ? await mdFilesApi.update(file.id, values)
        : await mdFilesApi.create(values)
      client.setQueryData(mdFileKeys.detail(result.id), result)
      void client.invalidateQueries({ queryKey: mdFileKeys.list })
      saved.current = true
      if (blocker.state === 'blocked') blocker.reset()
      void navigate(mdFilePath(result.id), { replace: true })
    } catch (error) {
      setSaveError(error)
    }
  }
  const failed = Object.keys(errors).length > 0
  return (
    <>
      <form
        noValidate
        className="min-w-0 space-y-5"
        onSubmit={(event) => void handleSubmit(submit)(event)}
      >
        {(failed || saveError !== null) && (
          <p
            role="alert"
            className="rounded-2xl border border-red-300 bg-red-50 px-5 py-3 text-red-900"
          >
            {failed
              ? t.mdFormErrors
              : localizeApiError(saveError, language).message}
          </p>
        )}
        <fieldset disabled={isSubmitting} className={cardClass}>
          <label htmlFor="md-name" className={cardLabelClass}>
            {t.mdName}
            <span aria-hidden="true" className="ml-1 text-red-800">
              *
            </span>
          </label>
          <input
            id="md-name"
            {...register('name')}
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'md-name-error' : undefined}
            className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg aria-invalid:border-red-800"
          />
          {errors.name && (
            <p id="md-name-error" className="mt-2 text-red-800">
              {t[errors.name.message as FieldMessage]}
            </p>
          )}
        </fieldset>
        <fieldset disabled={isSubmitting} className={cardClass}>
          <span id="md-content-label" className={cardLabelClass}>
            {t.mdContent}
          </span>
          <Controller
            control={control}
            name="content"
            render={({ field }) => (
              <RichTextEditor
                ref={field.ref}
                id="md-content"
                labelledBy="md-content-label"
                describedBy={errors.content ? 'md-content-error' : undefined}
                lang={language}
                value={field.value}
                onChange={field.onChange}
                required={false}
                invalid={!!errors.content}
                disabled={isSubmitting}
              />
            )}
          />
          {errors.content && (
            <p id="md-content-error" className="mt-2 text-red-800">
              {t[errors.content.message as FieldMessage]}
            </p>
          )}
        </fieldset>
        <div data-dock className={dockClass}>
          <Link
            to={file ? mdFilePath(file.id) : mdRunnerPath}
            className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
          >
            {t.cancel}
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className={dockPrimaryClass}
          >
            {isSubmitting ? t.saving : t.mdSave}
          </button>
        </div>
      </form>
      <UnsavedChanges blocker={blocker} saving={isSubmitting} />
    </>
  )
}
