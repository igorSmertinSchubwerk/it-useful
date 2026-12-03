import { expect, test } from '@playwright/test'

const pixel = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64',
)

test('create, read, edit and delete an art picture through the real API', async ({
  page,
  request,
}) => {
  // Only the imported pictures guard against accidentally targeting development data.
  const imported = (await (await request.get('/api/art-pictures')).json()) as {
    names: { EN: string }
  }[]
  expect(imported.map((entry) => entry.names.EN).sort()).toEqual([
    'Girl with a Pearl Earring',
    'Las Meninas',
    'Liberty Leading the People',
    'Mona Lisa',
    'The Birth of Venus',
    'The Great Wave off Kanagawa',
    'The Kiss',
    'The Night Watch',
    'The Scream',
    'The Starry Night',
  ])
  await page.goto('/art/new')
  for (const [label, code] of [
    ['English', 'EN'],
    ['Deutsch', 'DE'],
    ['Русский', 'RU'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Name' }).fill(`${code} Scream`)
    await page
      .getByRole('textbox', { name: 'Artist', exact: true })
      .fill(`${code} Munch`)
  }
  await page.getByRole('textbox', { name: 'Year' }).fill('c. 1893')
  await page.getByLabel('Choose picture').setInputFiles({
    name: 'scream.png',
    mimeType: 'image/png',
    buffer: pixel,
  })
  await page.getByRole('button', { name: 'Use image' }).click()
  await expect(page.getByRole('img', { name: 'scream' })).toHaveJSProperty(
    'naturalWidth',
    1,
  )
  await page.getByRole('textbox', { name: 'Additional info' }).click()
  await page.keyboard.type('Темпера.')
  await page.getByRole('button', { name: 'Save picture' }).click()
  await expect(page).toHaveURL(/\/art\/[0-9a-f-]+\?language=RU$/)
  const id = new URL(page.url()).pathname.split('/').at(-1)!

  await page.reload()
  await expect(
    page.getByRole('heading', { level: 2, name: 'RU Scream' }),
  ).toBeVisible()
  await expect(page.getByRole('img', { name: 'RU Scream' })).toHaveJSProperty(
    'naturalWidth',
    1,
  )
  await expect(page.getByText('Темпера.')).toBeVisible()

  await page.getByRole('link', { name: 'Edit picture', exact: true }).click()
  await page.getByRole('textbox', { name: 'Year' }).fill('1893')
  await page.getByRole('button', { name: 'Save picture' }).click()
  await expect(page.getByText('1893', { exact: true })).toBeVisible()
  const stored = (await (
    await request.get(`/api/art-pictures/${id}`)
  ).json()) as {
    year: string
    imageName: string
    translations: unknown[]
  }
  expect(stored.year).toBe('1893')
  expect(stored.imageName).toMatch(/^[0-9a-f-]{36}\.png$/)
  expect(stored.translations).toEqual([
    { languageCode: 'EN', name: 'EN Scream', artist: 'EN Munch', info: null },
    { languageCode: 'DE', name: 'DE Scream', artist: 'DE Munch', info: null },
    {
      languageCode: 'RU',
      name: 'RU Scream',
      artist: 'RU Munch',
      info: 'Темпера.',
    },
  ])

  await page.getByRole('link', { name: 'Back to pictures' }).click()
  await expect(
    page.getByRole('listitem').filter({ hasText: 'RU Scream' }),
  ).toContainText('RU Munch')
  await page.getByRole('button', { name: 'Delete: RU Scream' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(
    page.getByRole('button', { name: 'Delete: RU Scream' }),
  ).toHaveCount(0)
  expect(await (await request.get('/api/art-pictures')).json()).toHaveLength(10)
})
