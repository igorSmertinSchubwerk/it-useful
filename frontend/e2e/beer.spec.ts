import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

type Text = {
  languageCode: string
  name: string | null
  sort: string
  kind: string
  origin: string
  brewed: string
}
type Stored = {
  id: string
  brand: string
  strength: number
  sugarFree: boolean
  rating: number
  imageNames: string[]
  translations: Text[]
}
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}
const image = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'
const bottle = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><rect width="900" height="1200" fill="#78350f"/></svg>',
)
const text = (name: string | null, sort: string) =>
  ['EN', 'DE', 'RU'].map((languageCode) => ({
    languageCode,
    name: name && (languageCode === 'EN' ? name : `${name} ${languageCode}`),
    sort,
    kind: 'dark',
    origin: 'Belgium',
    brewed: 'Belgium',
  }))
const westmalle: Stored = {
  id: 'westmalle-id',
  brand: 'Westmalle',
  strength: 7,
  sugarFree: false,
  rating: 9,
  imageNames: [image, image],
  translations: text('Dubbel', 'Trappist dubbel'),
}
const sol: Stored = {
  id: 'sol-id',
  brand: 'Sol',
  strength: 4.2,
  sugarFree: true,
  rating: 6.5,
  imageNames: [],
  translations: text(null, 'Lager'),
}

/** Serves the beer API and the image store from memory and records every write. */
async function serve(page: Page, initial: Stored[]) {
  const beers = [...initial]
  const writes: { method: string; body: unknown }[] = []
  await page.route('**/api/inline-images', (route) =>
    route.fulfill({ status: 201, json: { name: image } }),
  )
  await page.route('**/api/inline-images/*', (route) =>
    route.fulfill({ contentType: 'image/svg+xml', body: bottle }),
  )
  await page.route('**/api/beers', async (route) => {
    const request = route.request()
    if (request.method() === 'GET')
      return route.fulfill({
        json: beers.map(
          ({ id, brand, strength, rating, imageNames, translations }) => ({
            id,
            brand,
            strength,
            rating,
            origins: Object.fromEntries(
              translations.map((entry) => [entry.languageCode, entry.origin]),
            ),
            kinds: Object.fromEntries(
              translations.map((entry) => [entry.languageCode, entry.kind]),
            ),
            ...(imageNames[0] ? { imageName: imageNames[0] } : {}),
            names: Object.fromEntries(
              translations
                .filter((entry) => entry.name)
                .map((entry) => [entry.languageCode, entry.name]),
            ),
            updatedAt: stamp.updatedAt,
          }),
        ),
      })
    const body = request.postDataJSON() as Omit<Stored, 'id'>
    writes.push({ method: 'POST', body })
    const created = { id: `id-${beers.length + 1}`, ...body }
    beers.push(created)
    return route.fulfill({ status: 201, json: { ...created, ...stamp } })
  })
  await page.route('**/api/beers/*', async (route) => {
    const request = route.request()
    const id = request.url().split('/').pop()!
    const index = beers.findIndex((beer) => beer.id === id)
    if (index < 0)
      return route.fulfill({ status: 404, json: { code: 'beer_not_found' } })
    if (request.method() === 'DELETE') {
      writes.push({ method: 'DELETE', body: id })
      beers.splice(index, 1)
      return route.fulfill({ status: 204 })
    }
    if (request.method() === 'PUT') {
      const body = request.postDataJSON() as Omit<Stored, 'id'>
      writes.push({ method: 'PUT', body })
      beers[index] = { id, ...body }
    }
    return route.fulfill({ json: { ...beers[index], ...stamp } })
  })
  return writes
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
  test(`${theme}: cards, beer and editor are accessible on a phone and keep the section colours`, async ({
    page,
  }) => {
    await serve(page, [westmalle, sol])
    await page.emulateMedia({ colorScheme: theme })
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/beerjoy')
    // On a phone the section links sit in the burger menu.
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(
      page.getByRole('link', { name: 'BeerJoy', exact: true }),
    ).toHaveAttribute('aria-current', 'page')
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-section]')).toHaveAttribute(
      'data-section',
      'beerjoy',
    )
    await expect(
      page.getByRole('link', { name: 'Westmalle Dubbel', exact: true }),
    ).toBeVisible()
    await expectAccessible(page)

    await page
      .getByRole('link', { name: 'Westmalle Dubbel', exact: true })
      .click()
    await expect(page.getByText('Trappist dubbel')).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Edit beer', exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Brand' })).toHaveValue(
      'Westmalle',
    )
    await expectAccessible(page)
  })
}

