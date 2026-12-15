import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const api = 'http://localhost/api/beers'
const cover = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.jpg'
const second = '4a2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'
const beers = [
  {
    id: 'westmalle-id',
    brand: 'Westmalle',
    names: { EN: 'Dubbel', DE: 'Dubbel', RU: 'Дюббель' },
    origins: { EN: 'Belgium', DE: 'Belgien', RU: 'Бельгия' },
    kinds: { EN: 'dark', DE: 'dunkel', RU: 'тёмное' },
    imageName: cover,
    strength: 7,
    rating: 9,
    updatedAt: '2026-11-02T10:00:00Z',
  },
  {
    id: 'sol-id',
    brand: 'Sol',
    names: {},
    origins: { EN: 'Mexico', DE: 'Mexiko', RU: 'Мексика' },
    kinds: { EN: 'light', DE: 'hell', RU: 'светлое' },
    strength: 4.2,
    rating: 6.5,
    updatedAt: '2026-11-01T10:00:00Z',
  },
]
const westmalle = {
  id: 'westmalle-id',
  brand: 'Westmalle',
  strength: 7,
  sugarFree: false,
  rating: 9,
  imageNames: [cover, second],
  translations: [
    {
      languageCode: 'EN',
      name: 'Dubbel',
      sort: 'Trappist dubbel',
      kind: 'dark',
      origin: 'Belgium',
      brewed: 'Belgium',
    },
    {
      languageCode: 'DE',
      name: 'Dubbel',
      sort: 'Trappisten-Dubbel',
      kind: 'dunkel',
      origin: 'Belgien',
      brewed: 'Belgien',
    },
    {
      languageCode: 'RU',
      name: 'Дюббель',
      sort: 'Траппистский дюббель',
      kind: 'тёмное',
      origin: 'Бельгия',
      brewed: 'Бельгия',
    },
  ],
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}

