import { z } from 'zod'

// Mirror the backend DTOs. UUIDs and ISO timestamps remain strings in the UI.
export const languageCodeSchema = z.enum(['EN', 'DE', 'RU'])
export type LanguageCode = z.infer<typeof languageCodeSchema>
export const translationSchema = z.object({
  languageCode: languageCodeSchema,
  title: z.string(),
  content: z.string(),
  examples: z.string().nullable(),
})
export const imageSchema = z.object({
  id: z.string(),
  fileName: z.string(),
  contentType: z.string(),
  altText: z.string().nullable(),
  displayOrder: z.number().int().nonnegative(),
  createdAt: z.string(),
})
export const elementListSchema = z.object({
  id: z.string(),
  slug: z.string(),
  titles: z.partialRecord(languageCodeSchema, z.string()),
  updatedAt: z.string(),
})
export const elementDetailSchema = z.object({
  id: z.string(),
  slug: z.string(),
  translations: z.array(translationSchema),
  images: z.array(imageSchema),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export type ElementListItem = z.infer<typeof elementListSchema>
export type ElementDetail = z.infer<typeof elementDetailSchema>
export type ElementImage = z.infer<typeof imageSchema>
export interface ElementWriteRequest {
  slug: string
  translations: {
    languageCode: LanguageCode
    title: string
    content: string
    examples?: string | null
  }[]
}
export interface ImageUpdateRequest {
  // Backend replaces altText even when only the order is changed.
  altText: string | null
  displayOrder?: number | null
}
export interface ImageUploadRequest {
  file: File
  altText?: string
  displayOrder?: number
}

export const mdFileListSchema = z.object({
  id: z.string(),
  name: z.string(),
  updatedAt: z.string(),
})
export const mdFileDetailSchema = mdFileListSchema.extend({
  content: z.string(),
  createdAt: z.string(),
})
export type MdFileListItem = z.infer<typeof mdFileListSchema>
export type MdFileDetail = z.infer<typeof mdFileDetailSchema>
export interface MdFileWriteRequest {
  name: string
  content: string
}

export const historyArticleListSchema = z.object({
  id: z.string(),
  titles: z.partialRecord(languageCodeSchema, z.string()),
  updatedAt: z.string(),
})
export const historyArticleDetailSchema = z.object({
  id: z.string(),
  translations: z.array(
    z.object({
      languageCode: languageCodeSchema,
      title: z.string(),
      info: z.string().nullable(),
      description: z.string().nullable(),
    }),
  ),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export type HistoryArticleListItem = z.infer<typeof historyArticleListSchema>
export type HistoryArticleDetail = z.infer<typeof historyArticleDetailSchema>
export interface HistoryArticleWriteRequest {
  translations: {
    languageCode: LanguageCode
    title: string
    info: string
    description: string
  }[]
}

export const artPictureListSchema = z.object({
  id: z.string(),
  names: z.partialRecord(languageCodeSchema, z.string()),
  artists: z.partialRecord(languageCodeSchema, z.string()),
  museums: z.partialRecord(languageCodeSchema, z.string()),
  year: z.string(),
  imageName: z.string(),
  updatedAt: z.string(),
})
export const artPictureDetailSchema = z.object({
  id: z.string(),
  year: z.string(),
  imageName: z.string(),
  translations: z.array(
    z.object({
      languageCode: languageCodeSchema,
      name: z.string(),
      artist: z.string(),
      info: z.string().nullable(),
      museum: z.string().optional(),
      artistCountry: z.string().optional(),
    }),
  ),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export type ArtPictureListItem = z.infer<typeof artPictureListSchema>
export type ArtPictureDetail = z.infer<typeof artPictureDetailSchema>
export interface ArtPictureWriteRequest {
  year: string
  imageName: string
  translations: {
    languageCode: LanguageCode
    name: string
    artist: string
    info: string
    museum: string
    artistCountry: string
  }[]
}

export const plantListSchema = z.object({
  id: z.string(),
  number: z.number(),
  names: z.partialRecord(languageCodeSchema, z.string()),
  /** A plant that is not identified yet has no Latin name. */
  latinName: z.string().optional(),
  /** The cover. A plant without photos has none. */
  imageName: z.string().optional(),
  updatedAt: z.string(),
})
export const plantDetailSchema = z.object({
  id: z.string(),
  number: z.number(),
  latinName: z.string().optional(),
  imageNames: z.array(z.string()),
  translations: z.array(
    z.object({
      languageCode: languageCodeSchema,
      name: z.string(),
      passport: z.string().optional(),
      care: z.string().optional(),
    }),
  ),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export const plantCareKinds = [
  'CHECK',
  'WATER',
  'SKIP',
  'VISUAL',
  'REPOT',
] as const
export const plantCareEntrySchema = z.object({
  id: z.string(),
  plantId: z.string(),
  plantNumber: z.number(),
  plantNames: z.partialRecord(languageCodeSchema, z.string()),
  dueOn: z.string(),
  kind: z.enum(plantCareKinds),
  /** The day it was done. A planned entry has none. */
  doneOn: z.string().optional(),
  texts: z.partialRecord(
    languageCodeSchema,
    z.object({
      location: z.string().optional(),
      action: z.string().optional(),
      precaution: z.string().optional(),
      note: z.string().optional(),
    }),
  ),
})
export type PlantListItem = z.infer<typeof plantListSchema>
export type PlantDetail = z.infer<typeof plantDetailSchema>
export type PlantCareEntry = z.infer<typeof plantCareEntrySchema>
export type PlantCareKind = (typeof plantCareKinds)[number]
export interface PlantWriteRequest {
  number: number
  latinName: string | null
  imageNames: string[]
  translations: {
    languageCode: LanguageCode
    name: string
    passport: string
    care: string
  }[]
}

export const englishWordSchema = z.object({
  id: z.string(),
  /** A letter from A to Z or PHRASES. */
  chapter: z.string(),
  word: z.string(),
  synonyms: z.string().optional(),
  transcription: z.string().optional(),
  translation: z.string(),
  fresh: z.boolean(),
  updatedAt: z.string(),
})
export const englishChapterSchema = z.object({
  chapter: z.string(),
  count: z.number(),
})
export type EnglishWord = z.infer<typeof englishWordSchema>
export interface EnglishWordRequest {
  chapter: string
  word: string
  synonyms: string
  transcription: string
  translation: string
}

export const beerListSchema = z.object({
  id: z.string(),
  brand: z.string(),
  names: z.partialRecord(languageCodeSchema, z.string()),
  origins: z.partialRecord(languageCodeSchema, z.string()),
  kinds: z.partialRecord(languageCodeSchema, z.string()),
  /** The cover. A beer without images has none. */
  imageName: z.string().optional(),
  strength: z.number(),
  rating: z.number(),
  updatedAt: z.string(),
})
export const beerDetailSchema = z.object({
  id: z.string(),
  brand: z.string(),
  strength: z.number(),
  sugarFree: z.boolean(),
  rating: z.number(),
  imageNames: z.array(z.string()),
  translations: z.array(
    z.object({
      languageCode: languageCodeSchema,
      name: z.string().nullable(),
      sort: z.string(),
      kind: z.string(),
      origin: z.string(),
      brewed: z.string(),
    }),
  ),
  createdAt: z.string(),
  updatedAt: z.string(),
})
export type BeerListItem = z.infer<typeof beerListSchema>
export type BeerDetail = z.infer<typeof beerDetailSchema>
export interface BeerWriteRequest {
  brand: string
  strength: number
  sugarFree: boolean
  rating: number
  imageNames: string[]
  translations: {
    languageCode: LanguageCode
    name: string
    sort: string
    kind: string
    origin: string
    brewed: string
  }[]
}
