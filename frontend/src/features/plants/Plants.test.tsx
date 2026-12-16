import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const api = 'http://localhost/api/plants'
const careApi = 'http://localhost/api/plant-care-entries'
const cover = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.jpg'
const second = '4a2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.jpg'
const plants = [
  {
    id: 'monstera-id',
    number: 4,
    names: { EN: 'Monstera', DE: 'Fensterblatt', RU: 'Монстера' },
    latinName: 'Monstera deliciosa',
    imageName: cover,
    updatedAt: '2026-12-03T12:00:00Z',
  },
  {
    id: 'unknown-id',
    number: 10,
    names: { EN: 'Unidentified plant', DE: 'Unbestimmt', RU: 'Неизвестное' },
    updatedAt: '2026-12-03T12:00:00Z',
  },
]
const monstera = {
  id: 'monstera-id',
  number: 4,
  latinName: 'Monstera deliciosa',
  imageNames: [cover, second],
  translations: [
    {
      languageCode: 'EN',
      name: 'Monstera',
      passport: '### What this plant is\n\nA **tropical** climber.',
      care: '### Climate and light\n\n| Item | Details |\n| --- | --- |\n| Temperature | 18–24 °C |',
    },
    {
      languageCode: 'DE',
      name: 'Fensterblatt',
      passport: '### Was für eine Pflanze das ist\n\nEine Kletterpflanze.',
      care: '### Klima und Licht',
    },
    {
      languageCode: 'RU',
      name: 'Монстера',
      passport: '### Что это за растение\n\nЛиана.',
      care: '### Климат и освещение',
    },
  ],
  createdAt: '2026-12-03T12:00:00Z',
  updatedAt: '2026-12-03T12:00:00Z',
}
const entries = [
  {
    id: 'watered-id',
    plantId: 'monstera-id',
    plantNumber: 4,
    plantNames: plants[0].names,
    dueOn: '2026-12-01',
    kind: 'WATER',
    doneOn: '2026-12-01',
    texts: {
      EN: { location: 'Kitchen · small table', action: 'Watered' },
      DE: { location: 'Küche · kleiner Tisch', action: 'Gegossen' },
      RU: { location: 'Кухня · малый стол', action: 'Полито' },
    },
  },
  {
    id: 'check-id',
    plantId: 'monstera-id',
    plantNumber: 4,
    plantNames: plants[0].names,
    dueOn: '2026-12-05',
    kind: 'CHECK',
    texts: {
      EN: {
        location: 'Kitchen · small table',
        action: 'Check the soil',
        precaution: 'Skip if still wet',
      },
      DE: { location: 'Küche', action: 'Erde prüfen' },
      RU: { location: 'Кухня', action: 'Проверить грунт' },
    },
  },
  {
    id: 'other-id',
    plantId: 'unknown-id',
    plantNumber: 10,
    plantNames: plants[1].names,
    dueOn: '2026-12-04',
    kind: 'SKIP',
    texts: {},
  },
]