function mount(path = '/beerjoy') {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

function cards() {
  return within(screen.getByRole('list', { name: 'Beers' }))
    .getAllByRole('listitem')
    .map((card) => within(card).getByRole('heading').textContent)
}

test('BeerJoy is the fifth tab and shows every beer as a card with image, name and rating', async () => {
  server.use(http.get(api, () => HttpResponse.json(beers)))
  mount()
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
  const link = await screen.findByRole('link', { name: 'Westmalle Dubbel' })
  expect(link).toHaveAttribute('href', '/beerjoy/westmalle-id')
  expect(cards()).toEqual(['Sol', 'Westmalle Dubbel'])
  const [sol, dubbel] = within(
    screen.getByRole('list', { name: 'Beers' }),
  ).getAllByRole('listitem')
  expect(within(dubbel).getByRole('img')).toHaveAttribute(
    'src',
    `/api/inline-images/${cover}`,
  )
  expect(within(dubbel).getByText('Rating: 9')).toBeInTheDocument()
  expect(within(sol).queryByRole('img')).toBeNull()
  expect(within(sol).getByText('Rating: 6.5')).toBeInTheDocument()
  const create = screen.getByRole('link', { name: 'New beer' })
  expect(create).toHaveAttribute('href', '/beerjoy/new')
  expect(create.parentElement).toHaveAttribute('data-dock')

  await user.click(screen.getByRole('radio', { name: 'RU' }))
  expect(cards()).toEqual(['Sol', 'Westmalle Дюббель'])
  await user.type(screen.getByLabelText('Search brand or name'), 'дюб')
  expect(cards()).toEqual(['Westmalle Дюббель'])
})

test('BeerJoy switches from the gallery to a table with name and rating and back', async () => {
  server.use(http.get(api, () => HttpResponse.json(beers)))
  const router = mount()
  const user = userEvent.setup()
  await screen.findByRole('list', { name: 'Beers' })
  expect(screen.getByRole('radio', { name: 'Gallery' })).toBeChecked()

  await user.click(screen.getByRole('radio', { name: 'Table' }))
  expect(router.state.location.search).toBe('?view=table')
  expect(screen.queryByRole('list', { name: 'Beers' })).toBeNull()
  expect(
    within(screen.getByRole('table', { name: 'Beers' }))
      .getAllByRole('row')
      .slice(1)
      .map((row) =>
        [0, 4].map(
          (column) => within(row).getAllByRole('cell')[column].textContent,
        ),
      ),
  ).toEqual([
    ['Sol', '6.5'],
    ['Westmalle Dubbel', '9'],
  ])
  expect(
    screen.getByRole('link', { name: 'Westmalle Dubbel' }),
  ).toHaveAttribute('href', '/beerjoy/westmalle-id?view=table')
  await user.click(screen.getByRole('radio', { name: 'Gallery' }))
  expect(router.state.location.search).toBe('')
  expect(cards()).toEqual(['Sol', 'Westmalle Dubbel'])
})

test('the beer table shows country, kind, strength and rating and sorts by each', async () => {
  server.use(http.get(api, () => HttpResponse.json(beers)))
  mount('/beerjoy?view=table')
  const user = userEvent.setup()
  const table = await screen.findByRole('table', { name: 'Beers' })
  const rows = () =>
    within(table)
      .getAllByRole('row')
      .slice(1)
      .map((row) =>
        within(row)
          .getAllByRole('cell')
          .slice(0, 5)
          .map((cell) => cell.textContent),
      )
  expect(rows()).toEqual([
    ['Sol', 'Mexico', 'light', '4.2 %', '6.5'],
    ['Westmalle Dubbel', 'Belgium', 'dark', '7 %', '9'],
  ])
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  await user.click(screen.getByRole('button', { name: 'Country of origin' }))
  expect(rows().map((row) => row[1])).toEqual(['Belgium', 'Mexico'])
  await user.click(screen.getByRole('button', { name: 'Strength' }))
  expect(rows().map((row) => row[3])).toEqual(['4.2 %', '7 %'])
  await user.click(screen.getByRole('button', { name: 'Strength' }))
  expect(rows().map((row) => row[3])).toEqual(['7 %', '4.2 %'])
  expect(
    screen.getByRole('columnheader', { name: 'Strength' }),
  ).toHaveAttribute('aria-sort', 'descending')
  await user.click(screen.getByRole('button', { name: 'Rating' }))
  expect(rows().map((row) => row[4])).toEqual(['6.5', '9'])
  await user.click(screen.getByRole('button', { name: 'Kind' }))
  expect(rows().map((row) => row[2])).toEqual(['dark', 'light'])
  await user.click(screen.getByRole('radio', { name: 'DE' }))
  expect(rows()[0]).toEqual([
    'Westmalle Dubbel',
    'Belgien',
    'dunkel',
    '7 %',
    '9',
  ])
})

test('a card opens the beer with all its images and data in the chosen language', async () => {
  server.use(
    http.get(api, () => HttpResponse.json(beers)),
    http.get(`${api}/westmalle-id`, () => HttpResponse.json(westmalle)),
  )
  const router = mount()
  const user = userEvent.setup()
  await user.click(
    await screen.findByRole('link', { name: 'Westmalle Dubbel' }),
  )
  expect(router.state.location.pathname).toBe('/beerjoy/westmalle-id')
  expect(
    await screen.findByRole('heading', { level: 2, name: 'Westmalle Dubbel' }),
  ).toBeVisible()
  expect(
    within(screen.getByRole('region', { name: 'Images' }))
      .getAllByRole('img')
      .map((image) => image.getAttribute('src')),
  ).toEqual([`/api/inline-images/${cover}`, `/api/inline-images/${second}`])
  const data = screen.getByRole('region', { name: 'Data' })
  expect(
    within(data)
      .getAllByRole('term')
      .map((term) => [term.textContent, term.nextElementSibling?.textContent]),
  ).toEqual([
    ['Sort', 'Trappist dubbel'],
    ['Kind', 'dark'],
    ['Country of origin', 'Belgium'],
    ['Brewed in', 'Belgium'],
    ['Strength', '7 %'],
    ['Sugar-free', 'No'],
    ['Rating', '9 / 10'],
  ])
  const edit = screen.getByRole('link', { name: 'Edit beer' })
  expect(edit).toHaveAttribute('href', '/beerjoy/westmalle-id/edit')
  expect(screen.getByRole('link', { name: 'Back to beers' })).toHaveAttribute(
    'href',
    '/beerjoy',
  )

  await user.click(screen.getByRole('radio', { name: 'DE' }))
  expect(within(data).getByText('Trappisten-Dubbel')).toBeVisible()
})

test('a new beer has an images card and a data card and saves all of it', async () => {
  const created: unknown[] = []
  const uploads = [cover, second]
  server.use(
    http.get(api, () => HttpResponse.json([])),
    http.post('http://localhost/api/inline-images', () =>
      HttpResponse.json({ name: uploads.shift() }, { status: 201 }),
    ),
    http.post(api, async ({ request }) => {
      created.push(await request.json())
      return HttpResponse.json({ ...westmalle, id: 'new-id' }, { status: 201 })
    }),
    http.get(`${api}/new-id`, () =>
      HttpResponse.json({ ...westmalle, id: 'new-id' }),
    ),
  )
  const router = mount('/beerjoy/new')
  const user = userEvent.setup()
  expect(
    await screen.findByRole('heading', { level: 1, name: 'New beer' }),
  ).toBeVisible()
  const save = await screen.findByRole('button', { name: 'Save beer' })
  expect(
    screen
      .getAllByRole('group')
      .map(
        (group) =>
          group.getAttribute('aria-label') ??
          group.querySelector('legend')?.textContent,
      ),
  ).toEqual(['Images', 'Data'])
  await user.click(save)
  expect(await screen.findByRole('alert')).toBeVisible()
  expect(created).toEqual([])

  for (const name of ['first.jpg', 'second.png']) {
    await user.upload(
      screen.getByLabelText('Add image'),
      new File(['x'], name, { type: 'image/png' }),
    )
    await user.click(await screen.findByRole('button', { name: 'Use image' }))
    await screen.findByRole('img', { name: name.replace(/\..*/, '') })
  }
  await user.click(screen.getByRole('button', { name: 'Make cover: second' }))
  await user.type(screen.getByRole('textbox', { name: /^Brand/ }), 'Westmalle')
  await user.type(screen.getByRole('spinbutton', { name: /^Strength/ }), '7')
  await user.type(screen.getByRole('spinbutton', { name: /^Rating/ }), '9.5')
  await user.click(screen.getByRole('checkbox', { name: 'Sugar-free' }))
  for (const [tab, name, sort, kind, country] of [
    ['English', 'Dubbel', 'Trappist dubbel', 'dark', 'Belgium'],
    ['Deutsch', 'Dubbel', 'Trappisten-Dubbel', 'dunkel', 'Belgien'],
    ['Русский', '', 'Траппистский дюббель', 'тёмное', 'Бельгия'],
  ]) {
    await user.click(screen.getByRole('tab', { name: new RegExp(tab) }))
    if (name)
      await user.type(screen.getByRole('textbox', { name: /^Name/ }), name)
    await user.type(screen.getByRole('textbox', { name: /^Sort/ }), sort)
    await user.type(screen.getByRole('textbox', { name: /^Kind/ }), kind)
    await user.type(
      screen.getByRole('textbox', { name: /^Country of origin/ }),
      country,
    )
    await user.type(
      screen.getByRole('textbox', { name: /^Brewed in/ }),
      country,
    )
  }
  await user.click(save)
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/beerjoy/new-id'),
  )
  const text = (
    languageCode: string,
    name: string,
    sort: string,
    kind: string,
    country: string,
  ) => ({ languageCode, name, sort, kind, origin: country, brewed: country })
  expect(created).toEqual([
    {
      brand: 'Westmalle',
      strength: 7,
      sugarFree: true,
      rating: 9.5,
      imageNames: [second, cover],
      translations: [
        text('EN', 'Dubbel', 'Trappist dubbel', 'dark', 'Belgium'),
        text('DE', 'Dubbel', 'Trappisten-Dubbel', 'dunkel', 'Belgien'),
        text('RU', '', 'Траппистский дюббель', 'тёмное', 'Бельгия'),
      ],
    },
  ])
})

