import { useEffect, useRef } from 'react'

/**
 * The ref for a file field that gets the focus back after its upload. The form
 * is locked meanwhile, and the browser takes the focus from a locked field.
 */
export function useFocusAfterUpload(uploading: boolean) {
  const field = useRef<HTMLInputElement>(null)
  const uploaded = useRef(false)
  useEffect(() => {
    // Someone who moved on in the meantime keeps their new place.
    if (
      !uploading &&
      uploaded.current &&
      document.activeElement === document.body
    )
      // Someone who scrolled on keeps their view.
      field.current?.focus({ preventScroll: true })
    uploaded.current = uploading
  }, [uploading])
  return field
}
