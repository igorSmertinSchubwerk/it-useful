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

test('focus returns to the file field when the crop step closes', async ({
  page,
}) => {
  await serve(page)
  await page.goto('/art/new')
  const file = await picture(page)
  const dialog = page.getByRole('dialog', { name: 'Choose the part to show' })
  const choose = page.getByLabel('Choose picture')

  for (const leave of [
    () => page.keyboard.press('Escape'),
    () => dialog.getByRole('button', { name: 'Cancel' }).click(),
    () => dialog.getByRole('button', { name: 'Use image' }).click(),
  ]) {
    await choose.focus()
    await choose.setInputFiles(file)
    await expect(dialog.getByRole('img', { name: 'canvas.png' })).toBeVisible()
    await leave()
    await expect(dialog).toHaveCount(0)
    await expect(choose).toBeFocused()
  }
})

for (const [path, field] of [
  ['/art/new', 'Choose picture'],
  ['/beerjoy/new', 'Add image'],
  ['/plants/new', 'Add photo'],
])
  test(`${path}: focus is back on the file field after the upload that follows the crop step`, async ({
    page,
  }) => {
    const uploads = await serve(page)
    await page.goto(path)
    const choose = page.getByLabel(field)
    await choose.focus()
    await choose.setInputFiles(await picture(page))
    await page.getByRole('button', { name: 'Use image' }).click()
    await expect.poll(() => uploads).toHaveLength(1)
    await expect(choose).toBeEnabled()
    await expect(choose).toBeFocused()
  })

test('an upload leaves the focus alone when someone moved on meanwhile', async ({
  page,
}) => {
  await serve(page)
  let release = () => {}
  const held = new Promise<void>((resolve) => (release = resolve))
  await page.route('**/api/inline-images', async (route) => {
    await held
    await route.fulfill({ status: 201, json: { name: stored } })
  })
  await page.goto('/art/new')
  const choose = page.getByLabel('Choose picture')
  await choose.setInputFiles(await picture(page))
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(choose).toBeDisabled()
  const tab = page.getByRole('tab').first()
  await tab.focus()
  release()
  await expect(choose).toBeEnabled()
  await expect(tab).toBeFocused()
})

test('a double click on Use image keeps every image of the round', async ({
  page,
}) => {
  await page.goto('/it-definitions/new')
  const file = await picture(page)
  await page
    .locator('input[type="file"][multiple]')
    .setInputFiles([file, { ...file, name: 'second.png' }])
  const dialog = page.getByRole('dialog', { name: 'Choose the part to show' })
  const box = (await dialog
    .getByRole('img', { name: 'canvas.png' })
    .boundingBox())!
  await page.mouse.move(box.x + 20, box.y + 20)
  await page.mouse.down()
  await page.mouse.move(box.x + 120, box.y + 80, { steps: 5 })
  await page.mouse.up()
  const use = dialog.getByRole('button', { name: 'Use image' })
  await use.evaluate((button: HTMLButtonElement) => {
    button.click()
    button.click()
  })
  await expect(dialog.getByRole('img', { name: 'second.png' })).toBeVisible()
  // Time for the late answer of the second click to do its damage.
  await page.waitForTimeout(300)
  await use.click()
  await expect(dialog).toHaveCount(0)
  await expect(
    page.getByRole('region', { name: 'Images' }).getByRole('listitem'),
  ).toHaveCount(2)
})

test('an image placed in the text editor leaves the focus in the text', async ({
  page,
}) => {
  await serve(page)
  await page.goto('/history/new')
  const insert = page.locator('input[type="file"]').first()
  await insert.focus()
  await insert.setInputFiles(await picture(page))
  await page.getByRole('button', { name: 'Use image' }).click()
  const text = page.locator('[contenteditable="true"]').first()
  await expect(text.getByRole('img')).toHaveCount(1)
  await expect(insert).toBeEnabled()
  await expect(text).toBeFocused()
})

test('a failed upload in the text editor returns the focus to its image button', async ({
  page,
}) => {
  await page.route('**/api/inline-images', (route) =>
    route.fulfill({ status: 500, json: { code: 'internal_error' } }),
  )
  await page.goto('/history/new')
  const insert = page.locator('input[type="file"]').first()
  await insert.focus()
  await insert.setInputFiles(await picture(page))
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(page.getByRole('alert').first()).toBeVisible()
  await expect(insert).toBeFocused()
})