function mount(path = '/plants') {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

function serve() {
  server.use(
    http.get(api, () => HttpResponse.json(plants)),
    http.get(`${api}/monstera-id`, () => HttpResponse.json(monstera)),
    http.get(careApi, () => HttpResponse.json(entries)),
  )
}

test('Plants is the sixth tab, opens as a gallery and switches to a table, both linking the care calendar', async () => {
  serve()
  const router = mount()
  const user = userEvent.setup()
  expect(
    within(await screen.findByRole('navigation', { name: 'Main navigation' }))
      .getAllByRole('link')
      .map((link) => link.textContent),
  ).toEqual([
    'IT definitions',
    'MD runner',
    'History',
    'Art',
    'BeerJoy',
    'Plants',
    'English',
  ])
  const gallery = await screen.findByRole('list', { name: 'Plants' })
  const [card, unknown] = within(gallery).getAllByRole('listitem')
  expect(within(card).getByRole('img', { name: 'Monstera' })).toHaveAttribute(
    'src',
    `/api/inline-images/${cover}`,
  )
  expect(within(card).getByRole('link', { name: 'Monstera' })).toHaveAttribute(
    'href',
    '/plants/monstera-id',
  )
  expect(within(card).getByText('No. 4')).toBeInTheDocument()
  expect(within(card).getByText('Monstera deliciosa')).toBeInTheDocument()
  expect(within(unknown).getByText('No image')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Care calendar' })).toHaveAttribute(
    'href',
    '/plants/calendar',
  )

  await user.click(screen.getByRole('radio', { name: 'Table' }))
  expect(router.state.location.search).toBe('?view=table')
  expect(
    within(screen.getByRole('table', { name: 'Plants' }))
      .getAllByRole('row')
      .slice(1)
      .map((row) =>
        within(row)
          .getAllByRole('cell')
          .slice(0, 3)
          .map((cell) => cell.textContent),
      ),
  ).toEqual([
    ['4', 'Monstera', 'Monstera deliciosa'],
    ['10', 'Unidentified plant', ''],
  ])
  await user.click(screen.getByRole('radio', { name: 'RU' }))
  await user.type(
    screen.getByLabelText('Search name, number or Latin name'),
    '10',
  )
  expect(
    within(screen.getByRole('table', { name: 'Plants' })).getAllByRole('row'),
  ).toHaveLength(2)
})

test('the plant table has no heading text over the numbers and sorts by every column', async () => {
  serve()
  mount('/plants?view=table')
  const user = userEvent.setup()
  const table = await screen.findByRole('table', { name: 'Plants' })
  const column = (index: number) =>
    within(table)
      .getAllByRole('row')
      .slice(1)
      .map((row) => within(row).getAllByRole('cell')[index].textContent)
  const numberHeading = within(table).getAllByRole('columnheader')[0]
  expect(numberHeading).not.toHaveTextContent('No.')
  expect(numberHeading).toHaveAccessibleName(/^Number/)
  expect(numberHeading).toHaveAttribute('aria-sort', 'ascending')
  expect(column(0)).toEqual(['4', '10'])
  await user.click(within(numberHeading).getByRole('button'))
  expect(column(0)).toEqual(['10', '4'])
  await user.click(screen.getByRole('button', { name: 'Name' }))
  expect(column(1)).toEqual(['Monstera', 'Unidentified plant'])
  expect(within(numberHeading).getByRole('button')).toHaveTextContent('↕')
  await user.click(screen.getByRole('button', { name: 'Name' }))
  expect(column(1)).toEqual(['Unidentified plant', 'Monstera'])
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'descending',
  )
  await user.click(screen.getByRole('button', { name: 'Latin name' }))
  expect(column(2)).toEqual(['Monstera deliciosa', ''])
})

