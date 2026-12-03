import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

type Text = {
  languageCode: string
  name: string
  artist: string
  info: string | null
}
type Stored = {
  id: string
  year: string
  imageName: string
  translations: Text[]
}
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}
const image = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'
const painting = Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><rect width="1600" height="1000" fill="#701a75"/></svg>',
)
const text = (name: string, artist: string, info: string | null = null) =>
  ['EN', 'DE', 'RU'].map((languageCode) => ({
    languageCode,
    name: languageCode === 'EN' ? name : `${name} ${languageCode}`,
    artist,
    info,
  }))
const mona: Stored = {
  id: 'mona-id',
  year: 'c. 1503',
  imageName: image,
  translations: text('Mona Lisa', 'Leonardo da Vinci', 'Oil on **poplar**.'),
}
const night: Stored = {
  id: 'night-id',
  year: '1889',
  imageName: image,
  translations: text('The Starry Night', 'Vincent van Gogh'),
}

/** Serves the art API and the image store from memory and records every write. */
async function serve(page: Page, initial: Stored[]) {
  const pictures = [...initial]
  const writes: { method: string; body: unknown }[] = []
  const byLanguage = (texts: Text[], key: 'name' | 'artist') =>
    Object.fromEntries(texts.map((entry) => [entry.languageCode, entry[key]]))
  await page.route('**/api/inline-images', (route) =>
    route.fulfill({ status: 201, json: { name: image } }),
  )
  await page.route('**/api/inline-images/*', (route) =>
    route.fulfill({ contentType: 'image/svg+xml', body: painting }),
  )
  await page.route('**/api/art-pictures', async (route) => {
    const request = route.request()
    if (request.method() === 'GET')
      return route.fulfill({
        json: pictures.map(({ id, year, imageName, translations }) => ({
          id,
          year,
          imageName,
          names: byLanguage(translations, 'name'),
          artists: byLanguage(translations, 'artist'),
          museums: {},
          updatedAt: stamp.updatedAt,
        })),
      })
    const body = request.postDataJSON() as Omit<Stored, 'id'>
    writes.push({ method: 'POST', body })
    const created = { id: `id-${pictures.length + 1}`, ...body }
    pictures.push(created)
    return route.fulfill({ status: 201, json: { ...created, ...stamp } })
  })
  await page.route('**/api/art-pictures/*', async (route) => {
    const request = route.request()
    const id = request.url().split('/').pop()!
    const index = pictures.findIndex((picture) => picture.id === id)
    if (index < 0)
      return route.fulfill({
        status: 404,
        json: { code: 'art_picture_not_found' },
      })
    if (request.method() === 'DELETE') {
      writes.push({ method: 'DELETE', body: id })
      pictures.splice(index, 1)
      return route.fulfill({ status: 204 })
    }
    if (request.method() === 'PUT') {
      const body = request.postDataJSON() as Omit<Stored, 'id'>
      writes.push({ method: 'PUT', body })
      pictures[index] = { id, ...body }
    }
    return route.fulfill({ json: { ...pictures[index], ...stamp } })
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
  test(`${theme}: list, picture and editor are accessible on a phone and keep the section colours`, async ({
    page,
  }) => {
    await serve(page, [mona, night])
    await page.emulateMedia({ colorScheme: theme })
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/art')
    // On a phone the section links sit in the burger menu.
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(
      page.getByRole('link', { name: 'Art', exact: true }),
    ).toHaveAttribute('aria-current', 'page')
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-section]')).toHaveAttribute(
      'data-section',
      'art',
    )
    await expect(
      page.getByRole('link', { name: 'Mona Lisa', exact: true }),
    ).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Mona Lisa', exact: true }).click()
    await expect(page.getByRole('img', { name: 'Mona Lisa' })).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Edit picture', exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Year' })).toHaveValue(
      'c. 1503',
    )
    await expectAccessible(page)
  })
}

test('the gallery shows every picture at 4:3 with its name and artist on a label', async ({
  page,
}) => {
  await serve(page, [mona, night])
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/art')
  const cards = page
    .getByRole('list', { name: 'Pictures' })
    .getByRole('listitem')
  await expect(cards).toHaveCount(2)
  for (const index of [0, 1]) {
    const box = (await cards.nth(index).boundingBox())!
    expect(Math.round((box.width / box.height) * 100)).toBe(133)
  }
  await expect(cards.first()).toContainText('Leonardo da Vinci')
  await cards
    .first()
    .getByRole('link', { name: 'Mona Lisa', exact: true })
    .focus()
  await expect(cards.first()).toHaveCSS('outline-style', 'solid')
  await expect(
    cards.first().getByRole('img', { name: 'Mona Lisa' }),
  ).toBeVisible()
  await cards.first().click()
  await expect(page).toHaveURL(/\/art\/mona-id$/)
})

