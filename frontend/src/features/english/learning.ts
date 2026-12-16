import type { EnglishSelection } from '../../api/english'
import type { EnglishWord } from '../../api/contracts'
import { phrases } from './list'

/** The part of an entry that a card shows first. */
export const hints = ['word', 'translation', 'synonyms'] as const
export type Hint = (typeof hints)[number]

export const cardSets = ['all', 'fresh', 'phrases'] as const
export type CardSet = (typeof cardSets)[number]

/** What to load for a set, so a small set does not fetch the whole vocabulary. */
export const selectionOf: Record<CardSet, EnglishSelection> = {
  all: null,
  fresh: { fresh: true },
  phrases: { chapter: phrases },
}

/** The entries of a set that have something to show as the hint. */
export function cardsFor(words: EnglishWord[], set: CardSet, hint: Hint) {
  const inSet = {
    all: (word: EnglishWord) => word.chapter !== phrases,
    fresh: (word: EnglishWord) => word.fresh,
    phrases: (word: EnglishWord) => word.chapter === phrases,
  }[set]
  return words.filter((word) => inSet(word) && !!word[hint])
}

/** A copy in random order, every order equally likely (Fisher and Yates). */
export function shuffle<T>(items: T[], random: () => number = Math.random) {
  const result = [...items]
  for (let last = result.length - 1; last > 0; last--) {
    const pick = Math.floor(random() * (last + 1))
    ;[result[last], result[pick]] = [result[pick], result[last]]
  }
  return result
}

/** The entries in a new random order that does not start with the one just shown. */
export function nextDeck<T>(cards: T[], shown: T, random?: () => number) {
  const deck = shuffle(cards, random)
  if (deck[0] === shown) {
    const last = deck.length - 1
    ;[deck[0], deck[last]] = [deck[last], deck[0]]
  }
  return deck
}
