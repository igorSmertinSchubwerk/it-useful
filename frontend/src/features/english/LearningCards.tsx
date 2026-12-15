import { useEffect, useRef, useState } from 'react'
import type { EnglishWord } from '../../api/contracts'
import { useI18n } from '../../i18n/context'
import { dockClass, dockPrimaryClass } from '../elements/formStyles'
import { nextDeck, shuffle } from './learning'
import type { Hint } from './learning'

/**
 * One card at a time: a click turns the hint into the whole entry, the next
 * click brings the next hint. After the last card the deck is shuffled again.
 */
export function LearningCards({
  cards,
  hint,
  onStop,
}: {
  /** At least one entry, each with a text for the hint. */
  cards: EnglishWord[]
  hint: Hint
  onStop: () => void
}) {
  const { t } = useI18n()
  const [deck, setDeck] = useState(() => shuffle(cards))
  const [position, setPosition] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => button.current?.focus(), [])
  const card = deck[position % deck.length]
  function turn() {
    setRevealed(!revealed)
    if (!revealed) return
    if ((position + 1) % deck.length === 0) setDeck(nextDeck(cards, card))
    setPosition(position + 1)
  }
  return (
    <>
      <div aria-live="polite">
        <button
          ref={button}
          type="button"
          onClick={turn}
          className="relative flex min-h-80 w-full cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-3xl border border-line bg-surface p-8 text-center shadow-md transition-shadow hover:shadow-xl"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2 bg-dock"
          />
          {revealed ? (
            <>
              <span
                lang="en"
                className="break-words text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                {card.word}
              </span>
              {card.transcription && (
                <span lang="en" className="text-lg text-muted">
                  {card.transcription}
                </span>
              )}
              <span
                lang="ru"
                className="whitespace-pre-line break-words text-xl font-semibold text-brand sm:text-2xl"
              >
                {card.translation}
              </span>
              {card.synonyms && (
                <span lang="en" className="break-words text-muted">
                  {card.synonyms}
                </span>
              )}
            </>
          ) : (
            <span
              lang={hint === 'translation' ? 'ru' : 'en'}
              className="whitespace-pre-line break-words text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              {card[hint]}
            </span>
          )}
          <span className="mt-4 text-sm text-muted">
            {revealed ? t.englishNext : t.englishReveal}
          </span>
        </button>
      </div>
      <p className="text-center text-sm text-muted">
        {t.englishCard.replace('{number}', String(position + 1))}
      </p>
      <div data-dock className={dockClass}>
        <button type="button" onClick={onStop} className={dockPrimaryClass}>
          {t.englishStop}
        </button>
      </div>
    </>
  )
}