test('the sixth image is not offered and a rating above ten is refused', async () => {
  server.use(
    http.get(`${api}/westmalle-id`, () =>
      HttpResponse.json({
        ...westmalle,
        imageNames: [cover, second, cover, second, cover],
      }),
    ),
  )
  mount('/beerjoy/westmalle-id/edit')
  const user = userEvent.setup()
  const rating = await screen.findByRole('spinbutton', { name: /^Rating/ })
  expect(screen.getByLabelText('Add image')).toBeDisabled()
  await user.clear(rating)
  await user.type(rating, '11')
  await user.click(screen.getByRole('button', { name: 'Save beer' }))
  expect(await screen.findByText('Enter a rating from 0 to 10.')).toBeVisible()
})

test('editing loads the stored beer, removes an image and replaces the beer on save', async () => {
  const updates: { brand: string; imageNames: string[] }[] = []
  server.use(
    http.get(`${api}/westmalle-id`, () => HttpResponse.json(westmalle)),
    http.put(`${api}/westmalle-id`, async ({ request }) => {
      updates.push((await request.json()) as (typeof updates)[number])
      return HttpResponse.json(westmalle)
    }),
  )
  const router = mount('/beerjoy/westmalle-id/edit')
  const user = userEvent.setup()
  const brand = await screen.findByRole('textbox', { name: /^Brand/ })
  expect(brand).toHaveValue('Westmalle')
  expect(screen.getByRole('spinbutton', { name: /^Strength/ })).toHaveValue(7)
  await user.click(screen.getAllByRole('button', { name: /^Remove image/ })[0])
  await user.clear(brand)
  await user.type(brand, 'Westmalle Abbey')
  await user.click(screen.getByRole('button', { name: 'Save beer' }))
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/beerjoy/westmalle-id'),
  )
  expect(updates).toMatchObject([
    { brand: 'Westmalle Abbey', imageNames: [second] },
  ])
})

