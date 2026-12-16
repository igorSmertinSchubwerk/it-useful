import { expect, test } from 'vitest'
import type { EnglishWord } from '../../api/contracts'
import { cardsFor, nextDeck, shuffle } from './learning'

const entry = (word: Partial<EnglishWord>): EnglishWord => ({
  id: word.word ?? 'id',
  chapter: 'A',
  word: 'word',
  translation: 'слово',
  fresh: false,
  updatedAt: '2026-12-15T12:00:00Z',
  ...word,
})
const words = [
  entry({ word: 'afraid', synonyms: 'scared' }),
  entry({ word: 'apple' }),
  entry({ word: 'timid', chapter: 'T', synonyms: 'shy', fresh: true }),
  entry({ word: 'work out', chapter: 'PHRASES', fresh: true }),
]
const names = (items: EnglishWord[]) => items.map((item) => item.word)

test.each([
  ['all', ['afraid', 'apple', 'timid']],
  ['fresh', ['timid', 'work out']],
  ['phrases', ['work out']],
] as const)('the %s set holds its own entries', (set, expected) => {
  expect(names(cardsFor(words, set, 'word'))).toEqual(expected)
})

test('a synonym hint leaves out entries without synonyms', () => {
  expect(names(cardsFor(words, 'all', 'synonyms'))).toEqual(['afraid', 'timid'])
})

test('shuffle reorders a copy by the random source and keeps every entry', () => {
  const draws = [0, 0.5, 0.99]
  const source = [1, 2, 3, 4]
  // Swaps the last with the first, then 3 with 2, then keeps the second.
  expect(shuffle(source, () => draws.shift()!)).toEqual([4, 3, 2, 1])
  expect(source).toEqual([1, 2, 3, 4])
})

test('a new deck never starts with the card just shown, unless it is the only one', () => {
  // This source leaves the order as it is.
  const keep = () => 0.99
  expect(nextDeck(['a', 'b', 'c'], 'a', keep)).toEqual(['c', 'b', 'a'])
  expect(nextDeck(['a', 'b', 'c'], 'b', keep)).toEqual(['a', 'b', 'c'])
  expect(nextDeck(['a'], 'a', keep)).toEqual(['a'])
})
