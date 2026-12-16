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
import type { PlantDetail } from '../../api/contracts'
import { TrashIcon, UploadIcon } from '../../components/icons'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import type { MessageKey } from '../../i18n/messages'
import { languages } from '../../schemas/elementSchema'
import {
  cardClass,
  cardLabelClass,
  deleteIconButtonClass,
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
import { plantPath, plantsPath } from '../../utils/paths'
import { plantKeys, plantsApi } from './queries'

const imageLimit = 5
const fieldNames = ['name', 'passport', 'care'] as const
const text = z.string().refine((value) => value.length <= 50_000, 'textLimit')
const plantSchema = z.object({
  number: z
    .number('plantNumberRange')
    .int('plantNumberRange')
    .min(1, 'plantNumberRange')
    .max(9999, 'plantNumberRange'),
  latinName: z
    .string()
    .trim()
    .refine((value) => value.length <= 255, 'titleLimit'),
  imageNames: z.array(z.string()).max(imageLimit),
  translations: z
    .array(
      z.object({
        languageCode: z.enum(languages),
        name: z
          .string()
          .trim()
          .min(1, 'requiredField')
          .refine((value) => value.length <= 255, 'titleLimit'),
        passport: text,
        care: text,
      }),
    )
    .length(3),
})
type PlantValues = z.infer<typeof plantSchema>
type Index = 0 | 1 | 2
const inputClass =
  'mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg aria-invalid:border-red-800'

function initialValues(plant?: PlantDetail): PlantValues {
  return {
    // An empty number field reads as NaN, which the form reports as missing.
    number: plant?.number ?? NaN,
    latinName: plant?.latinName ?? '',
    imageNames: plant?.imageNames ?? [],
    translations: languages.map((languageCode) => {
      const saved = plant?.translations.find(
        (entry) => entry.languageCode === languageCode,
      )
      return {
        languageCode,
        name: saved?.name ?? '',
        passport: saved?.passport ?? '',
        care: saved?.care ?? '',
      }
    }),
  }
}

export function PlantForm({
  plant,
  headerSlot,
}: {
  plant?: PlantDetail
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
  const [upload, setUpload] = useState<{ busy: boolean; problem?: string }>({
    busy: false,
  })
  /** The file names of the images chosen in this visit, by stored name. */
  const [fileNames, setFileNames] = useState<Record<string, string>>({})
  const saved = useRef(false)
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<PlantValues>({
    resolver: zodResolver(plantSchema),
    defaultValues: initialValues(plant),
    shouldFocusError: false,
  })
  const imageNames = useWatch({ control, name: 'imageNames' })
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
  const setImages = (next: string[]) =>
    setValue('imageNames', next, { shouldDirty: true })

  async function addImage(file: File) {
    const invalid = validateImageFile(file)
    if (invalid) return setUpload({ busy: false, problem: t[invalid] })
    // The card shows three wide and four high, so that is the first proposal.
    const picked = await cropImage(file, { aspect: 3 / 4 })
    if (!picked) return
    setUpload({ busy: true })
    try {
      const name = (await uploadInlineImage(picked)).split('/').pop()!
      setFileNames((known) => ({
        ...known,
        [name]: file.name.replace(/\.[^.]*$/, ''),
      }))
      setImages([...imageNames, name])
      setUpload({ busy: false })
    } catch (error) {
      setUpload({
        busy: false,
        problem: localizeApiError(error, language).message,
      })
    }
  }
  async function submit(values: PlantValues) {
    setSaveError(null)
    const body = { ...values, latinName: values.latinName || null }
    try {
      const result = plant
        ? await plantsApi.update(plant.id, body)
        : await plantsApi.create(body)
      client.setQueryData(plantKeys.detail(result.id), result)
      void client.invalidateQueries({ queryKey: plantKeys.all })
      saved.current = true
      if (blocker.state === 'blocked') blocker.reset()
      void navigate(`${plantPath(result.id)}?language=${languages[active]}`, {
        replace: true,
      })
    } catch (error) {
      setSaveError(error)
    }
  }
  const suffix = params.size ? `?${params.toString()}` : ''
  const failed = Object.keys(errors).length > 0
  const message = (code?: string) => t[code as MessageKey]
  const star = (
    <span aria-hidden="true" className="ml-1 text-red-800">
      *
    </span>
  )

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
          className={field === 'name' ? undefined : 'sm:col-span-2'}
        >
          <label id={`${id}-label`} htmlFor={id} className={cardLabelClass}>
            {label}
            {field === 'name' && star}
          </label>
          {field === 'name' ? (
            <input
              id={id}
              {...register(`translations.${index}.name`)}
              lang={code.toLowerCase()}
              aria-required="true"
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              className={inputClass}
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
        <fieldset disabled={locked} className={`${cardClass} space-y-4`}>
          <legend className="sr-only">{t.plantImages}</legend>
          <span aria-hidden="true" className={cardLabelClass}>
            {t.plantImages}
          </span>
          {imageNames.length > 0 && (
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {imageNames.map((name, index) => {
                const alt = fileNames[name] ?? String(index + 1)
                return (
                  <li
                    key={`${name}-${index}`}
                    className="flex flex-col gap-2 rounded-xl border border-line p-2"
                  >
                    <img
                      src={inlineImagePath(name)}
                      alt={alt}
                      className="aspect-[3/4] w-full rounded-lg bg-canvas object-cover"
                    />
                    <div className="flex items-center justify-between gap-2">
                      {index === 0 ? (
                        <span className="rounded-full bg-brand px-3 py-1 text-sm font-bold text-on-brand">
                          {t.plantCover}
                        </span>
                      ) : (
                        <button
                          type="button"
                          aria-label={`${t.plantMakeCover}: ${alt}`}
                          className="cursor-pointer rounded-full border border-line px-3 py-1 text-sm font-semibold hover:bg-canvas"
                          onClick={() =>
                            setImages([
                              name,
                              ...imageNames.filter(
                                (_, position) => position !== index,
                              ),
                            ])
                          }
                        >
                          {t.plantMakeCover}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={`${t.plantRemoveImage}: ${alt}`}
                        title={t.plantRemoveImage}
                        className={deleteIconButtonClass}
                        onClick={() =>
                          setImages(
                            imageNames.filter(
                              (_, position) => position !== index,
                            ),
                          )
                        }
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <label className={pillButtonClass}>
              <UploadIcon />
              {upload.busy ? t.plantImageUploading : t.plantAddImage}
              <input
                ref={fileField}
                type="file"
                aria-label={t.plantAddImage}
                aria-describedby="plant-images-hint"
                accept="image/jpeg,image/png,image/webp"
                disabled={imageNames.length >= imageLimit}
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file) void addImage(file)
                }}
              />
            </label>
            <span id="plant-images-hint" className="text-sm text-muted">
              {t.plantImagesHint}
            </span>
          </div>
          {upload.problem && (
            <p role="alert" className="text-red-800">
              {upload.problem}
            </p>
          )}
        </fieldset>
        <fieldset
          disabled={locked}
          className={`${cardClass} grid gap-5 sm:grid-cols-2`}
        >
          <legend className="sr-only">{t.plantData}</legend>
          <div>
            <label htmlFor="plant-number" className={cardLabelClass}>
              {t.plantNumber}
              {star}
            </label>
            <input
              id="plant-number"
              type="number"
              inputMode="numeric"
              min={1}
              max={9999}
              step={1}
              {...register('number', { valueAsNumber: true })}
              aria-required="true"
              aria-invalid={!!errors.number}
              aria-describedby={
                errors.number ? 'plant-number-error' : undefined
              }
              className={inputClass}
            />
            {errors.number && (
              <p id="plant-number-error" className="mt-2 text-red-800">
                {message(errors.number.message)}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="plant-latin" className={cardLabelClass}>
              {t.plantLatinName}
            </label>
            <input
              id="plant-latin"
              {...register('latinName')}
              lang="la"
              aria-invalid={!!errors.latinName}
              aria-describedby={
                errors.latinName ? 'plant-latin-error' : undefined
              }
              className={inputClass}
            />
            {errors.latinName && (
              <p id="plant-latin-error" className="mt-2 text-red-800">
                {message(errors.latinName.message)}
              </p>
            )}
          </div>
          {translated('name', t.plantName)}
          {translated('passport', t.plantPassport)}
          {translated('care', t.plantCare)}
        </fieldset>
        <div data-dock className={dockClass}>
          <Link
            to={`${plant ? plantPath(plant.id) : plantsPath}${suffix}`}
            className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
          >
            {t.cancel}
          </Link>
          <button type="submit" disabled={locked} className={dockPrimaryClass}>
            {isSubmitting ? t.saving : t.plantSave}
          </button>
        </div>
      </form>
      <UnsavedChanges blocker={blocker} saving={locked} />
    </>
  )
}
