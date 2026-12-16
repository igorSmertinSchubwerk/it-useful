import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { beforeEach, expect, test } from 'vitest'
import App from '../../App'
import type { EnglishWord } from '../../api/contracts'
import { server } from '../../test/server'

const api = 'http://localhost/api/english-words'
const updatedAt = '2026-12-15T12:00:00Z'
const seed: EnglishWord[] = [
  {
    id: 'afraid-id',
    chapter: 'A',
    word: 'afraid',
    synonyms: 'scared, frightened',
    transcription: '[əˈfreɪd]',
    translation: 'испуганный',
    fresh: false,
    updatedAt,
  },
  {
    id: 'apple-id',
    chapter: 'A',
    word: 'apple',
    transcription: '[æpl]',
    translation: 'яблоко',
    fresh: true,
    updatedAt: '2026-12-15T13:00:00Z',
  },
  {
    id: 'work-out-id',
    chapter: 'PHRASES',
    word: 'work out',
    translation: 'решить\nтренироваться',
    fresh: false,
    updatedAt,
  },
]
let words: EnglishWord[]

beforeEach(() => {
  words = structuredClone(seed)
  server.use(
    http.get(api, ({ request }) => {
      const params = new URL(request.url).searchParams
      const chapter = params.get('chapter')
      const freshOnly = params.get('fresh') === 'true'
      return HttpResponse.json(
        words.filter(
          (word) =>
            (!chapter || word.chapter === chapter) &&
            (!freshOnly || word.fresh),
        ),
      )
    }),
    http.get(`${api}/chapters`, () =>
      HttpResponse.json([
        { chapter: 'A', count: 2 },
        { chapter: 'PHRASES', count: 1 },
      ]),
    ),
    http.post(api, async ({ request }) => {
      const body = (await request.json()) as EnglishWord
      const created = { ...body, id: 'new-id', fresh: true, updatedAt }
      words.push(strip(created))
      return HttpResponse.json(strip(created), { status: 201 })
    }),
    http.put(`${api}/:id`, async ({ request, params }) => {
      const body = (await request.json()) as EnglishWord
      return HttpResponse.json(change(params.id as string, body))
    }),
    http.put(`${api}/:id/fresh`, async ({ request, params }) => {
      const body = (await request.json()) as { fresh: boolean }
      return HttpResponse.json(change(params.id as string, body))
    }),
    http.delete(`${api}/:id`, ({ params }) => {
      words = words.filter((word) => word.id !== params.id)
      return new HttpResponse(null, { status: 204 })
    }),
  )
})

// The API leaves out an absent text instead of sending null.
function strip(word: EnglishWord) {
  return Object.fromEntries(
    Object.entries(word).filter(([, value]) => value !== null),
  ) as EnglishWord
}

function change(id: string, values: Partial<EnglishWord>) {
  const index = words.findIndex((word) => word.id === id)
  words[index] = strip({ ...words[index], ...values })
  return words[index]
}

