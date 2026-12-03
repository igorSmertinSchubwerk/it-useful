import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useSearchParams } from 'react-router-dom'
import type { LanguageCode, PlantCareEntry } from '../../api/contracts'
import { useCanEdit } from '../auth/context'
import { useI18n } from '../../i18n/context'
import { localizeApiError } from '../../i18n/errors'
import { plantPath } from '../../utils/paths'
import { formatDay, today } from './list'
import { plantKeys, plantsApi } from './queries'

const headClass =
  'whitespace-nowrap bg-canvas px-3 py-3 text-left shadow-[inset_0_-1px_0_var(--color-line)]'
const cellClass = 'px-3 py-3 align-top'

/**
 * Calendar entries as a table in the chosen content language. The calendar of
 * all plants names the plant in each row, a plant's own calendar does not.
 */
export function CareTable({
  entries,
  contentLanguage,
  label,
  showPlant,
}: {
  entries: PlantCareEntry[]
  contentLanguage: LanguageCode
  label: string
  showPlant: boolean
}) {
  const canEdit = useCanEdit()
  const { t, language } = useI18n()
  const client = useQueryClient()
  const [params] = useSearchParams()
  const suffix = params.size ? `?${params.toString()}` : ''
  const lang = contentLanguage.toLowerCase()
  const mutation = useMutation({
    mutationFn: (entry: PlantCareEntry) =>
      plantsApi.markDone(entry.id, entry.doneOn ? null : today()),
    onSuccess: () => client.invalidateQueries({ queryKey: plantKeys.calendar }),
  })
  return (
    <div className="min-w-0 overflow-auto">
      {mutation.isError && (
        <p role="alert" className="px-3 py-2 text-red-800">
          {localizeApiError(mutation.error, language).message}
        </p>
      )}
      {/* Words wrap between, never inside, so a narrow screen scrolls the table instead. */}
      <table className="w-full [overflow-wrap:normal] text-sm max-md:min-w-[640px]">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            <th scope="col" className={headClass}>
              {t.careDate}
            </th>
            {showPlant && (
              <th scope="col" className={headClass}>
                {t.carePlant}
              </th>
            )}
            <th scope="col" className={headClass}>
              {t.careKind}
            </th>
            <th scope="col" className={headClass}>
              {t.careLocation}
            </th>
            <th scope="col" className={headClass}>
              {t.careAction}
            </th>
            <th scope="col" className={headClass}>
              {t.careStatus}
            </th>
            {canEdit && (
              <th scope="col" className={`${headClass} w-px`}>
                {t.actions}
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => {
            const text = entry.texts[contentLanguage]
            return (
              <tr key={entry.id} className="border-b border-line last:border-0">
                <td className={`${cellClass} whitespace-nowrap font-semibold`}>
                  {formatDay(entry.dueOn)}
                </td>
                {showPlant && (
                  <td className={cellClass}>
                    <Link
                      to={`${plantPath(entry.plantId)}${suffix}`}
                      className="font-semibold text-brand"
                      lang={lang}
                    >
                      {`${t.plantNo} ${entry.plantNumber} ${entry.plantNames[contentLanguage] ?? ''}`}
                    </Link>
                  </td>
                )}
                <td className={`${cellClass} whitespace-nowrap`}>
                  {t[`care${entry.kind}`]}
                </td>
                <td className={cellClass} lang={lang}>
                  {text?.location}
                </td>
                <td className={cellClass} lang={lang}>
                  {text?.action}
                  {text?.precaution && (
                    <span className="mt-1 block text-muted">
                      {text.precaution}
                    </span>
                  )}
                </td>
                <td className={cellClass}>
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${entry.doneOn ? 'bg-brand text-on-brand' : 'border border-line'}`}
                  >
                    {entry.doneOn ? t.careDone : t.carePlanned}
                  </span>
                  {entry.doneOn && entry.doneOn !== entry.dueOn && (
                    <span className="mt-1 block">
                      {formatDay(entry.doneOn)}
                    </span>
                  )}
                  {text?.note && (
                    <span className="mt-1 block text-muted" lang={lang}>
                      {text.note}
                    </span>
                  )}
                </td>
                {canEdit && (
                  <td className={cellClass}>
                    <button
                      type="button"
                      disabled={mutation.isPending}
                      className="cursor-pointer whitespace-nowrap rounded-full border border-line px-3 py-1 font-semibold hover:bg-canvas disabled:opacity-50"
                      onClick={() => mutation.mutate(entry)}
                    >
                      {entry.doneOn ? t.careMarkUndone : t.careMarkDone}
                    </button>
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