test('the overview shows upright cards with image, name and rating, and a card opens the beer', async ({
  page,
}) => {
  await serve(page, [westmalle, sol])
  await page.goto('/beerjoy')
  const cards = page.getByRole('list', { name: 'Beers' }).getByRole('listitem')
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(0)).toContainText('Sol')
  await expect(cards.nth(0)).toContainText('No image')
  await expect(cards.nth(0)).toContainText('6.5')
  const card = cards.nth(1)
  await expect(card).toContainText('Westmalle Dubbel')
  await expect(card).toContainText('9')
  const cover = card.getByRole('img')
  await expect(cover).toHaveJSProperty('naturalWidth', 900)
  await card
    .getByRole('link', { name: 'Westmalle Dubbel', exact: true })
    .focus()
  await expect(card).toHaveCSS('outline-style', 'solid')
  // The image is the whole card, three wide and four high, and carries the
  // name, the rating and the buttons.
  const frame = (await card.boundingBox())!
  expect(frame.height / frame.width).toBeCloseTo(4 / 3, 1)
  const box = (await cover.boundingBox())!
  for (const side of ['x', 'y', 'width', 'height'] as const)
    expect(Math.abs(box[side] - frame[side])).toBeLessThan(3)
  for (const part of [
    card.getByRole('heading'),
    card.getByText('★ 9'),
    card.getByRole('link', { name: /^Edit beer/ }),
    card.getByRole('button', { name: /^Delete/ }),
  ]) {
    const inner = (await part.boundingBox())!
    expect(inner.y).toBeGreaterThan(box.y)
    expect(inner.y + inner.height).toBeLessThan(box.y + box.height)
  }
  const empty = (await cards.nth(0).boundingBox())!
  expect(empty.height / empty.width).toBeCloseTo(4 / 3, 1)

  // The whole card is the link, not only its name.
  await card.click({ position: { x: 24, y: 24 } })
  await expect(page).toHaveURL(/\/beerjoy\/westmalle-id$/)
  const images = page.getByRole('region', { name: 'Images' }).getByRole('img')
  await expect(images).toHaveCount(2)
  await expect(page.getByText('9 / 10')).toBeVisible()
  // A value must not look like its label.
  const label = page.getByRole('term').filter({ hasText: 'Sort' })
  const value = page
    .getByRole('definition')
    .filter({ hasText: 'Trappist dubbel' })
  await expect(value).toHaveCSS('font-weight', '700')
  await expect(label).not.toHaveCSS('font-weight', '700')
  const colour = (node: typeof label) =>
    node.evaluate((element) => getComputedStyle(element).color)
  expect(await colour(label)).not.toBe(await colour(value))
  expect(
    await label.evaluate(
      (element) => getComputedStyle(element.parentElement!).backgroundColor,
    ),
  ).not.toBe('rgba(0, 0, 0, 0)')
  await images.first().click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})

test('a beer is created with two images, edited and deleted', async ({
  page,
}) => {
  const writes = await serve(page, [])
  await page.goto('/beerjoy')
  await expect(page.getByText('No beers yet.')).toBeVisible()
  await page.getByRole('link', { name: 'New beer' }).click()
  await page.getByRole('button', { name: 'Save beer' }).click()
  await expect(page.getByText('Enter a rating from 0 to 10.')).toBeVisible()
  expect(writes).toEqual([])

  for (const name of ['front.png', 'back.png'])
    await page.getByLabel('Add image').setInputFiles({
      name,
      mimeType: 'image/png',
      buffer: bottle,
    })
  await expect(page.getByRole('img', { name: 'back' })).toHaveCount(2)
  await page.getByRole('textbox', { name: 'Brand' }).fill('Leffe')
  await page.getByRole('spinbutton', { name: 'Strength' }).fill('6.5')
  await page.getByRole('spinbutton', { name: 'Rating' }).fill('8')
  for (const [label, sort] of [
    ['English', 'Abbey dubbel'],
    ['Deutsch', 'Abtei-Dubbel'],
    ['Русский', 'Аббатский дюббель'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Name' }).fill('Brune')
    await page.getByRole('textbox', { name: 'Sort' }).fill(sort)
    await page.getByRole('textbox', { name: 'Kind' }).fill('dark')
    await page
      .getByRole('textbox', { name: 'Country of origin' })
      .fill('Belgium')
    await page.getByRole('textbox', { name: 'Brewed in' }).fill('Belgium')
  }
  await page.getByRole('button', { name: 'Save beer' }).click()
  await expect(page).toHaveURL(/\/beerjoy\/id-1\?language=RU$/)
  await expect(page.getByText('Аббатский дюббель')).toBeVisible()
  expect(writes).toHaveLength(1)
  expect(writes[0]).toMatchObject({
    method: 'POST',
    body: {
      brand: 'Leffe',
      strength: 6.5,
      sugarFree: false,
      rating: 8,
      imageNames: [image, image],
    },
  })

  await page.getByRole('link', { name: 'Edit beer' }).click()
  await page.getByRole('checkbox', { name: 'Sugar-free' }).check()
  await page
    .getByRole('button', { name: /^Remove image/ })
    .first()
    .click()
  await page.getByRole('button', { name: 'Save beer' }).click()
  await expect(page.getByText('Yes', { exact: true })).toBeVisible()
  expect(writes[1]).toMatchObject({
    method: 'PUT',
    body: { sugarFree: true, imageNames: [image] },
  })

  await page.getByRole('link', { name: 'Back to beers' }).click()
  await page.getByRole('button', { name: /^Delete: Leffe/ }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(page.getByText('No beers yet.')).toBeVisible()
  expect(writes[2]).toEqual({ method: 'DELETE', body: 'id-1' })
})

test('the table keeps every column heading on one line', async ({ page }) => {
  await serve(page, [
    { ...westmalle, brand: 'Altenmünster Winterbier Dunkel mit langem Namen' },
    sol,
  ])
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/beerjoy?view=table')
  const table = page.getByRole('table', { name: 'Beers' })
  for (const name of [
    'Name',
    'Country of origin',
    'Kind',
    'Strength',
    'Rating',
  ]) {
    const heading = table.getByRole('button', { name, exact: true })
    expect((await heading.boundingBox())!.height).toBeLessThan(30)
  }
})
