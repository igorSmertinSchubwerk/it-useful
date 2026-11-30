import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { ElementListItem } from '../../api/contracts'
import { UploadIcon } from '../../components/icons'
import { useI18n } from '../../i18n/context'
import { toWriteRequest } from '../../schemas/elementSchema'
import { planImport } from './bulkImport'
import { maxImportBytes, parseDefinitionsFile } from './importFile'
import { elementKeys, elementsApi } from './queries'

export type BulkImportOutcome =
  | 'unreadable'
  | { created: number; skipped: string[]; invalid: number; failed: boolean }

/** Dock button that creates every new definition found in one file. */
export function BulkImportButton({
  existing,
  onDone,
}: {
  existing: ElementListItem[]
  onDone: (outcome: BulkImportOutcome) => void
}) {
  const { t } = useI18n()
  const queryClient = useQueryClient()
  const [running, setRunning] = useState(false)
  async function run(file: File) {
    const parsed =
      file.size <= maxImportBytes
        ? parseDefinitionsFile(file.name, await file.text())
        : undefined
    if (!parsed) return onDone('unreadable')
    const plan = planImport(parsed, existing)
    let created = 0
    let failed = false
    for (const values of plan.create) {
      try {
        await elementsApi.create(toWriteRequest(values))
        created++
      } catch {
        failed = true
        break
      }
    }
    await queryClient.invalidateQueries({ queryKey: elementKeys.list })
    onDone({ created, skipped: plan.skipped, invalid: plan.invalid, failed })
  }
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-disabled:cursor-default has-disabled:opacity-50">
      <UploadIcon />
      {running ? t.bulkRunning : t.bulkImport}
      <input
        type="file"
        aria-label={t.bulkImport}
        disabled={running}
        accept=".txt,.md,.xml,.json"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (!file) return
          setRunning(true)
          void run(file).finally(() => setRunning(false))
        }}
      />
    </label>
  )
}

export function BulkImportResult({ outcome }: { outcome: BulkImportOutcome }) {
  const { t } = useI18n()
  if (outcome === 'unreadable' || outcome.failed)
    return (
      <p
        role="alert"
        data-testid="bulk-import-result"
        className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-red-900"
      >
        {outcome === 'unreadable'
          ? t.importInvalid
          : `${t.bulkCreated}: ${outcome.created}. ${t.bulkFailed}`}
      </p>
    )
  return (
    <p
      data-testid="bulk-import-result"
      className="rounded-2xl border border-line bg-surface px-5 py-4 shadow-sm"
    >
      {t.bulkCreated}: {outcome.created}.
      {outcome.skipped.length > 0 &&
        ` ${t.bulkSkipped}: ${outcome.skipped.join(', ')}.`}
      {outcome.invalid > 0 && ` ${t.bulkInvalid}: ${outcome.invalid}.`}
    </p>
  )
}
