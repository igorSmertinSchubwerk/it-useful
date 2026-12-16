import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const csrf = { headerName: 'X-CSRF-TOKEN', token: 'session-csrf-token' }
const adminSession = {
  email: 'admin@example.com',
  role: 'ADMIN',
  status: 'CONFIRMED',
  csrf,
}
const definitions = [
  {
    id: 'old-id',
    slug: 'ftp',
    titles: { EN: 'FTP' },
    updatedAt: '2026-01-01T10:00:00Z',
  },
  {
    id: 'new-id',
    slug: 'http',
    titles: { EN: 'HTTP' },
    updatedAt: '2026-03-01T10:00:00Z',
  },
  {
    id: 'mid-id',
    slug: 'dns',
    titles: { EN: 'DNS' },
    updatedAt: '2026-02-01T10:00:00Z',
  },
  {
    id: 'oldest-id',
    slug: 'smtp',
    titles: { EN: 'SMTP' },
    updatedAt: '2025-12-01T10:00:00Z',
  },
]

beforeEach(() => localStorage.clear())

function renderApp(path: string, authenticationEnabled = false) {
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

function serveDefinitions() {
  server.use(
    http.get('http://localhost/api/md-files', () =>
      HttpResponse.json([
        { id: 'o', name: 'Oldest', updatedAt: '2026-01-01T00:00:00Z' },
        { id: 'n', name: 'Newest', updatedAt: '2026-03-01T00:00:00Z' },
        { id: 'm', name: 'Middle', updatedAt: '2026-02-01T00:00:00Z' },
      ]),
    ),
  )
  server.use(
    http.get('http://localhost/api/elements', () =>
      HttpResponse.json(definitions),
    ),
  )
}

function card(name: string) {
  return screen.getByRole('region', { name })
}

test('dashboard shows a card per section with definition count and latest changes', async () => {
  serveDefinitions()
  renderApp('/')

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Dashboard' }),
  ).toBeVisible()
  const definitionsCard = card('IT definitions')
  expect(
    await within(definitionsCard).findByText('4 definitions'),
  ).toBeVisible()
  const latest = within(definitionsCard)
    .getAllByRole('listitem')
    .map((item) => item.textContent)
  expect(latest).toHaveLength(3)
  expect(latest[0]).toContain('HTTP')
  expect(latest[1]).toContain('DNS')
  expect(latest[2]).toContain('FTP')
  expect(
    within(definitionsCard).getByRole('link', { name: 'HTTP' }),
  ).toHaveAttribute('href', '/it-definitions/new-id')
  expect(
    within(definitionsCard).getByRole('link', { name: 'Open IT definitions' }),
  ).toHaveAttribute('href', '/it-definitions')

  expect(
    screen.queryByRole('region', { name: 'Settings' }),
  ).not.toBeInTheDocument()

  const filesCard = card('MD runner')
  expect(await within(filesCard).findByText('3 files')).toBeVisible()
  expect(
    within(filesCard)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Newest', 'Middle', 'Oldest'])
  expect(
    within(filesCard).getByRole('link', { name: 'Newest' }),
  ).toHaveAttribute('href', '/md-runner/n')
  expect(
    within(filesCard).getByRole('link', { name: 'Open MD runner' }),
  ).toHaveAttribute('href', '/md-runner')
  expect(document.title).toBe('Dashboard | Magpie')
})

test('main menu has seven tabs and the settings icon opens Settings', async () => {
  renderApp('/it-definitions')
  const main = await screen.findByRole('navigation', {
    name: 'Main navigation',
  })
  expect(
    within(main)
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
  expect(
    within(main).getByRole('link', { name: 'IT definitions' }),
  ).toHaveAttribute('aria-current', 'page')

  await userEvent.click(
    within(screen.getByRole('banner')).getByRole('link', { name: 'Settings' }),
  )
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Settings' }),
  ).toBeVisible()
  expect(
    screen.queryByRole('combobox', { name: 'Interface language' }),
  ).toBeNull()
})

test('signing in opens the dashboard', async () => {
  let signedIn = false
  server.use(
    http.get('http://localhost/api/session', () =>
      signedIn
        ? HttpResponse.json({ ...adminSession, role: 'USER' })
        : HttpResponse.json(
            { code: 'authentication_required' },
            { status: 401 },
          ),
    ),
    http.get('http://localhost/api/session/csrf', () =>
      HttpResponse.json({ headerName: 'X-CSRF-TOKEN', token: 'anonymous' }),
    ),
    http.post('http://localhost/api/session/login', () => {
      signedIn = true
      return new HttpResponse(null, { status: 204 })
    }),
  )
  const router = renderApp('/sign-in', true)

  await userEvent.type(
    await screen.findByLabelText('Email address'),
    'user@example.com',
  )
  await userEvent.type(screen.getByLabelText('Password'), 'secret password')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(
    await screen.findByRole('heading', { level: 1, name: 'Dashboard' }),
  ).toBeVisible()
  expect(router.state.location.pathname).toBe('/')
})

test.each([
  ['/admin/accounts', 'Accounts'],
  ['/account/password', 'Change password'],
])(
  'the old address %s opens Settings with the %s card',
  async (oldPath, card) => {
    server.use(
      http.get('http://localhost/api/session', () =>
        HttpResponse.json(adminSession),
      ),
      http.get('http://localhost/api/admin/*', () => HttpResponse.json([])),
    )
    const router = renderApp(oldPath, true)

    expect(await screen.findByRole('region', { name: card })).toBeVisible()
    expect(router.state.location.pathname).toBe('/settings')
  },
)

test('the latest definitions use English titles like the list, whatever the interface language', async () => {
  localStorage.setItem('it-useful.ui-language', 'de')
  server.use(
    http.get('http://localhost/api/elements', () =>
      HttpResponse.json([
        {
          id: 'http-id',
          slug: 'http',
          titles: { EN: 'HTTP', DE: 'HTTP auf Deutsch' },
          updatedAt: '2026-03-01T10:00:00Z',
        },
      ]),
    ),
  )
  renderApp('/')

  const definitionsCard = await screen.findByRole('region', {
    name: 'IT-Begriffe',
  })
  expect(
    await within(definitionsCard).findByRole('link', { name: 'HTTP' }),
  ).toHaveAttribute('href', '/it-definitions/http-id')
  expect(within(definitionsCard).getByText('1 Begriff')).toBeVisible()
})

test.each(['/settings', '/settings/'])(
  'the interface language stays selectable once on %s while waiting for confirmation',
  async (path) => {
    server.use(
      http.get('http://localhost/api/session', () =>
        HttpResponse.json({
          ...adminSession,
          role: 'USER',
          status: 'ACCEPTED',
        }),
      ),
    )
    renderApp(path, true)

    expect(
      await screen.findByRole('heading', { name: 'Waiting for confirmation' }),
    ).toBeVisible()
    expect(
      screen.getAllByRole('button', { name: 'Interface language' }),
    ).toHaveLength(1)
  },
)

test('a signed-in user on /settings/ picks the language only in the top menu', async () => {
  renderApp('/settings/')
  expect(
    await screen.findByRole('heading', { level: 1, name: 'Settings' }),
  ).toBeVisible()
  expect(
    screen.queryByRole('combobox', { name: 'Interface language' }),
  ).toBeNull()
  expect(
    screen.getAllByRole('button', { name: 'Interface language' }),
  ).toHaveLength(1)
})

test('a signed-out user with an old bookmark lands on the new address after sign-in', async () => {
  let signedIn = false
  server.use(
    http.get('http://localhost/api/session', () =>
      signedIn
        ? HttpResponse.json(adminSession)
        : HttpResponse.json(
            { code: 'authentication_required' },
            { status: 401 },
          ),
    ),
    http.get('http://localhost/api/session/csrf', () =>
      HttpResponse.json({ headerName: 'X-CSRF-TOKEN', token: 'anonymous' }),
    ),
    http.post('http://localhost/api/session/login', () => {
      signedIn = true
      return new HttpResponse(null, { status: 204 })
    }),
    http.get('http://localhost/api/admin/*', () => HttpResponse.json([])),
  )
  const router = renderApp('/admin/accounts', true)

  await userEvent.type(
    await screen.findByLabelText('Email address'),
    'admin@example.com',
  )
  await userEvent.type(screen.getByLabelText('Password'), 'secret password')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(await screen.findByRole('region', { name: 'Accounts' })).toBeVisible()
  expect(router.state.location.pathname).toBe('/settings')
})

test('the definition list lives at /it-definitions under the IT definitions tab', async () => {
  serveDefinitions()
  renderApp('/it-definitions')

  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'A home for your IT knowledge',
    }),
  ).toBeVisible()
  expect(
    within(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    ).getByRole('link', { name: 'IT definitions' }),
  ).toHaveAttribute('aria-current', 'page')
  expect(await screen.findByRole('link', { name: 'HTTP' })).toHaveAttribute(
    'href',
    '/it-definitions/new-id',
  )
})

