import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronIcon } from './icons'

/** A card whose heading opens and closes its content. It starts closed. */
export function Accordion({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <section className="min-w-0 rounded-2xl border border-line bg-surface shadow-sm">
      <h2 className="text-2xl font-bold text-brand">
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl px-5 py-4 text-left hover:bg-canvas sm:px-6"
          onClick={() => setOpen(!open)}
        >
          {title}
          <span
            aria-hidden="true"
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          >
            <ChevronIcon />
          </span>
        </button>
      </h2>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        hidden={!open}
        className="min-w-0 border-t border-line"
      >
        {children}
      </div>
    </section>
  )
}
