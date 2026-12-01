export const cardClass =
  'min-w-0 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6'
export const cardLabelClass =
  'block text-sm font-semibold uppercase tracking-wide text-muted'
export const pillButtonClass =
  'inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 font-semibold hover:bg-canvas has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand has-disabled:cursor-default has-disabled:opacity-50'
const iconButtonShape =
  'inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line disabled:cursor-default disabled:opacity-50'
export const iconButtonClass = `${iconButtonShape} hover:bg-canvas`
// A table row already turns to the canvas colour on hover, so these two fill
// with their own colour to stay visible on it.
export const editIconButtonClass = `${iconButtonShape} text-brand hover:border-brand hover:bg-brand hover:text-on-brand`
export const deleteIconButtonClass = `${iconButtonShape} text-red-800 hover:border-red-700 hover:bg-red-700 hover:text-white`
export const dockClass =
  'sticky bottom-4 z-20 mx-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl bg-dock p-2 text-dock-ink shadow-[0_22px_48px_-14px_rgb(15_23_42/0.45),0_6px_16px_-6px_rgb(15_23_42/0.25)] ring-1 ring-black/5 sm:rounded-full'
// Outlined, because a filled pill is how the top menu marks the open section.
export const dockPrimaryClass =
  'inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-dock-ink px-5 py-1.5 font-semibold text-dock-ink hover:bg-black/25 disabled:cursor-default disabled:opacity-50'
