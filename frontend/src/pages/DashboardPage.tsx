import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { LanguageCode } from '../api/contracts'
import { formatCount } from '../features/dashboard/counts'
import { selectElements } from '../features/elements/list'
import { useElements } from '../features/elements/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { definitionsPath, elementPath } from '../utils/paths'

const alertChip =
  'justify-self-start rounded-xl bg-surface px-3 py-2 text-red-800'

function DashboardCard({
  id,
  title,
  linkLabel,
  to,
  children,
}: {
  id: string
  title: string
  linkLabel: string
  to: string
  children: ReactNode
}) {
  return (
    <section
      aria-labelledby={id}
      data-tile
      className="flex flex-col rounded-[28px] bg-tile-1 p-7 text-tile-ink sm:p-8"
    >
      <h2 id={id} className="text-2xl font-extrabold tracking-tight">
        {title}
      </h2>
      <div className="mt-4 grid flex-1 content-start gap-3">{children}</div>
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
  const latest = selectElements(
    query.data ?? [],
    contentLanguage,
    '',
    'newest',
  ).slice(0, 3)
  return (
    <DashboardCard
      id="dashboard-definitions"
      title={t.itDefinitions}
      linkLabel={t.openItDefinitions}
      to={definitionsPath}
    >
      {query.isPending && <p role="status">{t.loading}</p>}
      {query.isError && (
        <p role="alert" className={alertChip}>
          {localizeApiError(query.error, language).message}
        </p>
      )}
      {query.data && (
        <>
          <p className="text-5xl font-extrabold tracking-tight">
            {formatCount(language, query.data.length, {
              one: t.definitionsOne,
              few: t.definitionsFew,
              many: t.definitionsMany,
              other: t.definitionsOther,
            })}
          </p>
          {latest.length === 0 ? (
            <p>{t.empty}</p>
          ) : (
            <>
              <h3 className="font-semibold">{t.recentlyChanged}</h3>
              <ul className="grid gap-1">
                {latest.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={elementPath(item.id)}
                      className="font-bold hover:opacity-70"
                    >
                      {item.titles[contentLanguage]?.trim() || item.slug}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </DashboardCard>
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
      </div>
    </>
  )
}
