import type { EnglishWord } from '../../api/contracts'

export const phrases = 'PHRASES'
export const chapters = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', phrases]

/** The chapter of an address like /english/a or /english/phrases, if there is one. */
export function parseChapter(param = '') {
  const chapter = param.toUpperCase()
  return chapters.includes(chapter) ? chapter : null
}

export type WordSort = {
  key: 'fresh' | 'word' | 'translation'
  descending: boolean
}

const english = new Intl.Collator('en', { sensitivity: 'base' })
const russian = new Intl.Collator('ru', { sensitivity: 'base' })

/** The entries with the search in word, synonyms or translation, in the chosen order, ties by word. */
export function selectWords(
  words: EnglishWord[],
  search: string,
  sort: WordSort,
) {
  const needle = search.trim().toLocaleLowerCase()
  const compare = {
    fresh: (a: EnglishWord, b: EnglishWord) =>
      Number(b.fresh) - Number(a.fresh),
    word: (a: EnglishWord, b: EnglishWord) => english.compare(a.word, b.word),
    translation: (a: EnglishWord, b: EnglishWord) =>
      russian.compare(a.translation, b.translation),
  }[sort.key]
  return words
    .filter((word) =>
      [word.word, word.synonyms, word.translation].some((text) =>
        text?.toLocaleLowerCase().includes(needle),
      ),
    )
    .sort(
      (a, b) =>
        compare(a, b) * (sort.descending ? -1 : 1) ||
        english.compare(a.word, b.word) ||
        a.id.localeCompare(b.id),
    )
}