test.each([
  ['/elements', '/it-definitions'],
  ['/elements/new', '/it-definitions/new'],
  ['/elements/new-id?language=DE', '/it-definitions/new-id?language=DE'],
  ['/elements/new-id/edit', '/it-definitions/new-id/edit'],
])('the old address %s opens %s', async (oldPath, newPath) => {
  const router = renderApp(oldPath)

  expect(await screen.findByRole('heading', { level: 1 })).toBeVisible()
  expect(
    `${router.state.location.pathname}${router.state.location.search}`,
  ).toBe(newPath)
})

test('an old definition link keeps its section anchor', async () => {
  const router = renderApp('/elements/new-id?language=DE#examples')

  expect(await screen.findByRole('heading', { level: 1 })).toBeVisible()
  const { pathname, search, hash } = router.state.location
  expect(`${pathname}${search}${hash}`).toBe(
    '/it-definitions/new-id?language=DE#examples',
  )
})

test('a signed-out user with an old definition link lands on the new address after sign-in', async () => {
  let signedIn = false
  server.use(
    http.get('http://localhost/api/session', () =>
      signedIn
        ? HttpResponse.json({ ...adminSession, role: 'USER' })
        : HttpResponse.json(
            { code: 'authentication_required' },
            { status: 401 },
          ),
    ),
    http.get('http://localhost/api/session/csrf', () =>
      HttpResponse.json({ headerName: 'X-CSRF-TOKEN', token: 'anonymous' }),
    ),
    http.post('http://localhost/api/session/login', () => {
      signedIn = true
      return new HttpResponse(null, { status: 204 })
    }),
  )
  const router = renderApp('/elements/a%2Fb?language=DE', true)

  await userEvent.type(
    await screen.findByLabelText('Email address'),
    'user@example.com',
  )
  await userEvent.type(screen.getByLabelText('Password'), 'secret password')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))

  expect(
    await screen.findByRole('heading', {
      level: 1,
      name: 'Definition details',
    }),
  ).toBeVisible()
  const { pathname, search } = router.state.location
  expect(`${pathname}${search}`).toBe('/it-definitions/a%2Fb?language=DE')
})