function mount(path: string, authenticationEnabled = false) {
  const router = createMemoryRouter(
    [
      {
        path: '*',
        element: <App authenticationEnabled={authenticationEnabled} />,
      },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return router
}

const rowWords = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getByRole('rowheader').firstChild?.textContent)

test('the overview links every letter and the phrases with their counts, and the learning page', async () => {
  mount('/english')
  const list = await screen.findByRole('list', { name: 'Letters and phrases' })
  const links = within(list).getAllByRole('link')
  expect(links).toHaveLength(27)
  expect(links[0]).toHaveTextContent('A2 words')
  expect(links[0]).toHaveAttribute('href', '/english/A')
  expect(links[1]).toHaveTextContent('B0 words')
  expect(links[26]).toHaveTextContent('Phrases1 phrase')
  expect(links[26]).toHaveAttribute('href', '/english/phrases')
  expect(screen.getByRole('link', { name: 'Learn words' })).toHaveAttribute(
    'href',
    '/english/learn',
  )
})

test('a letter shows its words with synonyms, transcription and translation, and sorts and searches them', async () => {
  mount('/english/A')
  const user = userEvent.setup()
  const row = (
    await screen.findByRole('rowheader', { name: /afraid/ })
  ).closest('tr')!
  expect(
    screen.getByRole('heading', { level: 1, name: 'English: A' }),
  ).toBeVisible()
  expect(row).toHaveTextContent('scared, frightened')
  expect(row).toHaveTextContent('[əˈfreɪd]')
  expect(row).toHaveTextContent('испуганный')
  expect(rowWords()).toEqual(['afraid', 'apple'])

  await user.click(screen.getByRole('button', { name: 'Word' }))
  expect(rowWords()).toEqual(['apple', 'afraid'])
  await user.click(screen.getByRole('button', { name: 'Translation' }))
  expect(rowWords()).toEqual(['afraid', 'apple'])
  // The fresh words come first on the first click, so they are easy to review.
  await user.click(screen.getByRole('button', { name: 'Fresh' }))
  expect(rowWords()).toEqual(['apple', 'afraid'])

  const search = screen.getByRole('searchbox', {
    name: 'Search words and translations',
  })
  await user.type(search, 'FRIGHT')
  expect(rowWords()).toEqual(['afraid'])
  await user.clear(search)
  await user.type(search, 'яблок')
  expect(rowWords()).toEqual(['apple'])
  await user.type(search, 'zzz')
  expect(screen.getByText('No matching entries.')).toBeVisible()
})

test('phrases show only the phrase and its translation', async () => {
  mount('/english/phrases')
  expect(
    await screen.findByRole('rowheader', { name: 'work out' }),
  ).toBeVisible()
  expect(
    screen.getByRole('heading', { level: 1, name: 'English: Phrases' }),
  ).toBeVisible()
  expect(
    screen.queryByRole('columnheader', { name: 'Transcription' }),
  ).toBeNull()
  expect(screen.getByRole('button', { name: 'New phrase' })).toBeVisible()
})

test('a letter link with a search opens the filtered table', async () => {
  mount('/english/A?search=apple')
  await screen.findByRole('rowheader', { name: 'apple' })
  expect(rowWords()).toEqual(['apple'])
})

test('the overview links the fresh words with their count', async () => {
  mount('/english')
  const link = await screen.findByRole('link', { name: /^Fresh words/ })
  expect(link).toHaveAttribute('href', '/english/fresh')
  await waitFor(() => expect(link).toHaveTextContent('1 entry'))
})

test('the fresh words list words and phrases together, and an entry leaves it with its star', async () => {
  words[2].fresh = true
  mount('/english/fresh')
  const user = userEvent.setup()
  await screen.findByRole('rowheader', { name: 'apple' })
  expect(
    screen.getByRole('heading', { level: 1, name: 'English: Fresh words' }),
  ).toBeVisible()
  expect(rowWords()).toEqual(['apple', 'work out'])
  await user.click(screen.getByRole('button', { name: 'Fresh: apple' }))
  await waitFor(() => expect(rowWords()).toEqual(['work out']))
  expect(words[1].fresh).toBe(false)
  await user.click(screen.getByRole('button', { name: 'Fresh: work out' }))
  expect(await screen.findByText('No fresh words.')).toBeVisible()
})

test('taking a star away does not repeat the notice of an earlier delete', async () => {
  words[2].fresh = true
  mount('/english/fresh')
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Delete: apple' }))
  await user.click(
    within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }),
  )
  expect(await screen.findByText(/Entry deleted/)).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Fresh: work out' }))
  expect(await screen.findByText('No fresh words.')).toBeVisible()
  expect(screen.queryByText(/Entry deleted/)).toBeNull()
})

test('the overview does not count an entry that lost its star, even before the list loads again', async () => {
  const router = mount('/english/fresh')
  const user = userEvent.setup()
  const star = await screen.findByRole('button', { name: 'Fresh: apple' })
  server.use(http.get(api, () => new Promise<never>(() => {})))
  await user.click(star)
  await waitFor(() => expect(star).not.toBeInTheDocument())
  await act(() => router.navigate('/english'))
  expect(
    await screen.findByRole('link', { name: /^Fresh words/ }),
  ).toHaveTextContent('0 entries')
})

test('an entry edited in the fresh words keeps its letter or stays a phrase', async () => {
  words[2].fresh = true
  mount('/english/fresh')
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('button', { name: 'Edit entry: work out' }),
  )
  const dialog = screen.getByRole('dialog', { name: 'Edit entry' })
  expect(within(dialog).queryByLabelText(/^Transcription/)).toBeNull()
  await user.type(within(dialog).getByLabelText(/^Phrase/), ' well')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(
    await screen.findByRole('rowheader', { name: 'work out well' }),
  ).toBeVisible()
  expect(words[2].chapter).toBe('PHRASES')
})

test('an unknown letter is not found', async () => {
  mount('/english/AB')
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
  ).toBeVisible()
})

