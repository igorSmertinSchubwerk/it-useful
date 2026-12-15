import { ApiError } from '../api/errors'
import { messages } from './messages'
import type { MessageKey, UiLanguage } from './messages'

const errorKeys: Record<string, MessageKey> = {
  validation_failed: 'errorValidation',
  malformed_request: 'errorMalformed',
  element_not_found: 'errorElementMissing',
  image_not_found: 'errorImageMissing',
  md_file_not_found: 'errorMdFileMissing',
  history_article_not_found: 'errorHistoryArticleMissing',
  art_picture_not_found: 'errorArtPictureMissing',
  beer_not_found: 'errorBeerMissing',
  english_word_not_found: 'errorEnglishWordMissing',
  plant_not_found: 'errorPlantMissing',
  plant_care_entry_not_found: 'errorPlantCareEntryMissing',
  plant_number_taken: 'errorPlantNumberTaken',
  invalid_image: 'errorImage',
  duplicate_slug: 'errorSlug',
  duplicate_image_order: 'errorOrder',
  image_limit_reached: 'errorImageLimit',
  data_conflict: 'errorConflict',
  upload_too_large: 'errorUpload',
  storage_error: 'errorStorage',
  internal_error: 'errorServer',
  network_error: 'errorNetwork',
  invalid_response: 'errorResponse',
}

// Never display unlocalized server text as an interface message.
export function localizeApiError(error: unknown, language: UiLanguage) {
  const t = messages[language]
  if (!(error instanceof ApiError))
    return { message: t.errorGeneric, fieldErrors: [] }
  const key = Object.hasOwn(errorKeys, error.code)
    ? errorKeys[error.code]
    : undefined
  const fallback =
    error.status !== null && error.status >= 500
      ? 'errorServer'
      : 'errorGeneric'
  return {
    message: t[key ?? fallback],
    fieldErrors: error.fieldErrors.map(({ field }) => ({
      field,
      message: t.errorField,
    })),
  }
}
