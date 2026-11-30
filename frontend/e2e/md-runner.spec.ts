import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

type Stored = { id: string; name: string; content: string }
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}

/** Serves the MD files API from memory and records every write. */
async function serve(page: Page, initial: Stored[]) {
  const files = [...initial]
  const writes: { method: string; body: unknown }[] = []
  await page.route('**/api/md-files', async (route) => {
    const request = route.request()
    if (request.method() === 'GET')
      return route.fulfill({
        json: files.map(({ id, name }) => ({
          id,
          name,
          updatedAt: stamp.updatedAt,
        })),
      })
    const body = request.postDataJSON() as { name: string; content: string }
    writes.push({ method: 'POST', body })
    const created = { id: `id-${files.length + 1}`, ...body }
    files.push(created)
    return route.fulfill({ status: 201, json: { ...created, ...stamp } })
  })
  await page.route('**/api/md-files/*', async (route) => {
    const request = route.request()
    const id = request.url().split('/').pop()!
    const index = files.findIndex((file) => file.id === id)
    if (index < 0)
      return route.fulfill({ status: 404, json: { code: 'md_file_not_found' } })
    if (request.method() === 'DELETE') {
      writes.push({ method: 'DELETE', body: id })
      files.splice(index, 1)
      return route.fulfill({ status: 204 })
    }
    if (request.method() === 'PUT') {
      const body = request.postDataJSON() as { name: string; content: string }
      writes.push({ method: 'PUT', body })
      files[index] = { id, ...body }
    }
    return route.fulfill({ json: { ...files[index], ...stamp } })
  })
  return writes
}

const deploy = {
  id: 'deploy-id',
  name: 'Deploy notes',
  content:
    '## Steps\n\nRun the **script**.\n\n- one\n- two\n\n[Docs](https://example.com)',
}

async function expectAccessible(page: Page) {
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
}

for (const theme of ['light', 'dark'] as const) {
  test(`${theme}: list, reader and editor are accessible on a phone and keep the section colours`, async ({
    page,
  }) => {
    await serve(page, [deploy])
    await page.emulateMedia({ colorScheme: theme })
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/md-runner')
    await expect(
      page.getByRole('link', { name: 'MD runner', exact: true }),
    ).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('[data-section]')).toHaveAttribute(
      'data-section',
      'md-runner',
    )
    await expect(
      page.getByRole('link', { name: 'Deploy notes', exact: true }),
    ).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Deploy notes', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Steps' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Docs' })).toHaveCSS(
      'text-decoration-line',
      'none',
    )
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Edit MD file', exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue(
      'Deploy notes',
    )
    await expectAccessible(page)
  })
}

test('writes a new file with typed formatting, then edits and deletes it', async ({
  page,
}) => {
  const writes = await serve(page, [])
  await page.goto('/md-runner')
  await expect(page.getByText('No files yet.')).toBeVisible()
  await page.getByRole('link', { name: 'New MD file' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'New MD file',
  )
  await expect(
    page.locator('[data-dock]').filter({
      has: page.getByRole('button', { name: 'Save file' }),
    }),
  ).toHaveCSS('position', 'sticky')
  await page.getByRole('textbox', { name: 'Name' }).fill('Runbook')
  await page.getByRole('textbox', { name: 'Content' }).click()
  await page.getByRole('button', { name: 'Bold' }).click()
  await page.keyboard.type('Restart')
  await page.getByRole('button', { name: 'Bold' }).click()
  await page.keyboard.type(' the service.')
  await page.getByRole('button', { name: 'Save file' }).click()

  await expect(page).toHaveURL(/\/md-runner\/id-1$/)
  await expect(page.getByRole('heading', { name: 'Runbook' })).toBeVisible()
  await expect(page.locator('strong')).toHaveText('Restart')
  expect(writes).toEqual([
    {
      method: 'POST',
      body: { name: 'Runbook', content: '**Restart** the service.' },
    },
  ])

  await page.getByRole('link', { name: 'Edit MD file', exact: true }).click()
  await page.getByRole('textbox', { name: 'Name' }).fill('Runbook v2')
  await page.getByRole('button', { name: 'Save file' }).click()
  await expect(page.getByRole('heading', { name: 'Runbook v2' })).toBeVisible()
  expect(writes[1]).toEqual({
    method: 'PUT',
    body: { name: 'Runbook v2', content: '**Restart** the service.' },
  })

  await page.getByRole('link', { name: 'Back to files' }).click()
  await page.getByRole('button', { name: 'Delete: Runbook v2' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Runbook v2')
  await expectAccessible(page)
  await dialog.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(page.getByText('No files yet.')).toBeVisible()
  await expect(page.getByRole('status')).toContainText('File deleted.')
  expect(writes[2]).toEqual({ method: 'DELETE', body: 'id-1' })
})

test('uploads several files at once and leaves an unsaved draft only after a warning', async ({
  page,
}) => {
  const writes = await serve(page, [])
  await page.goto('/md-runner')
  await page.getByLabel('Upload files').setInputFiles([
    {
      name: 'first.md',
      mimeType: 'text/markdown',
      buffer: Buffer.from('# First'),
    },
    {
      name: 'second.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Second'),
    },
  ])
  await expect(page.getByTestId('md-upload-result')).toContainText(
    'Uploaded: 2',
  )
  await expect(page.locator('tbody tr')).toHaveCount(2)
  expect(writes.map((write) => write.body)).toEqual([
    { name: 'first', content: '# First' },
    { name: 'second', content: 'Second' },
  ])

  await page.getByRole('link', { name: 'New MD file' }).click()
  await page.getByRole('textbox', { name: 'Name' }).fill('Draft')
  await page.getByRole('link', { name: 'Cancel' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page).toHaveURL(/\/md-runner\/new$/)
})
