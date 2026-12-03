import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

type Text = {
  languageCode: string
  title: string
  info: string | null
  description: string | null
}
type Stored = { id: string; translations: Text[] }
const stamp = {
  createdAt: '2026-11-01T10:00:00Z',
  updatedAt: '2026-11-02T10:00:00Z',
}
const eniac: Stored = {
  id: 'eniac-id',
  translations: [
    {
      languageCode: 'EN',
      title: 'ENIAC',
      info: 'Built in **1945**.',
      description:
        '## Design\n\n| Part | Count |\n| --- | --- |\n| Tubes | 18000 |',
    },
    {
      languageCode: 'DE',
      title: 'ENIAC-Rechner',
      info: 'Gebaut 1945.',
      description: null,
    },
    { languageCode: 'RU', title: 'ЭНИАК', info: null, description: null },
  ],
}

/** Serves the history API from memory and records every write. */
async function serve(page: Page, initial: Stored[]) {
  const articles = [...initial]
  const writes: { method: string; body: unknown }[] = []
  await page.route('**/api/history-articles', async (route) => {
    const request = route.request()
    if (request.method() === 'GET')
      return route.fulfill({
        json: articles.map(({ id, translations }) => ({
          id,
          titles: Object.fromEntries(
            translations.map((entry) => [entry.languageCode, entry.title]),
          ),
          updatedAt: stamp.updatedAt,
        })),
      })
    const body = request.postDataJSON() as { translations: Text[] }
    writes.push({ method: 'POST', body })
    const created = { id: `id-${articles.length + 1}`, ...body }
    articles.push(created)
    return route.fulfill({ status: 201, json: { ...created, ...stamp } })
  })
  await page.route('**/api/history-articles/*', async (route) => {
    const request = route.request()
    const id = request.url().split('/').pop()!
    const index = articles.findIndex((article) => article.id === id)
    if (index < 0)
      return route.fulfill({
        status: 404,
        json: { code: 'history_article_not_found' },
      })
    if (request.method() === 'DELETE') {
      writes.push({ method: 'DELETE', body: id })
      articles.splice(index, 1)
      return route.fulfill({ status: 204 })
    }
    if (request.method() === 'PUT') {
      const body = request.postDataJSON() as { translations: Text[] }
      writes.push({ method: 'PUT', body })
      articles[index] = { id, ...body }
    }
    return route.fulfill({ json: { ...articles[index], ...stamp } })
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
  test(`${theme}: list, article and editor are accessible on a phone and keep the section colours`, async ({
    page,
  }) => {
    await serve(page, [eniac])
    await page.emulateMedia({ colorScheme: theme })
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/history')
    // On a phone the section links sit in the burger menu.
    await page.getByRole('button', { name: 'Menu' }).click()
    await expect(
      page.getByRole('link', { name: 'History', exact: true }),
    ).toHaveAttribute('aria-current', 'page')
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-section]')).toHaveAttribute(
      'data-section',
      'history',
    )
    await expect(
      page.getByRole('link', { name: 'ENIAC', exact: true }),
    ).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'ENIAC', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Design' })).toBeVisible()
    await expect(page.getByRole('columnheader', { name: 'Part' })).toBeVisible()
    await expectAccessible(page)

    await page.getByRole('link', { name: 'Edit article', exact: true }).click()
    await expect(page.getByRole('textbox', { name: 'Title' })).toHaveValue(
      'ENIAC',
    )
    await expectAccessible(page)
  })
}

test('an article is created in three languages, read, edited and deleted', async ({
  page,
}) => {
  const writes = await serve(page, [])
  await page.goto('/history')
  await expect(page.getByText('No articles yet.')).toBeVisible()
  await page.getByRole('link', { name: 'New article' }).click()
  for (const [label, title] of [
    ['English', 'Zuse Z3'],
    ['Deutsch', 'Zuse Z3 Rechner'],
    ['Русский', 'Цузе Z3'],
  ]) {
    await page.getByRole('tab', { name: label }).click()
    await page.getByRole('textbox', { name: 'Title' }).fill(title)
  }
  await page.getByRole('tab', { name: 'English' }).click()
  await page.getByRole('textbox', { name: 'Info' }).click()
  await page.keyboard.type('Berlin, 1941')
  await page.getByRole('textbox', { name: 'Description' }).click()
  await page.keyboard.type('The first programmable computer.')
  await page.getByRole('button', { name: 'Save article' }).click()

  await expect(page).toHaveURL(/\/history\/id-1\?language=EN$/)
  await expect(
    page.getByRole('heading', { level: 2, name: 'Zuse Z3' }),
  ).toBeVisible()
  await expect(page.getByText('Berlin, 1941')).toBeVisible()
  await expect(page.getByText('The first programmable computer.')).toBeVisible()
  expect(writes).toEqual([
    {
      method: 'POST',
      body: {
        translations: [
          {
            languageCode: 'EN',
            title: 'Zuse Z3',
            info: 'Berlin, 1941',
            description: 'The first programmable computer.',
          },
          {
            languageCode: 'DE',
            title: 'Zuse Z3 Rechner',
            info: '',
            description: '',
          },
          { languageCode: 'RU', title: 'Цузе Z3', info: '', description: '' },
        ],
      },
    },
  ])

  await page.getByRole('radio', { name: 'RU', exact: true }).click()
  await expect(
    page.getByRole('heading', { level: 2, name: 'Цузе Z3' }),
  ).toBeVisible()
  await page
    .locator('[data-dock]')
    .getByRole('link', { name: 'Edit article', exact: true })
    .click()
  await expect(page.getByRole('tab', { name: 'Русский' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.getByRole('textbox', { name: 'Title' }).fill('Цузе Z3 (1941)')
  await page.getByRole('button', { name: 'Save article' }).click()
  await expect(
    page.getByRole('heading', { level: 2, name: 'Цузе Z3 (1941)' }),
  ).toBeVisible()
  expect(writes[1].method).toBe('PUT')

  await page.getByRole('link', { name: 'Back to articles' }).click()
  await expect(page).toHaveURL(/\/history\?language=RU$/)
  await page.getByRole('button', { name: 'Delete: Цузе Z3 (1941)' }).click()
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Delete', exact: true })
    .click()
  await expect(page.getByText('No articles yet.')).toBeVisible()
  expect(writes[2]).toEqual({ method: 'DELETE', body: 'id-1' })
})

test('leaving an article with unsaved text asks first', async ({ page }) => {
  await serve(page, [eniac])
  await page.goto('/history/eniac-id/edit')
  await page.getByRole('textbox', { name: 'Title' }).fill('ENIAC 2')
  await page.getByRole('link', { name: 'Cancel' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page).toHaveURL(/\/history\/eniac-id\/edit$/)
})
