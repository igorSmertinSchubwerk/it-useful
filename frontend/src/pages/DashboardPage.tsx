import { Link } from 'react-router-dom'
import type { LanguageCode } from '../api/contracts'
import { formatCount } from '../features/dashboard/counts'
import { selectElements } from '../features/elements/list'
import { useElements } from '../features/elements/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { useMdFiles } from '../features/mdFiles/queries'
import {
  definitionsPath,
  elementPath,
  mdFilePath,
  mdRunnerPath,
} from '../utils/paths'

const alertChip =
  'justify-self-start rounded-xl bg-surface px-3 py-2 text-red-800'

const tileColors = { first: 'bg-tile-1', second: 'bg-tile-2' }

/** One tile per section of the main menu: its size, its latest entries and a way in. */
function SectionCard({
  id,
  tone,
  title,
  linkLabel,
  to,
  query,
  loading,
  count,
  empty,
  latest,
}: {
  id: string
  tone: keyof typeof tileColors
  title: string
  linkLabel: string
  to: string
  query: { isPending: boolean; isError: boolean; error: unknown }
  loading: string
  /** The number of entries in words. Absent until the section has loaded. */
  count?: string
  empty: string
  latest: { to: string; label: string }[]
}) {
  const { t, language } = useI18n()
  return (
    <section
      aria-labelledby={id}
      data-tile
      className={`flex flex-col rounded-[28px] p-7 text-tile-ink sm:p-8 ${tileColors[tone]}`}
    >
      <h2 id={id} className="text-2xl font-extrabold tracking-tight">
        {title}
      </h2>
      <div className="mt-4 grid flex-1 content-start gap-3">
        {query.isPending && <p role="status">{loading}</p>}
        {query.isError && (
          <p role="alert" className={alertChip}>
            {localizeApiError(query.error, language).message}
          </p>
        )}
        {count !== undefined && (
          <>
            <p className="text-5xl font-extrabold tracking-tight">{count}</p>
            {latest.length === 0 ? (
              <p>{empty}</p>
            ) : (
              <>
                <h3 className="font-semibold">{t.recentlyChanged}</h3>
                <ul className="grid gap-1">
                  {latest.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="font-bold hover:opacity-70">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
      <Link
        to={to}
        className="mt-6 self-start rounded-full bg-tile-ink px-5 py-2 font-bold text-white hover:bg-tile-ink/80 active:bg-tile-ink/60"
      >
        {linkLabel}
      </Link>
    </section>
  )
}

function DefinitionsCard() {
  const { t, language } = useI18n()
  const query = useElements()
  // Same default as the definition list: content language is independent of the interface language.
  const contentLanguage: LanguageCode = 'EN'
  return (
    <SectionCard
      id="dashboard-definitions"
      tone="first"
      title={t.itDefinitions}
      linkLabel={t.openItDefinitions}
      to={definitionsPath}
      query={query}
      loading={t.loading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.definitionsOne,
          few: t.definitionsFew,
          many: t.definitionsMany,
          other: t.definitionsOther,
        })
      }
      empty={t.empty}
      latest={selectElements(query.data ?? [], contentLanguage, '', 'newest')
        .slice(0, 3)
        .map((item) => ({
          to: elementPath(item.id),
          label: item.titles[contentLanguage]?.trim() || item.slug,
        }))}
    />
  )
}

function MdRunnerCard() {
  const { t, language } = useI18n()
  const query = useMdFiles()
  return (
    <SectionCard
      id="dashboard-md-runner"
      tone="second"
      title={t.mdRunner}
      linkLabel={t.openMdRunner}
      to={mdRunnerPath}
      query={query}
      loading={t.mdLoading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.mdFilesOne,
          few: t.mdFilesFew,
          many: t.mdFilesMany,
          other: t.mdFilesOther,
        })
      }
      empty={t.mdEmpty}
      latest={[...(query.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({ to: mdFilePath(item.id), label: item.name }))}
    />
  )
}

export function DashboardPage() {
  const { t } = useI18n()
  return (
    <>
      <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
        {t.dashboard}
      </h1>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <DefinitionsCard />
        <MdRunnerCard />
      </div>
    </>
  )
}
