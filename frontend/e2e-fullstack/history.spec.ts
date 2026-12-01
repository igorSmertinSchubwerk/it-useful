import { expect, test } from '@playwright/test'

test('create, read, edit and delete a history article through the real API', async ({
  page,
  request,
}) => {
  // Only the imported articles guard against accidentally targeting development data.
  const imported = (await (
    await request.get('/api/history-articles')
  ).json()) as {
    titles: { EN: string }
  }[]
  expect(imported.map((entry) => entry.titles.EN).sort()).toEqual([
    'Ancient Egypt',
    'Ancient Greece',
    'Ancient Rome',
  ])
  await page.goto('/history/new')
  for (const [label, code] of [
    ['English', 'EN'],
    ['Deutsch', 'DE'],
    ['Русский', 'RU'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Title' }).fill(`${code} Zuse Z3`)
    await page.getByRole('textbox', { name: 'Info' }).click()
    await page.keyboard.type(`${code} Berlin, 1941`)
  }
  await page.getByRole('textbox', { name: 'Description' }).click()
  await page.keyboard.type('Первый программируемый компьютер.')
  await page.getByRole('button', { name: 'Save article' }).click()
  await expect(page).toHaveURL(/\/history\/[0-9a-f-]+\?language=RU$/)
  const id = new URL(page.url()).pathname.split('/').at(-1)!

  await page.reload()
  await expect(
    page.getByRole('heading', { level: 2, name: 'RU Zuse Z3' }),
  ).toBeVisible()
  await expect(
    page.getByText('Первый программируемый компьютер.'),
  ).toBeVisible()
  await page.getByRole('radio', { name: 'DE', exact: true }).click()
  await expect(page.getByText('DE Berlin, 1941')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Description' })).toHaveCount(
    0,
  )

  await page.getByRole('link', { name: 'Edit article', exact: true }).click()
  await page.getByRole('textbox', { name: 'Title' }).fill('DE Zuse Z3 neu')
  await page.getByRole('button', { name: 'Save article' }).click()
  await expect(
    page.getByRole('heading', { level: 2, name: 'DE Zuse Z3 neu' }),
  ).toBeVisible()
  const stored = (await (
    await request.get(`/api/history-articles/${id}`)
  ).json()) as {
    translations: {
      languageCode: string
      title: string
      info: string | null
      description: string | null
    }[]
  }
  expect(stored.translations).toEqual([
    {
      languageCode: 'EN',
      title: 'EN Zuse Z3',
      info: 'EN Berlin, 1941',
      description: null,
    },
    {
      languageCode: 'DE',
      title: 'DE Zuse Z3 neu',
      info: 'DE Berlin, 1941',
      description: null,
    },
    {
      languageCode: 'RU',
      title: 'RU Zuse Z3',
      info: 'RU Berlin, 1941',
      description: 'Первый программируемый компьютер.',
    },
  ])

  await page.getByRole('link', { name: 'Back to articles' }).click()
  await page.getByRole('button', { name: 'Delete: DE Zuse Z3 neu' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(
    page.getByRole('button', { name: 'Delete: DE Zuse Z3 neu' }),
  ).toHaveCount(0)
  expect(
    await (await request.get('/api/history-articles')).json(),
  ).toHaveLength(3)
})
