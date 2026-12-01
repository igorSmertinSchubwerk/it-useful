import { createContext, useContext } from 'react'

/**
 * Asks which part of a chosen image to show.
 * Resolves with the image to upload, or with null when the choice was cancelled.
 */
export type CropImage = (
  file: File,
  options?: {
    /** Width divided by height of the first proposal. */ aspect?: number
  },
) => Promise<File | null>

// Outside the provider there is nobody to ask, so the image passes unchanged.
export const CropContext = createContext<CropImage>((file) =>
  Promise.resolve(file),
)

export function useCropImage() {
  return useContext(CropContext)
}
