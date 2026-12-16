import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import App from '../../App'
import { server } from '../../test/server'

const api = 'http://localhost/api/md-files'
const files = [
  { id: 'deploy-id', name: 'Deploy notes', updatedAt: '2026-11-01T10:00:00Z' },
  { id: 'vpn-id', name: 'VPN setup', updatedAt: '2026-11-02T10:00:00Z' },
]
const deploy = {
  ...files[0],
  content: '## Steps\n\nRun the **script**.',
  createdAt: '2026-11-01T10:00:00Z',
}

function mount(path = '/md-runner') {
  const router = createMemoryRouter([{ path: '*', element: <App /> }], {
    initialEntries: [path],
  })
  render(<RouterProvider router={router} />)
  return router
}

test('MD runner is a tab and lists the stored files', async () => {
  server.use(http.get(api, () => HttpResponse.json(files)))
  mount()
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
  expect(
    await screen.findByRole('link', { name: 'Deploy notes' }),
  ).toBeVisible()
  expect(screen.getByRole('status')).toHaveTextContent('Shown: 2 / 2')
  const dock = screen.getByRole('link', { name: 'New MD file' }).parentElement!
  expect(dock).toHaveAttribute('data-dock')
  expect(within(dock).getByLabelText('Upload files')).toBeInTheDocument()

  await userEvent.type(screen.getByLabelText('Search name'), 'vpn')
  expect(screen.queryByRole('link', { name: 'Deploy notes' })).toBeNull()
  expect(screen.getByRole('link', { name: 'VPN setup' })).toBeVisible()
})

test('a row opens the reader with rendered Markdown, an edit button and a back dock', async () => {
  server.use(
    http.get(api, () => HttpResponse.json(files)),
    http.get(`${api}/deploy-id`, () => HttpResponse.json(deploy)),
  )
  const router = mount()
  const user = userEvent.setup()
  await screen.findByRole('link', { name: 'Deploy notes' })
  await user.click(screen.getAllByRole('cell')[1])
  expect(router.state.location.pathname).toBe('/md-runner/deploy-id')
  expect(
    await screen.findByRole('heading', { name: 'Deploy notes' }),
  ).toBeVisible()
  expect(screen.getByRole('heading', { name: 'Steps' })).toBeVisible()
  expect(screen.getByText('script')).toHaveProperty('tagName', 'STRONG')
  const edit = screen.getByRole('link', { name: 'Edit MD file' })
  expect(edit).toHaveAttribute('href', '/md-runner/deploy-id/edit')
  expect(edit.parentElement).toHaveAttribute('data-dock')
  const back = screen.getByRole('link', { name: 'Back to files' })
  expect(back.parentElement).toHaveAttribute('data-dock')
  expect(back).toHaveAttribute('href', '/md-runner')
})

test('uploading files stores each one under its file name and reports the result', async () => {
  const created: { name: string; content: string }[] = []
  server.use(
    http.get(api, () => HttpResponse.json([])),
    http.post(api, async ({ request }) => {
      const body = (await request.json()) as { name: string; content: string }
      created.push(body)
      return HttpResponse.json(
        { ...deploy, ...body, id: `id-${created.length}` },
        { status: 201 },
      )
    }),
  )
  mount()
  const user = userEvent.setup()
  await screen.findByText('No files yet.')
  await user.upload(screen.getByLabelText('Upload files'), [
    new File(['# One'], 'first note.md', { type: 'text/markdown' }),
    new File(['Two'], 'second.markdown', { type: 'text/markdown' }),
    new File(['x'.repeat(300_001)], 'huge.md', { type: 'text/markdown' }),
  ])
  const result = await screen.findByTestId('md-upload-result')
  expect(result).toHaveTextContent('Uploaded: 2')
  expect(result).toHaveTextContent('huge.md')
  expect(created).toEqual([
    { name: 'first note', content: '# One' },
    { name: 'second', content: 'Two' },
  ])
})

test('a new file needs a name, then saves once and opens in the reader', async () => {
  const created: unknown[] = []
  server.use(
    http.get(api, () => HttpResponse.json([])),
    http.post(api, async ({ request }) => {
      created.push(await request.json())
      return HttpResponse.json({ ...deploy, id: 'new-id' }, { status: 201 })
    }),
    http.get(`${api}/new-id`, () =>
      HttpResponse.json({ ...deploy, id: 'new-id' }),
    ),
  )
  const router = mount('/md-runner/new')
  const user = userEvent.setup()
  expect(
    await screen.findByRole('heading', { level: 1, name: 'New MD file' }),
  ).toBeVisible()
  const cancel = await screen.findByRole('link', { name: 'Cancel' })
  expect(cancel.parentElement).toHaveAttribute('data-dock')
  await user.click(screen.getByRole('button', { name: 'Save file' }))
  expect(await screen.findByText('This field is required.')).toBeVisible()
  expect(created).toEqual([])

  await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Runbook')
  await user.click(screen.getByRole('textbox', { name: 'Content' }))
  await user.paste('Restart the service.')
  await user.click(screen.getByRole('button', { name: 'Save file' }))
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/md-runner/new-id'),
  )
  expect(created).toEqual([
    { name: 'Runbook', content: 'Restart the service.' },
  ])
})

test('editing loads the stored file and replaces it on save', async () => {
  const updates: unknown[] = []
  server.use(
    http.get(api, () => HttpResponse.json(files)),
    http.get(`${api}/deploy-id`, () => HttpResponse.json(deploy)),
    http.put(`${api}/deploy-id`, async ({ request }) => {
      updates.push(await request.json())
      return HttpResponse.json(deploy)
    }),
  )
  const router = mount('/md-runner/deploy-id/edit')
  const user = userEvent.setup()
  const name = await screen.findByRole('textbox', { name: 'Name' })
  expect(name).toHaveValue('Deploy notes')
  await user.type(name, ' v2')
  await user.click(screen.getByRole('button', { name: 'Save file' }))
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/md-runner/deploy-id'),
  )
  expect(updates).toEqual([
    { name: 'Deploy notes v2', content: '## Steps\n\nRun the **script**.' },
  ])
})

test('a missing file shows a clear message instead of content', async () => {
  server.use(
    http.get(`${api}/gone`, () =>
      HttpResponse.json({ code: 'md_file_not_found' }, { status: 404 }),
    ),
  )
  mount('/md-runner/gone')
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'This file does not exist or has been deleted.',
  )
})
