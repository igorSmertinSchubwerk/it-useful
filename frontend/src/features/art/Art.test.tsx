import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const api = 'http://localhost/api/art-pictures'
const image = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'
const nightImage = '5c2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.jpg'
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}
const pictures = [
  {
    id: 'night-id',
    names: { EN: 'The Starry Night', DE: 'Sternennacht', RU: 'Звёздная ночь' },
    artists: { EN: 'Vincent van Gogh', DE: 'Vincent van Gogh', RU: 'Ван Гог' },
    museums: { EN: 'Museum of Modern Art, New York' },
    year: '1889',
    imageName: nightImage,
    updatedAt: stamp.updatedAt,
  },
  {
    id: 'mona-id',
    names: { EN: 'Mona Lisa', DE: 'Mona Lisa', RU: 'Мона Лиза' },
    artists: {
      EN: 'Leonardo da Vinci',
      DE: 'Leonardo da Vinci',
      RU: 'Леонардо да Винчи',
    },
    museums: { EN: 'Louvre, Paris', RU: 'Лувр, Париж' },
    year: 'c. 1503',
    imageName: image,
    updatedAt: stamp.updatedAt,
  },
]
const mona = {
  id: 'mona-id',
  year: 'c. 1503',
  imageName: image,
  translations: [
    {
      languageCode: 'EN',
      name: 'Mona Lisa',
      artist: 'Leonardo da Vinci',
      info: 'Oil on **poplar**.',
      museum: 'Louvre, Paris',
      artistCountry: 'Italy',
    },
    {
      languageCode: 'DE',
      name: 'Mona Lisa',
      artist: 'Leonardo da Vinci',
      info: null,
    },
    {
      languageCode: 'RU',
      name: 'Мона Лиза',
      artist: 'Леонардо да Винчи',
      info: null,
    },
  ],
  ...stamp,
}

function mount(path = '/art') {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

function rows() {
  return within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) =>
      within(row)
        .getAllByRole('cell')
        .slice(0, 3)
        .map((cell) => cell.textContent),
    )
}

test('Art opens as a gallery with image, name, artist and year and switches to the table', async () => {
  server.use(http.get(api, () => HttpResponse.json(pictures)))
  const router = mount()
  const user = userEvent.setup()
  const gallery = await screen.findByRole('list', { name: 'Pictures' })
  const [mona, night] = within(gallery).getAllByRole('listitem')
  expect(within(mona).getByRole('img', { name: 'Mona Lisa' })).toHaveAttribute(
    'src',
    `/api/inline-images/${image}`,
  )
  expect(within(mona).getByRole('link', { name: 'Mona Lisa' })).toHaveAttribute(
    'href',
    '/art/mona-id',
  )
  expect(within(mona).getByText('Leonardo da Vinci')).toBeVisible()
  expect(within(mona).getByText('c. 1503')).toBeVisible()
  expect(within(night).getByRole('heading').textContent).toBe(
    'The Starry Night',
  )
  expect(screen.getByRole('radio', { name: 'Gallery' })).toBeChecked()

  await user.click(screen.getByRole('radio', { name: 'Table' }))
  expect(router.state.location.search).toBe('?view=table')
  expect(rows()[0]).toEqual(['Mona Lisa', 'Leonardo da Vinci', 'c. 1503'])
  await user.click(screen.getByRole('radio', { name: 'Gallery' }))
  expect(router.state.location.search).toBe('')
  expect(screen.queryByRole('table')).toBeNull()
})

test('Art is a tab and its table shows name, artist and year and sorts by each', async () => {
  server.use(http.get(api, () => HttpResponse.json(pictures)))
  mount('/art?view=table')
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
  await screen.findByRole('link', { name: 'Mona Lisa' })
  expect(rows()).toEqual([
    ['Mona Lisa', 'Leonardo da Vinci', 'c. 1503'],
    ['The Starry Night', 'Vincent van Gogh', '1889'],
  ])
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  const create = screen.getByRole('link', { name: 'New picture' })
  expect(create).toHaveAttribute('href', '/art/new?view=table')
  expect(create.parentElement).toHaveAttribute('data-dock')

  await user.click(screen.getByRole('button', { name: 'Year' }))
  expect(rows().map((row) => row[2])).toEqual(['c. 1503', '1889'])
  await user.click(screen.getByRole('button', { name: 'Year' }))
  expect(rows().map((row) => row[2])).toEqual(['1889', 'c. 1503'])
  expect(screen.getByRole('columnheader', { name: 'Year' })).toHaveAttribute(
    'aria-sort',
    'descending',
  )
  expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
    'aria-sort',
    'none',
  )
  await user.click(screen.getByRole('button', { name: 'Artist' }))
  expect(rows().map((row) => row[1])).toEqual([
    'Leonardo da Vinci',
    'Vincent van Gogh',
  ])

  await user.click(screen.getByRole('radio', { name: 'RU' }))
  expect(rows()[0]).toEqual(['Звёздная ночь', 'Ван Гог', '1889'])
  await user.type(screen.getByLabelText('Search name or artist'), 'леонардо')
  expect(rows()).toEqual([['Мона Лиза', 'Леонардо да Винчи', 'c. 1503']])
})

