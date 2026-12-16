import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Link,
  useBlocker,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import type { ArtPictureDetail } from '../../api/contracts'
import { UploadIcon } from '../../components/icons'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import type { MessageKey } from '../../i18n/messages'
import { languages } from '../../schemas/elementSchema'
import {
  cardClass,
  cardLabelClass,
  dockClass,
  dockPrimaryClass,
  pillButtonClass,
} from '../elements/formStyles'
import { validateImageFile } from '../elements/imageValidation'
import { useCropImage } from '../images/cropContext'
import { useFocusAfterUpload } from '../images/useFocusAfterUpload'
import { inlineImagePath, uploadInlineImage } from '../elements/inlineImages'
import { LanguageSwitch } from '../elements/LanguageSwitch'
import { parseContentLanguage } from '../elements/list'
import { RichTextEditor } from '../elements/RichTextEditor'
import { UnsavedChanges } from '../elements/UnsavedChanges'
import { artPath, artPicturePath } from '../../utils/paths'
import { artPictureKeys, artPicturesApi } from './queries'

const fieldNames = [
  'name',
  'artist',
  'artistCountry',
  'museum',
  'info',
] as const
const optionalLine = (limit: number, problem: string) =>
  z
    .string()
    .trim()
    .refine((value) => value.length <= limit, problem)
const line = z
  .string()
  .trim()
  .min(1, 'requiredField')
  .refine((value) => value.length <= 255, 'titleLimit')
const pictureSchema = z.object({
  year: z
    .string()
    .trim()
    .min(1, 'requiredField')
    .refine((value) => value.length <= 50, 'artYearLimit'),
  imageName: z.string().min(1, 'artImageRequired'),
  translations: z
    .array(
      z.object({
        languageCode: z.enum(languages),
        name: line,
        artist: line,
        artistCountry: optionalLine(100, 'artCountryLimit'),
        museum: optionalLine(255, 'titleLimit'),
        info: z.string().refine((value) => value.length <= 50_000, 'textLimit'),
      }),
    )
    .length(3),
})
type PictureValues = z.infer<typeof pictureSchema>
type Index = 0 | 1 | 2
const inputClass =
  'mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg aria-invalid:border-red-800'

function initialValues(picture?: ArtPictureDetail): PictureValues {
  return {
    year: picture?.year ?? '',
    imageName: picture?.imageName ?? '',
    translations: languages.map((languageCode) => {
      const saved = picture?.translations.find(
        (entry) => entry.languageCode === languageCode,
      )
      return {
        languageCode,
        name: saved?.name ?? '',
        artist: saved?.artist ?? '',
        artistCountry: saved?.artistCountry ?? '',
        museum: saved?.museum ?? '',
        info: saved?.info ?? '',
      }
    }),
  }
}