test('dashboard has a History card and every card button takes the colour of its section', async () => {
  serveDefinitions()
  server.use(
    http.get('http://localhost/api/history-articles', () =>
      HttpResponse.json([
        { id: 'a', titles: { EN: 'Older' }, updatedAt: '2026-01-01T00:00:00Z' },
        { id: 'b', titles: { EN: 'Newer' }, updatedAt: '2026-02-01T00:00:00Z' },
      ]),
    ),
  )
  server.use(
    http.get('http://localhost/api/art-pictures', () =>
      HttpResponse.json([
        {
          id: 'g',
          names: { EN: 'Guernica' },
          artists: { EN: 'Picasso' },
          museums: {},
          year: '1937',
          imageName: '0b2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.jpg',
          updatedAt: '2026-01-01T00:00:00Z',
        },
      ]),
    ),
  )
  renderApp('/')

  const history = await screen.findByRole('region', { name: 'History' })
  expect(await within(history).findByText('2 articles')).toBeVisible()
  expect(
    within(history)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Newer', 'Older'])
  expect(
    within(history).getByRole('link', { name: 'Open History' }),
  ).toHaveAttribute('href', '/history')
  expect(
    ['IT definitions', 'MD runner', 'History', 'Art'].map(
      (name) =>
        within(card(name)).getByRole('link', { name: /^Open/ }).dataset.section,
    ),
  ).toEqual(['definitions', 'md-runner', 'history', 'art'])
  const art = card('Art')
  expect(await within(art).findByText('1 picture')).toBeVisible()
  expect(within(art).getByRole('link', { name: 'Guernica' })).toHaveAttribute(
    'href',
    '/art/g',
  )
  expect(within(art).getByRole('link', { name: 'Open Art' })).toHaveAttribute(
    'href',
    '/art',
  )
})

test('the BeerJoy card counts the beers and links the ones changed last', async () => {
  server.use(
    http.get('http://localhost/api/beers', () =>
      HttpResponse.json([
        {
          id: 'old',
          brand: 'Sol',
          names: {},
          origins: {},
          kinds: {},
          strength: 5,
          rating: 6.5,
          updatedAt: '2026-11-01T10:00:00Z',
        },
        {
          id: 'new',
          brand: 'Westmalle',
          names: { EN: 'Dubbel' },
          origins: {},
          kinds: {},
          strength: 5,
          rating: 9,
          updatedAt: '2026-11-02T10:00:00Z',
        },
      ]),
    ),
  )
  renderApp('/')
  const card = await screen.findByRole('region', { name: 'BeerJoy' })
  expect(
    within(card).getByRole('link', { name: 'Open BeerJoy' }).dataset.section,
  ).toBe('beerjoy')
  expect(await within(card).findByText('2 beers')).toBeVisible()
  expect(
    within(card)
      .getAllByRole('listitem')
      .map((item) => item.textContent),
  ).toEqual(['Westmalle Dubbel', 'Sol'])
  expect(
    within(card).getByRole('link', { name: 'Westmalle Dubbel' }),
  ).toHaveAttribute('href', '/beerjoy/new')
  expect(
    within(card).getByRole('link', { name: 'Open BeerJoy' }),
  ).toHaveAttribute('href', '/beerjoy')
})
