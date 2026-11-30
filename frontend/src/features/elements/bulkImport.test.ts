import { expect, test } from 'vitest'
import { planImport } from './bulkImport'

const complete = (title: string) => ({
  EN: { title, content: `${title} explained.` },
  DE: { title: `${title} (DE)`, content: 'Erklärt.' },
  RU: { title: `${title} (RU)`, content: 'Объяснение.', examples: 'пример' },
})
const existing = [
  {
    id: 'http-id',
    slug: 'http',
    titles: { EN: 'HTTP', DE: 'HTTP (DE)', RU: 'HTTP (RU)' },
    updatedAt: '2026-09-01T12:00:00Z',
  },
]

test('planImport creates complete new definitions with empty examples filled in', () => {
  const plan = planImport([complete('DNS')], existing)
  expect(plan.skipped).toEqual([])
  expect(plan.invalid).toBe(0)
  expect(plan.create).toEqual([
    {
      translations: [
        {
          languageCode: 'EN',
          title: 'DNS',
          content: 'DNS explained.',
          examples: '',
        },
        {
          languageCode: 'DE',
          title: 'DNS (DE)',
          content: 'Erklärt.',
          examples: '',
        },
        {
          languageCode: 'RU',
          title: 'DNS (RU)',
          content: 'Объяснение.',
          examples: 'пример',
        },
      ],
    },
  ])
})

test('planImport skips titles that exist already or repeat inside the file', () => {
  const plan = planImport(
    [complete('http'), complete('DNS'), complete('DNS')],
    existing,
  )
  expect(plan.create.map((item) => item.translations[0].title)).toEqual(['DNS'])
  expect(plan.skipped).toEqual(['http', 'DNS'])
})

test('planImport counts definitions that miss a language as incomplete', () => {
  const plan = planImport(
    [{ EN: { title: 'FTP', content: 'Files.' } }, complete('DNS')],
    existing,
  )
  expect(plan.invalid).toBe(1)
  expect(plan.create).toHaveLength(1)
})