export function ArtPictureForm({
  picture,
  headerSlot,
}: {
  picture?: ArtPictureDetail
  /** Where the language tabs go, next to the page title. */
  headerSlot: HTMLElement | null
}) {
  const { t, language } = useI18n()
  const cropImage = useCropImage()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const client = useQueryClient()
  const [active, setActive] = useState(() =>
    languages.indexOf(parseContentLanguage(params.get('language'))),
  )
  const [saveError, setSaveError] = useState<unknown>(null)
  const [upload, setUpload] = useState<{
    busy: boolean
    /** The alternative text of a newly chosen image, from its file name. */
    alt?: string
    problem?: string
  }>({ busy: false })
  const saved = useRef(false)
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<PictureValues>({
    resolver: zodResolver(pictureSchema),
    defaultValues: initialValues(picture),
    shouldFocusError: false,
  })
  const imageName = useWatch({ control, name: 'imageName' })
  const names = useWatch({ control, name: 'translations' })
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
  const locked = isSubmitting || upload.busy
  const fileField = useFocusAfterUpload(upload.busy)

  async function chooseImage(file: File) {
    const invalid = validateImageFile(file)
    if (invalid) return setUpload({ busy: false, problem: t[invalid] })
    const picked = await cropImage(file)
    if (!picked) return
    setUpload({ busy: true })
    try {
      const address = await uploadInlineImage(picked)
      setValue('imageName', address.split('/').pop()!, {
        shouldDirty: true,
        shouldValidate: true,
      })
      setUpload({ busy: false, alt: file.name.replace(/\.[^.]*$/, '') })
    } catch (error) {
      setUpload({
        busy: false,
        problem: localizeApiError(error, language).message,
      })
    }
  }
  async function submit(values: PictureValues) {
    setSaveError(null)
    try {
      const result = picture
        ? await artPicturesApi.update(picture.id, values)
        : await artPicturesApi.create(values)
      client.setQueryData(artPictureKeys.detail(result.id), result)
      void client.invalidateQueries({ queryKey: artPictureKeys.list })
      saved.current = true
      if (blocker.state === 'blocked') blocker.reset()
      void navigate(
        `${artPicturePath(result.id)}?language=${languages[active]}`,
        { replace: true },
      )
    } catch (error) {
      setSaveError(error)
    }
  }
  const suffix = params.size ? `?${params.toString()}` : ''
  const failed = Object.keys(errors).length > 0
  const message = (code?: string) => t[code as MessageKey]

  /** One field of the active language. The other languages stay in the form, hidden. */
  function translated(field: (typeof fieldNames)[number], label: string) {
    return ([0, 1, 2] as Index[]).map((index) => {
      const code = languages[index]
      const id = `${code}-${field}`
      const error = errors.translations?.[index]?.[field]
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
            {(field === 'name' || field === 'artist') && (
              <span aria-hidden="true" className="ml-1 text-red-800">
                *
              </span>
            )}
          </label>
          {field === 'info' ? (
            active === index && (
              <Controller
                control={control}
                name={`translations.${index}.info`}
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
                    disabled={locked}
                  />
                )}
              />
            )
          ) : (
            <input
              id={id}
              {...register(`translations.${index}.${field}`)}
              lang={code.toLowerCase()}
              aria-required={field === 'name' || field === 'artist'}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              className={inputClass}
            />
          )}
          {error && (
            <p id={`${id}-error`} className="mt-2 text-red-800">
              {message(error.message)}
            </p>
          )}
        </div>
      )
    })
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
        <fieldset disabled={locked} className={`${cardClass} space-y-5`}>
          <legend className="sr-only">{t.artMainInfo}</legend>
          {translated('name', t.artName)}
          {translated('artist', t.artArtist)}
          {translated('artistCountry', t.artArtistCountry)}
          {translated('museum', t.artMuseum)}
          <div>
            <label htmlFor="art-year" className={cardLabelClass}>
              {t.artYear}
              <span aria-hidden="true" className="ml-1 text-red-800">
                *
              </span>
            </label>
            <input
              id="art-year"
              {...register('year')}
              aria-required="true"
              aria-invalid={!!errors.year}
              aria-describedby={errors.year ? 'art-year-error' : undefined}
              className={`${inputClass} sm:max-w-xs`}
            />
            {errors.year && (
              <p id="art-year-error" className="mt-2 text-red-800">
                {message(errors.year.message)}
              </p>
            )}
          </div>
        </fieldset>
        <fieldset disabled={locked} className={`${cardClass} space-y-4`}>
          <legend className="sr-only">{t.artImage}</legend>
          <span aria-hidden="true" className={cardLabelClass}>
            {t.artImage}
            <span className="ml-1 text-red-800">*</span>
          </span>
          {imageName && (
            <img
              src={inlineImagePath(imageName)}
              alt={upload.alt ?? names[active].name}
              className="mx-auto max-h-96 max-w-full rounded-xl"
            />
          )}
          <div className="flex flex-wrap items-center gap-3">
            <label className={pillButtonClass}>
              <UploadIcon />
              {upload.busy ? t.artImageUploading : t.artChooseImage}
              <input
                ref={fileField}
                type="file"
                aria-label={t.artChooseImage}
                aria-describedby="art-image-hint"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file) void chooseImage(file)
                }}
              />
            </label>
            <span id="art-image-hint" className="text-sm text-muted">
              {t.artImageHint}
            </span>
          </div>
          {upload.problem ? (
            <p role="alert" className="text-red-800">
              {upload.problem}
            </p>
          ) : (
            errors.imageName && (
              <p className="text-red-800">
                {message(errors.imageName.message)}
              </p>
            )
          )}
        </fieldset>
        <fieldset disabled={locked} className={cardClass}>
          <legend className="sr-only">{t.artInfo}</legend>
          {translated('info', t.artInfo)}
        </fieldset>
        <div data-dock className={dockClass}>
          <Link
            to={`${picture ? artPicturePath(picture.id) : artPath}${suffix}`}
            className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
          >
            {t.cancel}
          </Link>
          <button type="submit" disabled={locked} className={dockPrimaryClass}>
            {isSubmitting ? t.saving : t.artSave}
          </button>
        </div>
      </form>
      <UnsavedChanges blocker={blocker} saving={locked} />
    </>
  )
}
