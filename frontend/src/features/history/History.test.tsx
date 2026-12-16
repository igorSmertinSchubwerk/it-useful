import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const api = 'http://localhost/api/history-articles'
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}
const articles = [
  {
    id: 'eniac-id',
    titles: { EN: 'ENIAC', DE: 'ENIAC-Rechner', RU: 'ЭНИАК' },
    updatedAt: stamp.updatedAt,
  },
  {
    id: 'arpanet-id',
    titles: { EN: 'ARPANET', DE: 'ARPANET-Netz', RU: 'АРПАНЕТ' },
    updatedAt: stamp.updatedAt,
  },
]
const eniac = {
  id: 'eniac-id',
  translations: [
    {
      languageCode: 'EN',
      title: 'ENIAC',
      info: 'Built in **1945**.',
      description: '## Design\n\nIt used vacuum tubes.',
    },
    {
      languageCode: 'DE',
      title: 'ENIAC-Rechner',
      info: null,
      description: null,
    },
    {
      languageCode: 'RU',
      title: 'ЭНИАК',
      info: 'Создан в 1945 году.',
      description: null,
    },
  ],
  ...stamp,
}

function mount(path = '/history') {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

test('History is a tab and lists the articles by title in the chosen language', async () => {
  server.use(http.get(api, () => HttpResponse.json(articles)))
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
  await screen.findByRole('link', { name: 'ENIAC' })
  const table = screen.getByRole('table')
  expect(
    within(table)
      .getAllByRole('link')
      .map((link) => link.textContent)
      .filter(Boolean),
  ).toEqual(['ARPANET', 'ENIAC'])
  expect(screen.getByRole('status')).toHaveTextContent('Shown: 2 / 2')
  const create = screen.getByRole('link', { name: 'New article' })
  expect(create).toHaveAttribute('href', '/history/new')
  expect(create.parentElement).toHaveAttribute('data-dock')

  await user.click(screen.getByRole('radio', { name: 'DE' }))
  expect(screen.getByRole('link', { name: 'ENIAC-Rechner' })).toHaveAttribute(
    'href',
    '/history/eniac-id?language=DE',
  )
  await user.type(screen.getByLabelText('Search title'), 'netz')
  expect(screen.queryByRole('link', { name: 'ENIAC-Rechner' })).toBeNull()
  expect(screen.getByRole('link', { name: 'ARPANET-Netz' })).toBeVisible()
})

test('a row opens the article with its title, info and description', async () => {
  server.use(
    http.get(api, () => HttpResponse.json(articles)),
    http.get(`${api}/eniac-id`, () => HttpResponse.json(eniac)),
  )
  const router = mount()
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'ENIAC' })
  await user.click(screen.getAllByRole('cell')[3])
  expect(router.state.location.pathname).toBe('/history/eniac-id')
  expect(
    await screen.findByRole('heading', { level: 2, name: 'ENIAC' }),
  ).toBeVisible()
  expect(screen.getByText('1945')).toHaveProperty('tagName', 'STRONG')
  expect(
    screen.getByRole('heading', { level: 2, name: 'Description' }),
  ).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Design' })).toBeVisible()
  const edit = screen.getByRole('link', { name: 'Edit article' })
  expect(edit).toHaveAttribute('href', '/history/eniac-id/edit')
  expect(edit.parentElement).toHaveAttribute('data-dock')
  expect(
    screen.getByRole('link', { name: 'Back to articles' }),
  ).toHaveAttribute('href', '/history')

  await user.click(screen.getByRole('radio', { name: 'DE' }))
  expect(
    await screen.findByRole('heading', { level: 2, name: 'ENIAC-Rechner' }),
  ).toBeVisible()
  expect(
    screen.getByText('No info has been added in this language yet.'),
  ).toBeVisible()
  expect(screen.queryByRole('heading', { name: 'Description' })).toBeNull()
})

test('a new article needs a title in every language and saves all three', async () => {
  const created: unknown[] = []
  server.use(
    http.get(api, () => HttpResponse.json([])),
    http.post(api, async ({ request }) => {
      created.push(await request.json())
      return HttpResponse.json({ ...eniac, id: 'new-id' }, { status: 201 })
    }),
    http.get(`${api}/new-id`, () =>
      HttpResponse.json({ ...eniac, id: 'new-id' }),
    ),
  )
  const router = mount('/history/new')
  const user = userEvent.setup()
  expect(
    await screen.findByRole('heading', { level: 1, name: 'New article' }),
  ).toBeVisible()
  const save = await screen.findByRole('button', { name: 'Save article' })
  expect(save.parentElement).toHaveAttribute('data-dock')
  await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'Zuse Z3')
  await user.click(screen.getByRole('textbox', { name: 'Info' }))
  await user.paste('Berlin, 1941')
  await user.click(save)
  expect(
    await screen.findByText('Check the marked fields in every language tab.'),
  ).toBeVisible()
  expect(created).toEqual([])

  await user.click(screen.getByRole('tab', { name: /Deutsch/ }))
  await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'Zuse Z3 DE')
  await user.click(screen.getByRole('textbox', { name: 'Description' }))
  await user.paste('Der erste Rechner.')
  await user.click(screen.getByRole('tab', { name: /Русский/ }))
  await user.type(screen.getByRole('textbox', { name: /^Title/ }), 'Цузе Z3')
  await user.click(save)
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/history/new-id'),
  )
  expect(created).toEqual([
    {
      translations: [
        {
          languageCode: 'EN',
          title: 'Zuse Z3',
          info: 'Berlin, 1941',
          description: '',
        },
        {
          languageCode: 'DE',
          title: 'Zuse Z3 DE',
          info: '',
          description: 'Der erste Rechner.',
        },
        { languageCode: 'RU', title: 'Цузе Z3', info: '', description: '' },
      ],
    },
  ])
})

test('editing loads the stored article and replaces it on save', async () => {
  const updates: { translations: { title: string }[] }[] = []
  server.use(
    http.get(`${api}/eniac-id`, () => HttpResponse.json(eniac)),
    http.put(`${api}/eniac-id`, async ({ request }) => {
      updates.push((await request.json()) as (typeof updates)[number])
      return HttpResponse.json(eniac)
    }),
  )
  const router = mount('/history/eniac-id/edit?language=RU')
  const user = userEvent.setup()
  const title = await screen.findByRole('textbox', { name: /^Title/ })
  expect(title).toHaveValue('ЭНИАК')
  await user.type(title, ' 1')
  await user.click(screen.getByRole('button', { name: 'Save article' }))
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/history/eniac-id'),
  )
  expect(updates[0].translations.map((entry) => entry.title)).toEqual([
    'ENIAC',
    'ENIAC-Rechner',
    'ЭНИАК 1',
  ])
})

test('a missing article shows a clear message instead of content', async () => {
  server.use(
    http.get(`${api}/gone`, () =>
      HttpResponse.json({ code: 'history_article_not_found' }, { status: 404 }),
    ),
  )
  mount('/history/gone')
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'This article does not exist or has been deleted.',
  )
})
