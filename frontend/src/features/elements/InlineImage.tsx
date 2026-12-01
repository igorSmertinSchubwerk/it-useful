import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../../i18n/context'

/** An image inside a text. A click shows it on the whole screen. */
export function InlineImage({
  src,
  alt,
  className = 'mx-[2%] inline-block w-[45%] align-top',
}: {
  src: string
  alt: string
  /** The size and place of the image where it is not part of a text. */
  className?: string
}) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <button
        type="button"
        aria-label={alt ? undefined : t.imageEnlarge}
        title={t.imageEnlarge}
        className={`cursor-zoom-in ${className}`}
        onClick={() => setOpen(true)}
      >
        <img src={src} alt={alt} loading="lazy" className="w-full rounded" />
      </button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt || t.imageEnlarge}
            className="fixed inset-0 z-50 grid place-items-center bg-black/85 p-4"
            onClick={close}
          >
            <button
              type="button"
              autoFocus
              aria-label={t.imageClose}
              title={t.imageClose}
              className="cursor-zoom-out outline-white"
              onKeyDown={(event) => {
                if (event.key === 'Escape') close()
              }}
            >
              <img
                src={src}
                alt=""
                className="max-h-[92vh] max-w-full object-contain"
              />
            </button>
          </div>,
          document.body,
        )}
    </>
  )
}