test('a row opens the picture with main info, the image and additional info', async () => {
  server.use(
    http.get(api, () => HttpResponse.json(pictures)),
    http.get(`${api}/mona-id`, () => HttpResponse.json(mona)),
  )
  const router = mount('/art?view=table')
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'Mona Lisa' })
  await user.click(screen.getAllByRole('cell')[1])
  expect(router.state.location.pathname).toBe('/art/mona-id')
  expect(
    await screen.findByRole('heading', { level: 2, name: 'Mona Lisa' }),
  ).toBeVisible()
  expect(screen.getByText('Leonardo da Vinci (Italy)')).toBeVisible()
  expect(screen.getByText('c. 1503')).toBeVisible()
  expect(screen.getByRole('img', { name: 'Mona Lisa' })).toHaveAttribute(
    'src',
    `/api/inline-images/${image}`,
  )
  expect(
    screen.getByRole('heading', { level: 2, name: 'Additional info' }),
  ).toBeVisible()
  expect(screen.getByText('poplar')).toHaveProperty('tagName', 'STRONG')
  const edit = screen.getByRole('link', { name: 'Edit picture' })
  expect(edit).toHaveAttribute('href', '/art/mona-id/edit?view=table')
  expect(edit.parentElement).toHaveAttribute('data-dock')
  expect(
    screen.getByRole('link', { name: 'Back to pictures' }),
  ).toHaveAttribute('href', '/art?view=table')

  await user.click(screen.getByRole('radio', { name: 'RU' }))
  expect(
    await screen.findByRole('heading', { level: 2, name: 'Мона Лиза' }),
  ).toBeVisible()
  expect(screen.queryByRole('heading', { name: 'Additional info' })).toBeNull()
})

test('a new picture needs main info and an image, then saves all of it', async () => {
  const created: unknown[] = []
  server.use(
    http.get(api, () => HttpResponse.json([])),
    http.post('http://localhost/api/inline-images', () =>
      HttpResponse.json({ name: image }, { status: 201 }),
    ),
    http.post(api, async ({ request }) => {
      created.push(await request.json())
      return HttpResponse.json({ ...mona, id: 'new-id' }, { status: 201 })
    }),
    http.get(`${api}/new-id`, () =>
      HttpResponse.json({ ...mona, id: 'new-id' }),
    ),
  )
  const router = mount('/art/new')
  const user = userEvent.setup()
  expect(
    await screen.findByRole('heading', { level: 1, name: 'New picture' }),
  ).toBeVisible()
  const save = await screen.findByRole('button', { name: 'Save picture' })
  expect(
    ['Main info', 'Picture', 'Additional info'].map(
      (name) => screen.getByRole('group', { name }).tagName,
    ),
  ).toEqual(['FIELDSET', 'FIELDSET', 'FIELDSET'])
  await user.type(screen.getByRole('textbox', { name: /^Name/ }), 'The Scream')
  await user.type(screen.getByRole('textbox', { name: /^Artist/ }), 'Munch')
  await user.click(save)
  expect(await screen.findByText('Choose a picture.')).toBeVisible()
  expect(created).toEqual([])

  await user.type(screen.getByRole('textbox', { name: /^Year/ }), '1893')
  await user.upload(
    screen.getByLabelText('Choose picture'),
    new File(['x'], 'scream.png', { type: 'image/png' }),
  )
  await user.click(await screen.findByRole('button', { name: 'Use image' }))
  expect(await screen.findByRole('img', { name: 'scream' })).toHaveAttribute(
    'src',
    `/api/inline-images/${image}`,
  )
  for (const [tab, name, artist] of [
    ['Deutsch', 'Der Schrei', 'Munch DE'],
    ['Русский', 'Крик', 'Мунк'],
  ]) {
    await user.click(screen.getByRole('tab', { name: new RegExp(tab) }))
    await user.type(screen.getByRole('textbox', { name: /^Name/ }), name)
    await user.type(screen.getByRole('textbox', { name: /^Artist/ }), artist)
  }
  await user.click(screen.getByRole('textbox', { name: 'Additional info' }))
  await user.paste('Темпера.')
  await user.click(save)
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/art/new-id'),
  )
  expect(created).toEqual([
    {
      year: '1893',
      imageName: image,
      translations: [
        {
          languageCode: 'EN',
          name: 'The Scream',
          artist: 'Munch',
          info: '',
          museum: '',
          artistCountry: '',
        },
        {
          languageCode: 'DE',
          name: 'Der Schrei',
          artist: 'Munch DE',
          info: '',
          museum: '',
          artistCountry: '',
        },
        {
          languageCode: 'RU',
          name: 'Крик',
          artist: 'Мунк',
          info: 'Темпера.',
          museum: '',
          artistCountry: '',
        },
      ],
    },
  ])
})