test('the star marks a word as fresh and takes the mark away', async () => {
  mount('/english/A')
  const user = userEvent.setup()
  const star = await screen.findByRole('button', { name: 'Fresh: afraid' })
  expect(star).toHaveAttribute('aria-pressed', 'false')
  await user.click(star)
  await waitFor(() =>
    expect(
      screen.getByRole('button', { name: 'Fresh: afraid' }),
    ).toHaveAttribute('aria-pressed', 'true'),
  )
  expect(words[0].fresh).toBe(true)
})

test('a new word needs a word and a translation, is saved for the open letter and starts fresh', async () => {
  mount('/english/A')
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'New word' }))
  const dialog = screen.getByRole('dialog', { name: 'New word' })
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(
    await within(dialog).findAllByText('This field is required.'),
  ).toHaveLength(2)

  await user.type(within(dialog).getByLabelText(/^Word/), 'ant')
  await user.type(within(dialog).getByLabelText(/^Synonyms/), 'emmet')
  await user.type(within(dialog).getByLabelText(/^Translation/), 'муравей')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('rowheader', { name: /ant/ })).toBeVisible()
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(words.at(-1)).toMatchObject({
    chapter: 'A',
    word: 'ant',
    synonyms: 'emmet',
    translation: 'муравей',
  })
  expect(screen.getByRole('button', { name: 'Fresh: ant' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('editing starts from the saved texts and deleting asks first', async () => {
  mount('/english/A')
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('button', { name: 'Edit entry: afraid' }),
  )
  const dialog = screen.getByRole('dialog', { name: 'Edit entry' })
  const translation = within(dialog).getByLabelText(/^Translation/)
  expect(translation).toHaveValue('испуганный')
  await user.clear(translation)
  await user.type(translation, 'боящийся')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await screen.findByText('боящийся')).toBeVisible()
  expect(words[0].synonyms).toBe('scared, frightened')

  await user.click(screen.getByRole('button', { name: 'Delete: afraid' }))
  const confirm = screen.getByRole('dialog', { name: 'Delete entry?' })
  expect(words).toHaveLength(3)
  await user.click(within(confirm).getByRole('button', { name: 'Delete' }))
  await waitFor(() =>
    expect(screen.queryByRole('rowheader', { name: /afraid/ })).toBeNull(),
  )
  expect(words).toHaveLength(2)
})

test('a new word shows even when a search was active, and the delete notice goes with the next dialog', async () => {
  mount('/english/A')
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('button', { name: 'Delete: afraid' }),
  )
  await user.click(
    within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }),
  )
  expect(await screen.findByText(/Entry deleted/)).toBeVisible()
  await user.type(screen.getByRole('searchbox'), 'apple')
  await user.click(screen.getByRole('button', { name: 'New word' }))
  expect(screen.queryByText(/Entry deleted/)).toBeNull()
  const dialog = screen.getByRole('dialog', { name: 'New word' })
  await user.type(within(dialog).getByLabelText(/^Word/), 'arm')
  await user.type(within(dialog).getByLabelText(/^Translation/), 'рука')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('rowheader', { name: 'arm' })).toBeVisible()
  expect(screen.getByRole('searchbox')).toHaveValue('')
})

test('an edited word that no longer matches the search stays in view', async () => {
  mount('/english/A?search=afraid')
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('button', { name: 'Edit entry: afraid' }),
  )
  const dialog = screen.getByRole('dialog', { name: 'Edit entry' })
  const word = within(dialog).getByLabelText(/^Word/)
  await user.clear(word)
  await user.type(word, 'scary')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await screen.findByRole('rowheader', { name: /scary/ })).toBeVisible()
  expect(screen.getByRole('searchbox')).toHaveValue('')
})

test('a failed save keeps the dialog open and explains the problem', async () => {
  server.use(
    http.post(api, () =>
      HttpResponse.json({ code: 'internal_error' }, { status: 500 }),
    ),
  )
  mount('/english/A')
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'New word' }))
  const dialog = screen.getByRole('dialog', { name: 'New word' })
  await user.type(within(dialog).getByLabelText(/^Word/), 'ant')
  await user.type(within(dialog).getByLabelText(/^Translation/), 'муравей')
  await user.click(within(dialog).getByRole('button', { name: 'Save' }))
  expect(await within(dialog).findByRole('alert')).toBeVisible()
  expect(within(dialog).getByLabelText(/^Word/)).toHaveValue('ant')
})

