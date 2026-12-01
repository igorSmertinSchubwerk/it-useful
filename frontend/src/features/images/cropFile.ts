import type { PercentCrop } from 'react-image-crop'

/** True when the mark leaves nothing out, so the file can go up untouched. */
export function coversWholeImage(crop: PercentCrop | undefined) {
  return (
    !crop ||
    crop.width <= 0 ||
    crop.height <= 0 ||
    (crop.width >= 99.5 && crop.height >= 99.5)
  )
}

/** Cuts the marked part out of the image, in the image's own resolution and type. */
export function cropFile(
  file: File,
  image: HTMLImageElement,
  crop: PercentCrop,
): Promise<File> {
  const width = Math.max(1, Math.round((crop.width / 100) * image.naturalWidth))
  const height = Math.max(
    1,
    Math.round((crop.height / 100) * image.naturalHeight),
  )
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  canvas
    .getContext('2d')!
    .drawImage(
      image,
      Math.round((crop.x / 100) * image.naturalWidth),
      Math.round((crop.y / 100) * image.naturalHeight),
      width,
      height,
      0,
      0,
      width,
      height,
    )
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(new File([blob], file.name, { type: blob.type }))
          : reject(new Error('The image could not be cut')),
      file.type,
      0.92,
    ),
  )
}