test('a file that is not an image is refused before any upload', async () => {
  mount('/art/new')
  const user = userEvent.setup({ applyAccept: false })
  await user.upload(
    await screen.findByLabelText('Choose picture'),
    new File(['x'], 'notes.txt', { type: 'text/plain' }),
  )
  expect(await screen.findByRole('alert')).toHaveTextContent(/JPEG, PNG/)
  expect(screen.queryByRole('img')).toBeNull()
})

test('editing loads the stored picture and replaces it on save', async () => {
  const updates: { year: string; imageName: string }[] = []
  server.use(
    http.get(`${api}/mona-id`, () => HttpResponse.json(mona)),
    http.put(`${api}/mona-id`, async ({ request }) => {
      updates.push((await request.json()) as (typeof updates)[number])
      return HttpResponse.json(mona)
    }),
  )
  const router = mount('/art/mona-id/edit')
  const user = userEvent.setup()
  const year = await screen.findByRole('textbox', { name: /^Year/ })
  expect(year).toHaveValue('c. 1503')
  expect(screen.getByRole('img', { name: 'Mona Lisa' })).toBeVisible()
  await user.clear(year)
  await user.type(year, '1503–1506')
  await user.click(screen.getByRole('button', { name: 'Save picture' }))
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/art/mona-id'),
  )
  expect(updates).toMatchObject([{ year: '1503–1506', imageName: image }])
})

test('the table shows the museum and sorts by every column', async () => {
  server.use(http.get(api, () => HttpResponse.json(pictures)))
  mount('/art?view=table')
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'Mona Lisa' })
  const museums = () =>
    within(screen.getByRole('table'))
      .getAllByRole('row')
      .slice(1)
      .map((row) => within(row).getAllByRole('cell')[3].textContent)
  expect(museums()).toEqual(['Louvre, Paris', 'Museum of Modern Art, New York'])
  await user.click(screen.getByRole('button', { name: 'Museum' }))
  await user.click(screen.getByRole('button', { name: 'Museum' }))
  expect(museums()).toEqual(['Museum of Modern Art, New York', 'Louvre, Paris'])
  expect(screen.getByRole('columnheader', { name: 'Museum' })).toHaveAttribute(
    'aria-sort',
    'descending',
  )
})

test('a picture names its museum and the country of its artist', async () => {
  server.use(http.get(`${api}/mona-id`, () => HttpResponse.json(mona)))
  mount('/art/mona-id')
  expect(await screen.findByText('Leonardo da Vinci (Italy)')).toBeVisible()
  expect(screen.getByText('Louvre, Paris')).toBeVisible()
})

test('editing saves the museum and the artist country', async () => {
  const updates: unknown[] = []
  server.use(
    http.get(`${api}/mona-id`, () => HttpResponse.json(mona)),
    http.put(`${api}/mona-id`, async ({ request }) => {
      updates.push(await request.json())
      return HttpResponse.json(mona)
    }),
  )
  mount('/art/mona-id/edit')
  const user = userEvent.setup()
  const country = await screen.findByRole('textbox', {
    name: 'Country of the artist',
  })
  expect(screen.getByRole('textbox', { name: 'Museum' })).toHaveValue(
    'Louvre, Paris',
  )
  await user.clear(country)
  await user.type(country, 'Italia')
  await user.click(screen.getByRole('button', { name: 'Save picture' }))
  await waitFor(() => expect(updates).toHaveLength(1))
  expect(updates[0]).toMatchObject({
    translations: [
      { languageCode: 'EN', museum: 'Louvre, Paris', artistCountry: 'Italia' },
      { languageCode: 'DE', museum: '', artistCountry: '' },
      { languageCode: 'RU', museum: '', artistCountry: '' },
    ],
  })
})

test('a missing picture shows a clear message instead of content', async () => {
  server.use(
    http.get(`${api}/gone`, () =>
      HttpResponse.json({ code: 'art_picture_not_found' }, { status: 404 }),
    ),
  )
  mount('/art/gone')
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'This picture does not exist or has been deleted.',
  )
})