test('a reader without admin rights sees the star as text and no edit buttons', async () => {
  server.use(
    http.get('http://localhost/api/session', () =>
      HttpResponse.json({
        email: 'reader@example.com',
        role: 'USER',
        status: 'CONFIRMED',
        csrf: { headerName: 'X-CSRF-TOKEN', token: 'test-token' },
      }),
    ),
  )
  mount('/english/A', true)
  await screen.findByRole('rowheader', { name: 'apple' })
  expect(screen.getByRole('img', { name: 'Fresh' })).toBeVisible()
  expect(screen.queryByRole('button', { name: /^Fresh: / })).toBeNull()
  expect(screen.queryByRole('button', { name: 'New word' })).toBeNull()
  expect(screen.queryByRole('button', { name: /^Edit entry/ })).toBeNull()
})

test('learning shows a hint, then the whole entry, then the next hint, until it is stopped', async () => {
  mount('/english/learn')
  const user = userEvent.setup()
  expect(screen.getByRole('radio', { name: 'Word' })).toBeChecked()
  expect(screen.getByRole('radio', { name: 'All words' })).toBeChecked()
  expect(await screen.findByText('2 cards')).toBeVisible()
  await user.click(screen.getByRole('radio', { name: 'Translation' }))
  await user.click(screen.getByRole('radio', { name: 'Fresh words' }))
  expect(await screen.findByText('1 card')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Start' }))

  const card = screen.getByRole('button', { name: /яблоко/ })
  expect(card).toHaveFocus()
  expect(card).not.toHaveTextContent('apple')
  await user.click(card)
  expect(card).toHaveTextContent('apple')
  expect(card).toHaveTextContent('[æpl]')
  expect(card).toHaveTextContent('яблоко')
  // The only card comes again, because learning goes on until it is stopped.
  await user.click(card)
  expect(card).toHaveTextContent('яблоко')
  expect(card).not.toHaveTextContent('apple')
  expect(screen.getByText('Card 2')).toBeVisible()

  await user.click(screen.getByRole('button', { name: 'Stop' }))
  expect(screen.getByRole('button', { name: 'Start' })).toHaveFocus()
  expect(screen.getByRole('radio', { name: 'Translation' })).toBeChecked()
})

test('a synonym hint uses only words with synonyms and is not offered for phrases', async () => {
  mount('/english/learn')
  const user = userEvent.setup()
  await user.click(screen.getByRole('radio', { name: 'Synonyms' }))
  expect(await screen.findByText('1 card')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Start' }))
  const card = screen.getByRole('button', { name: /scared, frightened/ })
  expect(card).not.toHaveTextContent('afraid')
  await user.click(screen.getByRole('button', { name: 'Stop' }))

  await user.click(screen.getByRole('radio', { name: 'Phrases' }))
  expect(screen.getByRole('radio', { name: 'Synonyms' })).toBeDisabled()
  expect(screen.getByRole('radio', { name: 'Word' })).toBeChecked()
})

test('a set without cards cannot start', async () => {
  words = words.map((word) => ({ ...word, fresh: false }))
  mount('/english/learn')
  const user = userEvent.setup()
  await user.click(screen.getByRole('radio', { name: 'Fresh words' }))
  expect(await screen.findByText('No cards for this choice.')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Start' })).toBeDisabled()
})

test('the dashboard counts the words and links the latest three fresh ones', async () => {
  words = [
    { ...words[1], id: 'old-id', word: 'old', updatedAt },
    ...words,
    ...['axe', 'arm'].map((word, index) => ({
      ...words[1],
      id: word,
      word,
      updatedAt: `2026-12-15T1${index + 4}:00:00Z`,
    })),
  ]
  mount('/')
  const card = await screen.findByRole('region', { name: 'English' })
  expect(await within(card).findByText('2 words')).toBeVisible()
  await within(card).findByRole('link', { name: 'apple' })
  expect(
    within(card)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['arm', 'axe', 'apple'])
  expect(within(card).getByRole('link', { name: 'apple' })).toHaveAttribute(
    'href',
    '/english/A?search=apple',
  )
  expect(
    within(card).getByRole('link', { name: 'Open English' }),
  ).toHaveAttribute('href', '/english')
})

test('the dashboard says when no word is fresh', async () => {
  words = words.map((word) => ({ ...word, fresh: false }))
  mount('/')
  const card = await screen.findByRole('region', { name: 'English' })
  expect(await within(card).findByText('No fresh words.')).toBeVisible()
})

test('the dashboard shows an error when the fresh words fail to load', async () => {
  server.use(
    http.get(api, () =>
      HttpResponse.json({ code: 'internal_error' }, { status: 500 }),
    ),
  )
  mount('/')
  const card = await screen.findByRole('region', { name: 'English' })
  expect(await within(card).findByRole('alert')).toBeVisible()
  expect(within(card).getByText('2 words')).toBeVisible()
})