test('the search bar stays in view while the gallery scrolls, and squares off above the table', async ({
  page,
}) => {
  await serve(
    page,
    [0, 1, 2, 3, 4, 5].map((index) => ({ ...mona, id: `mona-${index}` })),
  )
  await page.setViewportSize({ width: 1280, height: 500 })
  await page.goto('/art')
  const search = page.getByRole('searchbox', { name: 'Search name or artist' })
  await expect(search).toBeVisible()
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(300)
  const bar = (await search.boundingBox())!
  expect(bar.y).toBeGreaterThan(90)
  expect(bar.y).toBeLessThan(130)
  await page.getByRole('radio', { name: 'Table' }).click()
  await expect(search.locator('..')).toHaveCSS(
    'border-bottom-left-radius',
    '0px',
  )
})

test('the table sorts by name, artist and year, and the picture opens on the whole screen', async ({
  page,
}) => {
  await serve(page, [mona, night])
  await page.goto('/art?view=table')
  const firstRow = page.getByRole('row').nth(1)
  await expect(firstRow).toContainText('Mona Lisa')
  await expect(firstRow).toContainText('Leonardo da Vinci')
  await expect(firstRow).toContainText('c. 1503')
  await page.getByRole('button', { name: 'Year', exact: true }).click()
  await expect(firstRow).toContainText('c. 1503')
  await page.getByRole('button', { name: 'Year', exact: true }).click()
  await expect(firstRow).toContainText('1889')
  await expect(
    page.getByRole('columnheader', { name: 'Year', exact: true }),
  ).toHaveAttribute('aria-sort', 'descending')
  await page.getByRole('button', { name: 'Artist', exact: true }).click()
  await expect(firstRow).toContainText('Leonardo da Vinci')

  await firstRow.getByRole('cell').nth(1).click()
  await expect(page).toHaveURL(/\/art\/mona-id\?view=table$/)
  await expect(page.getByText('poplar')).toBeVisible()
  const picture = page.getByRole('img', { name: 'Mona Lisa' })
  await expect(picture).toHaveJSProperty('naturalWidth', 1600)
  await picture.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
})

test('a picture is created with its image, edited and deleted', async ({
  page,
}) => {
  const writes = await serve(page, [])
  await page.goto('/art')
  await expect(page.getByText('No pictures yet.')).toBeVisible()
  await page.getByRole('link', { name: 'New picture' }).click()
  for (const [label, name] of [
    ['English', 'The Scream'],
    ['Deutsch', 'Der Schrei'],
    ['Русский', 'Крик'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Name' }).fill(name)
    await page
      .getByRole('textbox', { name: 'Artist', exact: true })
      .fill('Edvard Munch')
  }
  await page.getByRole('textbox', { name: 'Year' }).fill('1893')
  await page.getByRole('button', { name: 'Save picture' }).click()
  await expect(page.getByText('Choose a picture.')).toBeVisible()
  expect(writes).toEqual([])

  await page.getByLabel('Choose picture').setInputFiles({
    name: 'scream.png',
    mimeType: 'image/png',
    buffer: painting,
  })
  await expect(page.getByRole('img', { name: 'scream' })).toBeVisible()
  await page.getByRole('textbox', { name: 'Additional info' }).click()
  await page.keyboard.type('Темпера и пастель.')
  await page.getByRole('button', { name: 'Save picture' }).click()
  await expect(page).toHaveURL(/\/art\/id-1\?language=RU$/)
  await expect(
    page.getByRole('heading', { level: 2, name: 'Крик' }),
  ).toBeVisible()
  expect(writes).toEqual([
    {
      method: 'POST',
      body: {
        year: '1893',
        imageName: image,
        translations: [
          {
            languageCode: 'EN',
            name: 'The Scream',
            artist: 'Edvard Munch',
            info: '',
            museum: '',
            artistCountry: '',
          },
          {
            languageCode: 'DE',
            name: 'Der Schrei',
            artist: 'Edvard Munch',
            info: '',
            museum: '',
            artistCountry: '',
          },
          {
            languageCode: 'RU',
            name: 'Крик',
            artist: 'Edvard Munch',
            info: 'Темпера и пастель.',
            museum: '',
            artistCountry: '',
          },
        ],
      },
    },
  ])

  await page
    .locator('[data-dock]')
    .getByRole('link', { name: 'Edit picture', exact: true })
    .click()
  await page.getByRole('textbox', { name: 'Year' }).fill('1893–1910')
  await page.getByRole('button', { name: 'Save picture' }).click()
  await expect(page.getByText('1893–1910')).toBeVisible()
  expect(writes[1].method).toBe('PUT')

  await page.getByRole('link', { name: 'Back to pictures' }).click()
  await page.getByRole('button', { name: 'Delete: Крик' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(page.getByText('No pictures yet.')).toBeVisible()
  expect(writes[2]).toEqual({ method: 'DELETE', body: 'id-1' })
})
