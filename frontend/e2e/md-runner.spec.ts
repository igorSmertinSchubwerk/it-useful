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
    // On a phone the section links sit in the burger menu.
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(
      page.getByRole('link', { name: 'MD runner', exact: true }),
    ).toHaveAttribute('aria-current', 'page')
    await page.keyboard.press('Escape')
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

const pixel = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
)
const imageA = '/api/inline-images/11111111-2222-3333-4444-555555555555.png'
const imageB = '/api/inline-images/66666666-7777-8888-9999-000000000000.png'

test('reader shows tables as tables and images side by side, enlarged on click', async ({
  page,
}) => {
  await serve(page, [
    {
      id: 'net-id',
      name: 'Network',
      content: `| Device | Address |\n| --- | --- |\n| Router | 192.168.2.1 |\n\n![Rack](${imageA}) ![Switch](${imageB})`,
    },
  ])
  await page.route('**/api/inline-images/*', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="800"><rect width="1600" height="800" fill="#0f766e"/></svg>',
    }),
  )
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/md-runner/net-id')
  await expect(page.getByRole('columnheader', { name: 'Device' })).toBeVisible()
  await expect(page.getByRole('cell', { name: '192.168.2.1' })).toBeVisible()

  const rack = page.getByRole('button', { name: 'Rack' })
  const paragraph = (await rack.locator('..').boundingBox())!
  const first = (await rack.boundingBox())!
  const second = (await page
    .getByRole('button', { name: 'Switch' })
    .boundingBox())!
  expect(first.width / paragraph.width).toBeCloseTo(0.45, 2)
  expect(second.y).toBe(first.y)
  expect(first.x + first.width / 2).toBeLessThan(
    paragraph.x + paragraph.width / 2,
  )
  expect(second.x + second.width / 2).toBeGreaterThan(
    paragraph.x + paragraph.width / 2,
  )
  await expectAccessible(page)

  await rack.click()
  const dialog = page.getByRole('dialog', { name: 'Rack' })
  const large = (await dialog.locator('img').boundingBox())!
  expect(large.width).toBeGreaterThan(first.width)
  await expectAccessible(page)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)

  const dock = page.locator('[data-dock]')
  await expect(dock.getByRole('link', { name: 'Back to files' })).toBeVisible()
  await expect(
    dock.getByRole('link', { name: 'Edit MD file', exact: true }),
  ).toBeVisible()
})

test('editor toolbar sticks 10 px below the header dock and inserts an uploaded image', async ({
  page,
}) => {
  const writes = await serve(page, [
    {
      id: 'long-id',
      name: 'Long',
      content: Array.from({ length: 80 }, (_, index) => `Line ${index}`).join(
        '\n\n',
      ),
    },
  ])
  await page.route('**/api/inline-images', (route) =>
    route.fulfill({
      status: 201,
      json: { name: imageA.split('/').pop() },
    }),
  )
  await page.route('**/api/inline-images/*', (route) =>
    route.fulfill({ contentType: 'image/png', body: pixel }),
  )
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/md-runner/long-id/edit')
  const editor = page.getByRole('textbox', { name: 'Content' })
  await editor.getByText('Line 60', { exact: true }).scrollIntoViewIfNeeded()
  const toolbar = page.getByRole('toolbar', { name: 'Text formatting' })
  await expect(toolbar).toBeInViewport()
  const dockBottom = await page
    .locator('header > div')
    .first()
    .evaluate((node) => node.getBoundingClientRect().bottom)
  const toolbarTop = (await toolbar.boundingBox())!.y
  expect(Math.abs(toolbarTop - dockBottom - 10)).toBeLessThanOrEqual(1)
  // The stuck toolbar is a pill in the middle of the editor, like the top menu.
  const panel = toolbar.locator('xpath=..')
  const panelBox = (await panel.boundingBox())!
  const frameBox = (await panel.locator('xpath=..').boundingBox())!
  const radius = await panel.evaluate((node) =>
    parseFloat(getComputedStyle(node).borderTopLeftRadius),
  )
  expect(radius).toBeGreaterThanOrEqual(panelBox.height / 2)
  expect(panelBox.width).toBeLessThan(frameBox.width - 40)
  expect(
    Math.abs(
      panelBox.x + panelBox.width / 2 - (frameBox.x + frameBox.width / 2),
    ),
  ).toBeLessThanOrEqual(1)
  await expect(page.getByRole('button', { name: 'Quote' })).toHaveText('Quote')

  await editor.getByText('Line 60', { exact: true }).click()
  await page.keyboard.press('End')
  await page.getByLabel('Image', { exact: true }).setInputFiles({
    name: 'rack photo.png',
    mimeType: 'image/png',
    buffer: pixel,
  })
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(editor.locator('img[alt="rack photo"]')).toBeVisible()
  await page.getByRole('button', { name: 'Save file' }).click()
  await expect(page).toHaveURL(/\/md-runner\/long-id$/)
  expect((writes[0].body as { content: string }).content).toContain(
    `Line 60![rack photo](${imageA})`,
  )
  await expect(page.getByRole('img', { name: 'rack photo' })).toBeVisible()
})

test('a contents link in a file jumps to its heading below the top menu', async ({
  page,
}) => {
  await serve(page, [
    {
      id: 'guide-id',
      name: 'Guide',
      content: [
        '1. [Talents: how the system works](#1-talents-how-the-system-works)',
        ...Array.from({ length: 60 }, (_, index) => `Line ${index}`),
        '## 1. Talents: how the system works',
        ...Array.from({ length: 60 }, (_, index) => `After ${index}`),
      ].join('\n\n'),
    },
  ])
  await page.setViewportSize({ width: 1280, height: 720 })
  await page.goto('/md-runner/guide-id')
  const heading = page.getByRole('heading', {
    name: '1. Talents: how the system works',
  })
  await expect(heading).not.toBeInViewport()
  await page
    .getByRole('link', { name: 'Talents: how the system works' })
    .click()
  await expect(heading).toBeInViewport()
  await expect(page).toHaveURL(
    /\/md-runner\/guide-id#1-talents-how-the-system-works$/,
  )
  const dockBottom = await page
    .locator('header > div')
    .first()
    .evaluate((node) => node.getBoundingClientRect().bottom)
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(dockBottom)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('MD file')
})