test('a plant shows its photos, passport, care and its own calendar, and marks an entry done', async () => {
  serve()
  const marked: unknown[] = []
  server.use(
    http.put(`${careApi}/check-id/done`, async ({ request }) => {
      marked.push(await request.json())
      return HttpResponse.json({ ...entries[1], doneOn: '2026-12-05' })
    }),
  )
  mount('/plants/monstera-id')
  const user = userEvent.setup()
  expect(
    await screen.findByRole('heading', { level: 2, name: 'Monstera' }),
  ).toBeVisible()
  expect(screen.getByText('Monstera deliciosa')).toBeVisible()
  expect(screen.getAllByRole('img', { name: /^Monstera/ })).toHaveLength(2)
  // Passport, care and calendar start closed.
  for (const name of ['Passport', 'Care', 'Calendar of this plant'])
    expect(screen.getByRole('button', { name })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  expect(screen.queryByRole('region', { name: 'Passport' })).toBeNull()
  await user.click(screen.getByRole('button', { name: 'Passport' }))
  expect(screen.getByRole('button', { name: 'Passport' })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
  expect(screen.getByText('tropical')).toHaveProperty('tagName', 'STRONG')
  expect(screen.getByText('tropical')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Care' }))
  expect(screen.getByRole('cell', { name: '18–24 °C' })).toBeVisible()
  await user.click(
    screen.getByRole('button', { name: 'Calendar of this plant' }),
  )
  expect(screen.getByRole('link', { name: 'Care calendar' })).toHaveAttribute(
    'href',
    '/plants/calendar',
  )

  const calendar = await screen.findByRole('region', {
    name: 'Calendar of this plant',
  })
  const rows = within(calendar).getAllByRole('row').slice(1)
  expect(rows).toHaveLength(2)
  expect(rows[0]).toHaveTextContent('01.12.2026')
  expect(rows[0]).toHaveTextContent('Water')
  expect(rows[0]).toHaveTextContent('Done')
  expect(rows[1]).toHaveTextContent('Check the soil')
  expect(rows[1]).toHaveTextContent('Skip if still wet')
  await user.click(within(rows[1]).getByRole('button', { name: 'Mark done' }))
  await waitFor(() => expect(marked).toHaveLength(1))
  expect(marked[0]).toEqual({
    doneOn: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
  })

  await user.click(screen.getByRole('radio', { name: 'DE' }))
  expect(
    await screen.findByRole('heading', { level: 2, name: 'Fensterblatt' }),
  ).toBeVisible()
  expect(within(calendar).getAllByRole('row')[1]).toHaveTextContent('Gegossen')
})

test('a watering logged on a plant page is saved as done today', async () => {
  serve()
  const logged: unknown[] = []
  server.use(
    http.post(`${api}/monstera-id/care-entries`, async ({ request }) => {
      logged.push(await request.json())
      return HttpResponse.json({ ...entries[0], id: 'new-id' }, { status: 201 })
    }),
  )
  mount('/plants/monstera-id')
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('button', { name: 'Calendar of this plant' }),
  )
  await user.click(
    await screen.findByRole('button', { name: 'Log watering today' }),
  )
  await waitFor(() => expect(logged).toHaveLength(1))
  const today = new Date().toLocaleDateString('sv-SE')
  expect(logged[0]).toEqual({ kind: 'WATER', dueOn: today, doneOn: today })
})

test('the care calendar lists every entry by date and filters by plant', async () => {
  serve()
  mount('/plants/calendar')
  const user = userEvent.setup()
  const table = await screen.findByRole('table', { name: 'Care calendar' })
  const plantsInOrder = () =>
    within(table)
      .getAllByRole('row')
      .slice(1)
      .map((row) => within(row).getAllByRole('cell')[1].textContent)
  expect(plantsInOrder()).toEqual([
    'No. 4 Monstera',
    'No. 10 Unidentified plant',
    'No. 4 Monstera',
  ])
  expect(
    within(table).getByRole('link', { name: 'No. 10 Unidentified plant' }),
  ).toHaveAttribute('href', '/plants/unknown-id')
  await user.selectOptions(
    screen.getByLabelText('Plant'),
    'No. 10 Unidentified plant',
  )
  expect(plantsInOrder()).toEqual(['No. 10 Unidentified plant'])
  expect(within(table).getAllByRole('row')[1]).toHaveTextContent('No watering')
  expect(screen.getByRole('link', { name: 'Back to plants' })).toHaveAttribute(
    'href',
    '/plants',
  )
})

test('a new plant needs a number and a name in every language, then saves all of it', async () => {
  serve()
  const created: unknown[] = []
  server.use(
    http.post(api, async ({ request }) => {
      created.push(await request.json())
      return HttpResponse.json({ ...monstera, id: 'aloe-id' }, { status: 201 })
    }),
    http.get(`${api}/aloe-id`, () =>
      HttpResponse.json({ ...monstera, id: 'aloe-id' }),
    ),
  )
  const router = mount('/plants/new')
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: 'Save plant' }))
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Check the marked fields in every language tab.',
  )
  await user.type(screen.getByRole('spinbutton', { name: 'Number' }), '23')
  await user.type(screen.getByLabelText('Latin name'), 'Aloe vera')
  for (const [tab, name] of [
    ['English', 'Aloe'],
    ['Deutsch', 'Aloe DE'],
    ['Русский', 'Алоэ'],
  ]) {
    await user.click(screen.getByRole('tab', { name: new RegExp(`^${tab}`) }))
    await user.type(screen.getByRole('textbox', { name: /^Name/ }), name)
  }
  await user.click(screen.getByRole('button', { name: 'Save plant' }))
  await waitFor(() => expect(created).toHaveLength(1))
  expect(created[0]).toMatchObject({
    number: 23,
    latinName: 'Aloe vera',
    imageNames: [],
    translations: [
      { languageCode: 'EN', name: 'Aloe', passport: '', care: '' },
      { languageCode: 'DE', name: 'Aloe DE' },
      { languageCode: 'RU', name: 'Алоэ' },
    ],
  })
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/plants/aloe-id'),
  )
})

test('a missing plant shows a clear message instead of content', async () => {
  serve()
  server.use(
    http.get(`${api}/gone-id`, () =>
      HttpResponse.json({ code: 'plant_not_found' }, { status: 404 }),
    ),
  )
  mount('/plants/gone-id')
  expect(
    await screen.findByText('This plant does not exist or was deleted.'),
  ).toBeInTheDocument()
})
