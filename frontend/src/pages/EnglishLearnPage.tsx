import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import type { EnglishWord } from '../api/contracts'
import { BackIcon } from '../components/icons'
import { formatCount } from '../features/dashboard/counts'
import {
  cardClass,
  cardLabelClass,
  dockClass,
  dockPrimaryClass,
} from '../features/elements/formStyles'
import { LearningCards } from '../features/english/LearningCards'
import {
  cardSets,
  cardsFor,
  hints,
  selectionOf,
} from '../features/english/learning'
import type { CardSet, Hint } from '../features/english/learning'
import { useEnglishWords } from '../features/english/queries'
import { useI18n } from '../i18n/context'
import { localizeApiError } from '../i18n/errors'
import { englishPath } from '../utils/paths'

function Choice<T extends string>({
  legend,
  name,
  options,
  labels,
  value,
  disabled,
  onChange,
}: {
  legend: string
  name: string
  options: readonly T[]
  labels: Record<T, string>
  value: T
  disabled?: T
  onChange: (value: T) => void
}) {
  return (
    <fieldset className="min-w-0">
      <legend className={cardLabelClass}>{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="cursor-pointer rounded-full border border-line px-4 py-2 font-semibold hover:bg-canvas has-checked:border-brand has-checked:bg-brand has-checked:text-on-brand has-disabled:cursor-default has-disabled:opacity-50 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-brand"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              disabled={option === disabled}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {labels[option]}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function EnglishLearnPage() {
  const { t, language } = useI18n()
  const [hint, setHint] = useState<Hint>('word')
  const [set, setSet] = useState<CardSet>('all')
  // The cards stay as they were at the start, so a refetch cannot change a running round.
  const [session, setSession] = useState<EnglishWord[] | null>(null)
  const query = useEnglishWords(selectionOf[set])
  const cards = query.data && cardsFor(query.data, set, hint)
  const start = useRef<HTMLButtonElement>(null)
  const stopped = useRef(false)
  useEffect(() => {
    if (session === null && stopped.current) start.current?.focus()
  }, [session])
  return (
    <div className="min-w-0 space-y-5">
      <div className={cardClass}>
        <h1
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {t.englishLearn}
        </h1>
        {!session && <p className="mt-4 text-muted">{t.englishLearnNotice}</p>}
      </div>
      {session ? (
        <LearningCards
          cards={session}
          hint={hint}
          onStop={() => {
            stopped.current = true
            setSession(null)
          }}
        />
      ) : (
        <>
          <div className={`${cardClass} space-y-6`}>
            <Choice
              legend={t.englishShowFirst}
              name="hint"
              options={hints}
              labels={{
                word: t.englishWord,
                translation: t.englishTranslation,
                synonyms: t.englishSynonyms,
              }}
              value={hint}
              // Phrases have no synonyms.
              disabled={set === 'phrases' ? 'synonyms' : undefined}
              onChange={setHint}
            />
            <Choice
              legend={t.englishWhichWords}
              name="set"
              options={cardSets}
              labels={{
                all: t.englishSetAll,
                fresh: t.englishSetFresh,
                phrases: t.englishPhrases,
              }}
              value={set}
              onChange={(next) => {
                setSet(next)
                if (next === 'phrases' && hint === 'synonyms') setHint('word')
              }}
            />
            {query.isError && !query.data ? (
              <div role="alert" className="text-red-800">
                <p>{localizeApiError(query.error, language).message}</p>
                <button
                  type="button"
                  disabled={query.isFetching}
                  onClick={() => void query.refetch()}
                  className="mt-2 text-brand"
                >
                  {t.retry}
                </button>
              </div>
            ) : (
              <p role="status" className="text-muted">
                {!cards
                  ? t.englishLoading
                  : cards.length === 0
                    ? t.englishNoCards
                    : formatCount(language, cards.length, {
                        one: t.englishCardsOne,
                        few: t.englishCardsFew,
                        many: t.englishCardsMany,
                        other: t.englishCardsOther,
                      })}
              </p>
            )}
          </div>
          <div data-dock className={dockClass}>
            <Link
              to={englishPath}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold hover:bg-dock-ink/15"
            >
              <BackIcon />
              {t.englishBack}
            </Link>
            <button
              ref={start}
              type="button"
              disabled={!cards?.length}
              className={dockPrimaryClass}
              onClick={() => setSession(cards ?? null)}
            >
              {t.englishStart}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
