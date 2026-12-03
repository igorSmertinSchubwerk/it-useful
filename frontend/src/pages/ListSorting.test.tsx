import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../App'
import { server } from '../test/server'

function mount(path: string) {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

const firstColumn = () =>
  within(screen.getByRole('table'))
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[0].textContent)

test('the definitions table sorts by title by default and by every column from its headings', async () => {
  server.use(
    http.get('http://localhost/api/elements', () =>
      HttpResponse.json([
        {
          id: 'b',
          slug: 'http',
          titles: { EN: 'HTTP' },
          updatedAt: '2026-01-01T10:00:00Z',
        },
        {
          id: 'a',
          slug: 'dns',
          titles: { EN: 'DNS' },
          updatedAt: '2026-03-01T10:00:00Z',
        },
        {
          id: 'c',
          slug: 'api',
          titles: { EN: 'API' },
          updatedAt: '2026-02-01T10:00:00Z',
        },
      ]),
    ),
  )
  const router = mount('/it-definitions')
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'HTTP' })
  expect(firstColumn()).toEqual(['API', 'DNS', 'HTTP'])
  expect(screen.getByRole('columnheader', { name: 'Title' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  await user.click(screen.getByRole('button', { name: 'Title' }))
  expect(firstColumn()).toEqual(['HTTP', 'DNS', 'API'])
  expect(router.state.location.search).toBe('?sort=title-desc')
  await user.click(screen.getByRole('button', { name: 'Updated' }))
  expect(firstColumn()).toEqual(['HTTP', 'API', 'DNS'])
  expect(screen.getByRole('columnheader', { name: 'Updated' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  expect(screen.getByRole('combobox', { name: 'Sort by' })).toHaveValue(
    'oldest',
  )
})

test('the MD runner table sorts by name by default and by date from its headings', async () => {
  server.use(
    http.get('http://localhost/api/md-files', () =>
      HttpResponse.json([
        { id: 'v', name: 'VPN setup', updatedAt: '2026-11-01T10:00:00Z' },
        { id: 'd', name: 'Deploy notes', updatedAt: '2026-11-03T10:00:00Z' },
        // Java leaves out a zero fraction, so the later time is the longer text here.
        { id: 'z', name: 'Zone file', updatedAt: '2026-11-02T10:00:00.5Z' },
        { id: 'b', name: 'backup plan', updatedAt: '2026-11-02T10:00:00Z' },
      ]),
    ),
  )
  mount('/md-runner')
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'VPN setup' })
  expect(firstColumn()).toEqual([
    'backup plan',
    'Deploy notes',
    'VPN setup',
    'Zone file',
  ])
  await user.click(screen.getByRole('button', { name: 'Name' }))
  expect(firstColumn()).toEqual([
    'Zone file',
    'VPN setup',
    'Deploy notes',
    'backup plan',
  ])
  await user.click(screen.getByRole('button', { name: 'Updated' }))
  expect(firstColumn()).toEqual([
    'VPN setup',
    'backup plan',
    'Zone file',
    'Deploy notes',
  ])
  await user.click(screen.getByRole('button', { name: 'Updated' }))
  expect(firstColumn()).toEqual([
    'Deploy notes',
    'Zone file',
    'backup plan',
    'VPN setup',
  ])
})

test('the History table sorts by title by default and by date from its headings, untitled last', async () => {
  server.use(
    http.get('http://localhost/api/history-articles', () =>
      HttpResponse.json([
        { id: 'e', titles: { EN: 'ENIAC' }, updatedAt: '2026-11-03T10:00:00Z' },
        {
          id: 'a',
          titles: { EN: 'ARPANET' },
          updatedAt: '2026-11-01T10:00:00Z',
        },
        {
          id: 'u',
          titles: { DE: 'Nur Deutsch' },
          updatedAt: '2026-11-02T10:00:00Z',
        },
      ]),
    ),
  )
  mount('/history')
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'ENIAC' })
  const titled = () => firstColumn().slice(0, 2)
  expect(titled()).toEqual(['ARPANET', 'ENIAC'])
  expect(firstColumn()).toHaveLength(3)
  expect(screen.getByRole('columnheader', { name: 'Title' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  await user.click(screen.getByRole('button', { name: 'Title' }))
  expect(titled()).toEqual(['ENIAC', 'ARPANET'])
  await user.click(screen.getByRole('button', { name: 'Updated' }))
  expect(screen.getByRole('columnheader', { name: 'Updated' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  expect(firstColumn()).toEqual(['ARPANET', 'Translation missing', 'ENIAC'])
})
