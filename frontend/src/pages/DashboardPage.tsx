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
import { phrases } from '../features/english/list'
import {
  useEnglishChapters,
  useEnglishWords,
} from '../features/english/queries'
import { usePlants } from '../features/plants/queries'
import type { Section } from '../utils/sections'
import {
  artPath,
  artPicturePath,
  beerJoyPath,
  beerPath,
  definitionsPath,
  elementPath,
  englishChapterPath,
  englishPath,
  historyArticlePath,
  historyPath,
  mdFilePath,
  mdRunnerPath,
  plantPath,
  plantsPath,
} from '../utils/paths'

const alertChip =
  'justify-self-start rounded-xl bg-surface px-3 py-2 text-red-800'

/**
 * One row per section of the main menu: its size, its latest entries and a
 * way in. The row keeps the dashboard colours. Its stripe, entry chips and
 * button take the colours of the section it opens.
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
      className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-line py-4 pl-4 pr-5 text-ink shadow-sm sm:flex-nowrap"
    >
      <div
        aria-hidden="true"
        data-section={section}
        className="w-1 self-stretch rounded-full bg-dock"
      />
      <div className="w-40 shrink-0">
        <h2 id={id} className="font-extrabold tracking-tight text-brand">
          {title}
        </h2>
        {query.isPending && (
          <p role="status" className="text-sm text-muted">
            {loading}
          </p>
        )}
        {count !== undefined && <p className="text-sm text-muted">{count}</p>}
      </div>
      <div data-section={section} className="min-w-0 flex-1 basis-48">
        {query.isError && (
          <p role="alert" className={alertChip}>
            {localizeApiError(query.error, language).message}
          </p>
        )}
        {count !== undefined &&
          (latest.length === 0 ? (
            <p className="text-sm text-muted">{empty}</p>
          ) : (
            <>
              <h3 className="sr-only">{t.recentlyChanged}</h3>
              <ul className="flex flex-wrap gap-1.5 text-xs">
                {latest.map((item) => (
                  <li key={item.to} className="min-w-0">
                    <Link
                      to={item.to}
                      className="block max-w-56 truncate rounded-full bg-canvas px-2.5 py-1 font-bold text-brand hover:opacity-75"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ))}
      </div>
      <Link
        to={to}
        data-section={section}
        aria-label={linkLabel}
        className="shrink-0 rounded-full bg-dock px-4 py-1.5 text-sm font-bold text-dock-ink hover:opacity-85 active:opacity-70"
      >
        {t.open}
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

function PlantsCard() {
  const { t, language } = useI18n()
  const query = usePlants()
  return (
    <SectionCard
      id="dashboard-plants"
      section="plants"
      title={t.plants}
      linkLabel={t.openPlants}
      to={plantsPath}
      query={query}
      loading={t.plantsLoading}
      count={
        query.data &&
        formatCount(language, query.data.length, {
          one: t.plantsOne,
          few: t.plantsFew,
          many: t.plantsMany,
          other: t.plantsOther,
        })
      }
      empty={t.plantsEmpty}
      latest={[...(query.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({
          to: plantPath(item.id),
          label: item.names.EN ?? '',
        }))}
    />
  )
}

function EnglishCard() {
  const { t, language } = useI18n()
  const query = useEnglishChapters()
  const fresh = useEnglishWords({ fresh: true })
  const words = query.data
    ?.filter((item) => item.chapter !== phrases)
    .reduce((sum, item) => sum + item.count, 0)
  return (
    <SectionCard
      id="dashboard-english"
      section="english"
      title={t.english}
      linkLabel={t.openEnglish}
      to={englishPath}
      // The count stays visible when only the fresh words fail to load.
      query={fresh.isError ? fresh : query}
      loading={t.englishLoading}
      count={
        words === undefined
          ? undefined
          : formatCount(language, words, {
              one: t.englishWordsOne,
              few: t.englishWordsFew,
              many: t.englishWordsMany,
              other: t.englishWordsOther,
            })
      }
      empty={words === 0 ? t.englishEmpty : fresh.data ? t.englishNoFresh : ''}
      latest={[...(fresh.data ?? [])]
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 3)
        .map((item) => ({
          to: `${englishChapterPath(item.chapter)}?search=${encodeURIComponent(item.word)}`,
          label: item.word,
        }))}
    />
  )
}

export function DashboardPage() {
  const { t } = useI18n()
  return (
    <>
      {/* The page keeps its title for screen readers, the site name in the dock already shows where you are. */}
      <h1 className="sr-only">{t.dashboard}</h1>
      <div className="grid gap-4">
        <DefinitionsCard />
        <MdRunnerCard />
        <HistoryCard />
        <ArtCard />
        <BeerJoyCard />
        <PlantsCard />
        <EnglishCard />
      </div>
    </>
  )
}
