import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Link,
  useBlocker,
  useNavigate,
  useSearchParams,
} from 'react-router-dom'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import type { BeerDetail } from '../../api/contracts'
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
import { UnsavedChanges } from '../elements/UnsavedChanges'
import { beerJoyPath, beerPath } from '../../utils/paths'
import { beerKeys, beersApi } from './queries'

const imageLimit = 5
const fieldNames = ['name', 'sort', 'kind', 'origin', 'brewed'] as const
const required = z
  .string()
  .trim()
  .min(1, 'requiredField')
  .refine((value) => value.length <= 100, 'beerTextLimit')
const within = (limit: number, problem: string) =>
  z.number(problem).min(0, problem).max(limit, problem)
const beerSchema = z.object({
  brand: z
    .string()
    .trim()
    .min(1, 'requiredField')
    .refine((value) => value.length <= 100, 'beerBrandLimit'),
  strength: within(100, 'beerStrengthRange'),
  sugarFree: z.boolean(),
  rating: within(10, 'beerRatingRange'),
  imageNames: z.array(z.string()).max(imageLimit),
  translations: z
    .array(
      z.object({
        languageCode: z.enum(languages),
        name: z
          .string()
          .trim()
          .refine((value) => value.length <= 255, 'titleLimit'),
        sort: required,
        kind: required,
        origin: required,
        brewed: required,
      }),
    )
    .length(3),
})
type BeerValues = z.infer<typeof beerSchema>
type Index = 0 | 1 | 2
const inputClass =
  'mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-lg aria-invalid:border-red-800'
const oneDecimal = (value: number) => Math.round(value * 10) / 10

function initialValues(beer?: BeerDetail): BeerValues {
  return {
    brand: beer?.brand ?? '',
    // An empty number field reads as NaN, which the form reports as missing.
    strength: beer?.strength ?? NaN,
    sugarFree: beer?.sugarFree ?? false,
    rating: beer?.rating ?? NaN,
    imageNames: beer?.imageNames ?? [],
    translations: languages.map((languageCode) => {
      const saved = beer?.translations.find(
        (entry) => entry.languageCode === languageCode,
      )
      return {
        languageCode,
        name: saved?.name ?? '',
        sort: saved?.sort ?? '',
        kind: saved?.kind ?? '',
        origin: saved?.origin ?? '',
        brewed: saved?.brewed ?? '',
      }
    }),
  }
}

export function BeerForm({
  beer,
  headerSlot,
}: {
  beer?: BeerDetail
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
  } = useForm<BeerValues>({
    resolver: zodResolver(beerSchema),
    defaultValues: initialValues(beer),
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
  async function submit(values: BeerValues) {
    setSaveError(null)
    const body = {
      ...values,
      strength: oneDecimal(values.strength),
      rating: oneDecimal(values.rating),
    }
    try {
      const result = beer
        ? await beersApi.update(beer.id, body)
        : await beersApi.create(body)
      client.setQueryData(beerKeys.detail(result.id), result)
      void client.invalidateQueries({ queryKey: beerKeys.list })
      saved.current = true
      if (blocker.state === 'blocked') blocker.reset()
      void navigate(`${beerPath(result.id)}?language=${languages[active]}`, {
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
        >
          <label htmlFor={id} className={cardLabelClass}>
            {label}
            {field !== 'name' && star}
          </label>
          <input
            id={id}
            {...register(`translations.${index}.${field}`)}
            lang={code.toLowerCase()}
            aria-required={field !== 'name'}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            className={inputClass}
          />
          {error && (
            <p id={`${id}-error`} className="mt-2 text-red-800">
              {message(error.message)}
            </p>
          )}
        </div>
      )
    })
  }
  /** A number that reads the same in every language. */
  function measured(
    field: 'strength' | 'rating',
    label: string,
    limit: number,
    step: number,
  ) {
    const id = `beer-${field}`
    const error = errors[field]
    return (
      <div>
        <label htmlFor={id} className={cardLabelClass}>
          {label}
          {star}
        </label>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          max={limit}
          step={step}
          {...register(field, { valueAsNumber: true })}
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
        />
        {error && (
          <p id={`${id}-error`} className="mt-2 text-red-800">
            {message(error.message)}
          </p>
        )}
      </div>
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
        <fieldset disabled={locked} className={`${cardClass} space-y-4`}>
          <legend className="sr-only">{t.beerImages}</legend>
          <span aria-hidden="true" className={cardLabelClass}>
            {t.beerImages}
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
                          {t.beerCover}
                        </span>
                      ) : (
                        <button
                          type="button"
                          aria-label={`${t.beerMakeCover}: ${alt}`}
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
                          {t.beerMakeCover}
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={`${t.beerRemoveImage}: ${alt}`}
                        title={t.beerRemoveImage}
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
              {upload.busy ? t.beerImageUploading : t.beerAddImage}
              <input
                ref={fileField}
                type="file"
                aria-label={t.beerAddImage}
                aria-describedby="beer-images-hint"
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
            <span id="beer-images-hint" className="text-sm text-muted">
              {t.beerImagesHint}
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
          <legend className="sr-only">{t.beerData}</legend>
          <div>
            <label htmlFor="beer-brand" className={cardLabelClass}>
              {t.beerBrand}
              {star}
            </label>
            <input
              id="beer-brand"
              {...register('brand')}
              aria-required="true"
              aria-invalid={!!errors.brand}
              aria-describedby={errors.brand ? 'beer-brand-error' : undefined}
              className={inputClass}
            />
            {errors.brand && (
              <p id="beer-brand-error" className="mt-2 text-red-800">
                {message(errors.brand.message)}
              </p>
            )}
          </div>
          {translated('name', t.beerName)}
          {translated('sort', t.beerSort)}
          {translated('kind', t.beerKind)}
          {translated('origin', t.beerOrigin)}
          {translated('brewed', t.beerBrewed)}
          {measured('strength', t.beerStrengthUnit, 100, 0.1)}
          {measured('rating', t.beerRatingScale, 10, 0.5)}
          <label className="flex cursor-pointer items-center gap-3 text-lg font-semibold">
            <input
              type="checkbox"
              {...register('sugarFree')}
              className="size-5 accent-brand"
            />
            {t.beerSugarFree}
          </label>
        </fieldset>
        <div data-dock className={dockClass}>
          <Link
            to={`${beer ? beerPath(beer.id) : beerJoyPath}${suffix}`}
            className="rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
          >
            {t.cancel}
          </Link>
          <button type="submit" disabled={locked} className={dockPrimaryClass}>
            {isSubmitting ? t.saving : t.beerSave}
          </button>
        </div>
      </form>
      <UnsavedChanges blocker={blocker} saving={locked} />
    </>
  )
}
