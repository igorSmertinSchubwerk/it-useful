import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import type { PercentCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'
import { useI18n } from '../../i18n/context'
import { CropContext } from './cropContext'
import type { CropImage } from './cropContext'
import { coversWholeImage, cropFile } from './cropFile'

type Request = {
  /** Tells two requests apart, so no mark carries over to the next image. */
  id: number
  file: File
  aspect?: number
  resolve: (file: File | null) => void
}

function CropDialog({ file, aspect, resolve }: Omit<Request, 'id'>) {
  const { t } = useI18n()
  const dialog = useRef<HTMLDialogElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const [crop, setCrop] = useState<PercentCrop>()
  const [failed, setFailed] = useState(false)
  const url = useMemo(() => URL.createObjectURL(file), [file])
  useEffect(() => () => URL.revokeObjectURL(url), [url])
  useEffect(() => {
    const node = dialog.current!
    node.showModal()
    return () => node.close()
  }, [])

  function finish(result: File | null) {
    // The browser gives the focus back only when an attached dialog closes.
    dialog.current?.close()
    resolve(result)
  }

  async function use() {
    if (coversWholeImage(crop) || !image.current) return finish(file)
    try {
      finish(await cropFile(file, image.current, crop!))
    } catch {
      setFailed(true)
    }
  }
  return (
    <dialog
      ref={dialog}
      aria-labelledby="crop-heading"
      aria-describedby="crop-hint"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-line bg-surface p-6 text-ink backdrop:bg-black/50"
      onCancel={(event) => {
        event.preventDefault()
        finish(null)
      }}
    >
      <h2 id="crop-heading" className="text-xl font-bold">
        {t.cropTitle}
      </h2>
      <p id="crop-hint" className="mt-2 text-muted">
        {t.cropHint}
      </p>
      <div className="mt-4 text-center">
        <ReactCrop
          crop={crop}
          onChange={(_pixels, percent) => setCrop(percent)}
          ariaLabels={{
            cropArea: t.cropArea,
            nwDragHandle: t.cropArea,
            nDragHandle: t.cropArea,
            neDragHandle: t.cropArea,
            eDragHandle: t.cropArea,
            seDragHandle: t.cropArea,
            sDragHandle: t.cropArea,
            swDragHandle: t.cropArea,
            wDragHandle: t.cropArea,
          }}
        >
          <img
            ref={image}
            src={url}
            alt={file.name}
            className="max-h-[60vh] max-w-full"
            // A file the browser cannot show has no part to choose. It passes
            // on unchanged, and the place that asked reports the broken image.
            onError={() => finish(file)}
            onLoad={(event) => {
              if (!aspect) return
              const { width, height } = event.currentTarget
              setCrop(
                centerCrop(
                  makeAspectCrop(
                    { unit: '%', width: 100 },
                    aspect,
                    width,
                    height,
                  ),
                  width,
                  height,
                ),
              )
            }}
          />
        </ReactCrop>
      </div>
      {failed && (
        <p role="alert" className="mt-3 text-red-800">
          {t.cropFailed}
        </p>
      )}
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => finish(null)}
          className="cursor-pointer rounded border border-line px-4 py-2"
        >
          {t.cancel}
        </button>
        <button
          type="button"
          disabled={coversWholeImage(crop)}
          onClick={() => setCrop(undefined)}
          className="cursor-pointer rounded border border-line px-4 py-2 disabled:cursor-default disabled:opacity-50"
        >
          {t.cropWhole}
        </button>
        <button
          type="button"
          autoFocus
          onClick={() => void use()}
          className="ml-auto cursor-pointer rounded bg-brand px-4 py-2 font-semibold text-on-brand"
        >
          {t.cropUse}
        </button>
      </div>
    </dialog>
  )
}

/** Shows the crop step for every image the pages below hand to useCropImage. */
export function CropProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<Request | null>(null)
  const count = useRef(0)
  const cropImage = useCallback<CropImage>(
    (file, options) =>
      new Promise((resolve) => {
        const id = ++count.current
        setRequest({
          id,
          file,
          aspect: options?.aspect,
          resolve: (result) => {
            // A late second answer must not remove the step of the next image.
            setRequest((current) => (current?.id === id ? null : current))
            resolve(result)
          },
        })
      }),
    [],
  )
  return (
    <CropContext value={cropImage}>
      {children}
      {request && (
        <CropDialog
          key={request.id}
          file={request.file}
          aspect={request.aspect}
          resolve={request.resolve}
        />
      )}
    </CropContext>
  )
}
