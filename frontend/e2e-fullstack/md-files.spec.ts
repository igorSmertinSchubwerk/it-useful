import { expect, test } from '@playwright/test'

test('upload, read, edit and delete a Markdown file through the real API', async ({
  page,
  request,
}) => {
  // An empty store guards against accidentally targeting development data.
  expect(await (await request.get('/api/md-files')).json()).toEqual([])
  await page.goto('/md-runner')
  await page.getByLabel('Upload files').setInputFiles({
    name: 'Deploy notes.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from('## Steps\n\nRun the **script**.'),
  })
  await expect(page.getByTestId('md-upload-result')).toContainText(
    'Uploaded: 1',
  )

  await page.getByRole('link', { name: 'Deploy notes', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Steps' })).toBeVisible()
  await page.reload()
  await expect(page.locator('strong')).toHaveText('script')

  await page.getByRole('link', { name: 'Edit MD file', exact: true }).click()
  await page.getByRole('textbox', { name: 'Name' }).fill('Release notes')
  await page.getByRole('textbox', { name: 'Content' }).click()
  await page.keyboard.press('Control+End')
  await page.keyboard.type(' Then verify.')
  await page.getByRole('button', { name: 'Save file' }).click()
  await expect(
    page.getByRole('heading', { name: 'Release notes' }),
  ).toBeVisible()
  const stored = (await (await request.get('/api/md-files')).json()) as {
    id: string
    name: string
  }[]
  expect(stored.map((file) => file.name)).toEqual(['Release notes'])
  const detail = (await (
    await request.get(`/api/md-files/${stored[0].id}`)
  ).json()) as { content: string }
  expect(detail.content).toBe('## Steps\n\nRun the **script**. Then verify.')

  await page.getByRole('link', { name: 'Back to files' }).click()
  await page.getByRole('button', { name: 'Delete: Release notes' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(page.getByText('No files yet.')).toBeVisible()
  expect(await (await request.get('/api/md-files')).json()).toEqual([])
})

test('stores a file above 50,000 characters and an image placed in its text', async ({
  page,
  request,
}) => {
  const paragraph = 'Привет, мир. '.repeat(20)
  const body = Array.from({ length: 300 }, () => paragraph).join('\n\n')
  expect(body.length).toBeGreaterThan(70_000)
  await page.goto('/md-runner')
  await page.getByLabel('Upload files').setInputFiles({
    name: 'Guide.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from(`| A | B |\n| --- | --- |\n| 1 | 2 |\n\n${body}`),
  })
  await expect(page.getByTestId('md-upload-result')).toContainText(
    'Uploaded: 1',
  )
  await page.getByRole('link', { name: 'Guide', exact: true }).click()
  await expect(
    page.getByRole('columnheader', { name: 'A', exact: true }),
  ).toBeVisible()

  await page
    .locator('[data-dock]')
    .getByRole('link', { name: 'Edit MD file', exact: true })
    .click()
  await page.getByRole('textbox', { name: 'Content' }).click()
  await page.getByLabel('Image', { exact: true }).setInputFiles({
    name: 'dot.png',
    mimeType: 'image/png',
    buffer: Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      'base64',
    ),
  })
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(
    page.getByRole('textbox', { name: 'Content' }).locator('img[alt="dot"]'),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Save file' }).click()
  await expect(page.getByRole('img', { name: 'dot' })).toHaveJSProperty(
    'naturalWidth',
    1,
  )
  await expect(
    page.getByRole('columnheader', { name: 'A', exact: true }),
  ).toBeVisible()

  const [stored] = (await (await request.get('/api/md-files')).json()) as {
    id: string
  }[]
  await request.delete(`/api/md-files/${stored.id}`)
})
