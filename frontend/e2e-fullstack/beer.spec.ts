import { expect, test } from '@playwright/test'

const pixel = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
)

test('the imported beers show with their photos, and a beer is created, edited and deleted through the real API', async ({
  page,
  request,
}) => {
  const imported = (await (await request.get('/api/beers')).json()) as {
    brand: string
  }[]
  expect(imported).toHaveLength(48)
  await page.goto('/beerjoy')
  const cards = page.getByRole('list', { name: 'Beers' }).getByRole('listitem')
  await expect(cards).toHaveCount(48)
  const cover = cards
    .filter({ hasText: 'Westmalle Dubbel' })
    .getByRole('img', { name: 'Westmalle Dubbel' })
  await cover.scrollIntoViewIfNeeded()
  await expect(cover).not.toHaveJSProperty('naturalWidth', 0)

  await page.getByRole('link', { name: 'New beer' }).click()
  await page.getByLabel('Add image').setInputFiles({
    name: 'can.png',
    mimeType: 'image/png',
    buffer: pixel,
  })
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(page.getByRole('img', { name: 'can' })).toHaveJSProperty(
    'naturalWidth',
    1,
  )
  await page.getByRole('textbox', { name: 'Brand' }).fill('Zz Testbrau')
  await page.getByRole('spinbutton', { name: 'Strength' }).fill('5.2')
  await page.getByRole('spinbutton', { name: 'Rating' }).fill('7.5')
  for (const [label, code] of [
    ['English', 'EN'],
    ['Deutsch', 'DE'],
    ['Русский', 'RU'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Name' }).fill(`${code} Helles`)
    await page.getByRole('textbox', { name: 'Sort' }).fill(`${code} Lager`)
    await page.getByRole('textbox', { name: 'Kind' }).fill(`${code} light`)
    await page
      .getByRole('textbox', { name: 'Country of origin' })
      .fill(`${code} Germany`)
    await page
      .getByRole('textbox', { name: 'Brewed in' })
      .fill(`${code} Germany`)
  }
  await page.getByRole('button', { name: 'Save beer' }).click()
  await expect(page).toHaveURL(/\/beerjoy\/[0-9a-f-]+\?language=RU$/)
  const id = new URL(page.url()).pathname.split('/').at(-1)!

  await page.reload()
  await expect(
    page.getByRole('heading', { level: 2, name: 'Zz Testbrau RU Helles' }),
  ).toBeVisible()
  await expect(page.getByText('7.5 / 10')).toBeVisible()

  await page.getByRole('link', { name: 'Edit beer', exact: true }).click()
  await page.getByRole('spinbutton', { name: 'Rating' }).fill('8')
  await page.getByRole('checkbox', { name: 'Sugar-free' }).check()
  await page.getByRole('button', { name: 'Save beer' }).click()
  await expect(page.getByText('8 / 10')).toBeVisible()
  const stored = (await (await request.get(`/api/beers/${id}`)).json()) as {
    imageNames: string[]
    translations: unknown[]
  }
  expect(stored).toMatchObject({
    brand: 'Zz Testbrau',
    strength: 5.2,
    sugarFree: true,
    rating: 8.0,
  })
  expect(stored.imageNames).toEqual([
    expect.stringMatching(/^[0-9a-f-]{36}\.png$/),
  ])
  expect(stored.translations[1]).toEqual({
    languageCode: 'DE',
    name: 'DE Helles',
    sort: 'DE Lager',
    kind: 'DE light',
    origin: 'DE Germany',
    brewed: 'DE Germany',
  })

  await page.getByRole('link', { name: 'Back to beers' }).click()
  await page
    .getByRole('button', { name: 'Delete: Zz Testbrau RU Helles' })
    .click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(cards).toHaveCount(48)
  expect(await (await request.get('/api/beers')).json()).toHaveLength(48)
})
