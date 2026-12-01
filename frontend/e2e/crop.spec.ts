import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const stored = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'

/** Serves empty lists and records the size in pixels of every uploaded PNG. */
async function serve(page: Page) {
  const uploads: { width: number; height: number; bytes: number }[] = []
  for (const list of ['art-pictures', 'beers'])
    await page.route(`**/api/${list}`, (route) => route.fulfill({ json: [] }))
  await page.route('**/api/inline-images', (route) => {
    const body = route.request().postDataBuffer()!
    const start = body.indexOf(Buffer.from([0x89, 0x50, 0x4e, 0x47]))
    const end = body.lastIndexOf(Buffer.from('IEND')) + 8
    uploads.push({
      width: body.readUInt32BE(start + 16),
      height: body.readUInt32BE(start + 20),
      bytes: end - start,
    })
    return route.fulfill({ status: 201, json: { name: stored } })
  })
  await page.route('**/api/inline-images/*', (route) =>
    route.fulfill({ status: 404, json: { code: 'image_not_found' } }),
  )
  return uploads
}

/** A real PNG, 400 wide and 200 high, drawn by the browser. */
async function picture(page: Page) {
  const data = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 400
    canvas.height = 200
    const context = canvas.getContext('2d')!
    context.fillStyle = '#86198f'
    context.fillRect(0, 0, 400, 200)
    context.fillStyle = '#fde047'
    context.fillRect(100, 50, 200, 100)
    return canvas.toDataURL('image/png').split(',')[1]
  })
  return {
    name: 'canvas.png',
    mimeType: 'image/png',
    buffer: Buffer.from(data, 'base64'),
  }
}

test('an image goes up whole when no part is marked, and as the marked part otherwise', async ({
  page,
}) => {
  const uploads = await serve(page)
  await page.goto('/art/new')
  const file = await picture(page)
  const dialog = page.getByRole('dialog', { name: 'Choose the part to show' })

  await page.getByLabel('Choose picture').setInputFiles(file)
  await expect(dialog.getByRole('img', { name: 'canvas.png' })).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await expect(
    dialog.getByRole('button', { name: 'Whole image' }),
  ).toBeDisabled()
  await dialog.getByRole('button', { name: 'Use image' }).click()
  await expect(dialog).toHaveCount(0)
  await expect.poll(() => uploads).toHaveLength(1)
  expect(uploads[0]).toEqual({
    width: 400,
    height: 200,
    bytes: file.buffer.length,
  })

  await page.getByLabel('Choose picture').setInputFiles(file)
  const box = (await dialog
    .getByRole('img', { name: 'canvas.png' })
    .boundingBox())!
  await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.25)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.75, {
    steps: 5,
  })
  await page.mouse.up()
  await dialog.getByRole('button', { name: 'Use image' }).click()
  await expect.poll(() => uploads).toHaveLength(2)
  expect(Math.abs(uploads[1].width - 200)).toBeLessThan(8)
  expect(Math.abs(uploads[1].height - 100)).toBeLessThan(8)

  await page.getByLabel('Choose picture').setInputFiles(file)
  await dialog.getByRole('button', { name: 'Cancel' }).click()
  await expect(dialog).toHaveCount(0)
  expect(uploads).toHaveLength(2)
})

test('a beer image is first proposed in the card shape, and Whole image takes the proposal back', async ({
  page,
}) => {
  const uploads = await serve(page)
  await page.goto('/beerjoy/new')
  const file = await picture(page)
  const dialog = page.getByRole('dialog', { name: 'Choose the part to show' })

  await page.getByLabel('Add image').setInputFiles(file)
  await expect(
    dialog.getByRole('button', { name: 'Whole image' }),
  ).toBeEnabled()
  await dialog.getByRole('button', { name: 'Use image' }).click()
  await expect.poll(() => uploads).toHaveLength(1)
  expect(uploads[0]).toMatchObject({ width: 150, height: 200 })

  await page.getByLabel('Add image').setInputFiles(file)
  await dialog.getByRole('button', { name: 'Whole image' }).click()
  await dialog.getByRole('button', { name: 'Use image' }).click()
  await expect.poll(() => uploads).toHaveLength(2)
  expect(uploads[1]).toMatchObject({ width: 400, height: 200 })
})
