import { expect, test } from 'vitest'
import { selectPictures } from './list'

const stamp = '2026-11-01T10:00:00Z'
const pictures = [
  {
    id: 'a',
    names: { EN: 'The Starry Night', DE: 'Sternennacht' },
    artists: { EN: 'Vincent van Gogh', DE: 'Vincent van Gogh' },
    year: '1889',
    imageName: 'image.jpg',
    museums: {},
    updatedAt: stamp,
  },
  {
    id: 'b',
    names: { EN: 'Mona Lisa', DE: 'Mona Lisa' },
    artists: { EN: 'Leonardo da Vinci', DE: 'Leonardo da Vinci' },
    year: 'c. 1503–1506',
    imageName: 'image.jpg',
    museums: {},
    updatedAt: stamp,
  },
  {
    id: 'c',
    names: { EN: 'Bison', DE: 'Wisent' },
    artists: { EN: 'Unknown', DE: 'Unbekannt' },
    year: 'prehistoric',
    imageName: 'image.jpg',
    museums: {},
    updatedAt: stamp,
  },
  {
    id: 'd',
    names: { EN: 'Girl with a Pearl Earring', DE: 'Das Mädchen' },
    artists: { EN: 'Johannes Vermeer', DE: 'Jan Vermeer' },
    year: '1665',
    imageName: 'image.jpg',
    museums: {},
    updatedAt: stamp,
  },
]
const ids = (
  ...args: Parameters<typeof selectPictures> extends [unknown, ...infer Rest]
    ? Rest
    : never
) => selectPictures(pictures, ...args).map((picture) => picture.id)

test('sorts by name and by artist in the chosen language, in both directions', () => {
  expect(ids('EN', '', { key: 'name', descending: false })).toEqual([
    'c',
    'd',
    'b',
    'a',
  ])
  expect(ids('DE', '', { key: 'name', descending: true })).toEqual([
    'c',
    'a',
    'b',
    'd',
  ])
  expect(ids('DE', '', { key: 'artist', descending: false })).toEqual([
    'd',
    'b',
    'c',
    'a',
  ])
})

test('sorts by the first number of the year and keeps a year without a number last', () => {
  expect(ids('EN', '', { key: 'year', descending: false })).toEqual([
    'b',
    'd',
    'a',
    'c',
  ])
  expect(ids('EN', '', { key: 'year', descending: true })).toEqual([
    'a',
    'd',
    'b',
    'c',
  ])
})

test('searches name, artist and year', () => {
  const sort = { key: 'name', descending: false } as const
  expect(ids('EN', 'vermeer', sort)).toEqual(['d'])
  expect(ids('DE', 'stern', sort)).toEqual(['a'])
  expect(ids('EN', '1503', sort)).toEqual(['b'])
})
