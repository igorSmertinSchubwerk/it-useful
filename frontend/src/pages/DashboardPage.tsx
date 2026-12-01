import { Link } from 'react-router-dom'
import type { LanguageCode } from '../api/contracts'
import { formatCount } from '../features/dashboard/counts'
import { selectElements } from '../features/elements/list'
import { useElements } from '../features/elements/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { useArtPictures } from '../features/art/queries'
import { useBeers } from '../features/beer/queries'
import { beerTitle } from '../features/beer/list'
import { useHistoryArticles } from '../features/history/queries'
import { useMdFiles } from '../features/mdFiles/queries'
import type { Section } from '../utils/sections'
import {
  artPath,
  artPicturePath,
  beerJoyPath,
  beerPath,
  definitionsPath,
  elementPath,
  historyArticlePath,
  historyPath,
  mdFilePath,
  mdRunnerPath,
} from '../utils/paths'

const alertChip =
  'justify-self-start rounded-xl bg-surface px-3 py-2 text-red-800'

/**
 * One tile per section of the main menu: its size, its latest entries and a
 * way in. The tile carries the section's name, so it takes a pale tint of that
 * section and puts the section's dock colour on its button.
 */
function SectionCard({
  id,
  section,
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
  section: Section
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
      data-section={section}
      className="flex flex-col rounded-[28px] border border-line p-7 text-ink shadow-sm sm:p-8"
    >
      <h2 id={id} className="text-2xl font-extrabold tracking-tight text-brand">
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
        className="mt-6 self-start rounded-full bg-dock px-5 py-2 font-bold text-dock-ink hover:opacity-85 active:opacity-70"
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
      section="definitions"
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
      section="md-runner"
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

function HistoryCard() {
  const { t, language } = useI18n()
  const query = useHistoryArticles()
  return (
    <SectionCard
      id="dashboard-history"
      section="history"
      title={t.history}
      linkLabel={t.openHistory}
      to={historyPath}
      query={query}
      loading={t.historyLoading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.historyOne,
          few: t.historyFew,
          many: t.historyMany,
          other: t.historyOther,
        })
      }
      empty={t.historyEmpty}
      latest={[...(query.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({
          to: historyArticlePath(item.id),
          label: item.titles.EN ?? '',
        }))}
    />
  )
}

function ArtCard() {
  const { t, language } = useI18n()
  const query = useArtPictures()
  return (
    <SectionCard
      id="dashboard-art"
      section="art"
      title={t.art}
      linkLabel={t.openArt}
      to={artPath}
      query={query}
      loading={t.artLoading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.artOne,
          few: t.artFew,
          many: t.artMany,
          other: t.artOther,
        })
      }
      empty={t.artEmpty}
      latest={[...(query.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({
          to: artPicturePath(item.id),
          label: item.names.EN ?? '',
        }))}
    />
  )
}

function BeerJoyCard() {
  const { t, language } = useI18n()
  const query = useBeers()
  return (
    <SectionCard
      id="dashboard-beerjoy"
      section="beerjoy"
      title={t.beerJoy}
      linkLabel={t.openBeerJoy}
      to={beerJoyPath}
      query={query}
      loading={t.beersLoading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.beersOne,
          few: t.beersFew,
          many: t.beersMany,
          other: t.beersOther,
        })
      }
      empty={t.beersEmpty}
      latest={[...(query.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({
          to: beerPath(item.id),
          label: beerTitle(item, 'EN'),
        }))}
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
        <HistoryCard />
        <ArtCard />
        <BeerJoyCard />
      </div>
    </>
  )
}