test('a missing beer shows a clear message instead of content', async () => {
  server.use(
    http.get(`${api}/gone`, () =>
      HttpResponse.json({ code: 'beer_not_found' }, { status: 404 }),
    ),
  )
  mount('/beerjoy/gone')
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'This beer does not exist or has been deleted.',
  )
})

test('a chosen image first asks which part to show, and Cancel uploads nothing', async () => {
  let uploads = 0
  server.use(
    http.post('http://localhost/api/inline-images', () => {
      uploads++
      return HttpResponse.json({ name: cover }, { status: 201 })
    }),
  )
  mount('/beerjoy/new')
  const user = userEvent.setup()
  const choose = () =>
    user.upload(
      screen.getByLabelText('Add image'),
      new File(['x'], 'bottle.png', { type: 'image/png' }),
    )
  await screen.findByRole('button', { name: 'Save beer' })
  await choose()
  const dialog = await screen.findByRole('dialog', {
    name: 'Choose the part to show',
  })
  await user.click(within(dialog).getByRole('button', { name: 'Cancel' }))
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(uploads).toBe(0)
  expect(screen.queryByRole('img', { name: 'bottle' })).toBeNull()

  await choose()
  await user.click(
    within(await screen.findByRole('dialog')).getByRole('button', {
      name: 'Use image',
    }),
  )
  expect(await screen.findByRole('img', { name: 'bottle' })).toBeVisible()
  expect(uploads).toBe(1)
})
