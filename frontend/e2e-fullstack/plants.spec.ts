import { expect, test } from '@playwright/test'

test('the imported plants show with photos, a plant shows its passport and calendar, and an entry is marked done through the real API', async ({
  page,
  request,
}) => {
  const imported = (await (await request.get('/api/plants')).json()) as {
    number: number
  }[]
  expect(imported.map((plant) => plant.number)).toEqual(
    Array.from({ length: 22 }, (_, index) => index + 1),
  )
  await page.goto('/plants')
  const cards = page.getByRole('list', { name: 'Plants' }).getByRole('listitem')
  await expect(cards).toHaveCount(22)
  const monstera = cards.filter({ hasText: 'No. 4' })
  const cover = monstera.getByRole('img')
  await cover.scrollIntoViewIfNeeded()
  await expect(cover).not.toHaveJSProperty('naturalWidth', 0)

  await monstera.click()
  await expect(
    page.getByRole('heading', { level: 2, name: /Monstera/ }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Passport' }).click()
  await expect(
    page.getByRole('heading', { name: 'State at the last inspection' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'Calendar of this plant' }).click()
  const calendar = page.getByRole('region', { name: 'Calendar of this plant' })
  const planned = calendar
    .getByRole('row')
    .filter({ has: page.getByRole('button', { name: 'Mark done' }) })
    .first()
  const day = await planned.getByRole('cell').first().textContent()
  await planned.getByRole('button', { name: 'Mark done' }).click()
  const row = calendar.getByRole('row').filter({ hasText: day! }).first()
  await expect(row.getByRole('button', { name: 'Mark not done' })).toBeVisible()
  await row.getByRole('button', { name: 'Mark not done' }).click()
  await expect(row.getByRole('button', { name: 'Mark done' })).toBeVisible()

  await page.getByRole('link', { name: 'Care calendar' }).click()
  await expect(
    page.getByRole('table', { name: 'Care calendar' }).getByRole('row'),
  ).toHaveCount(147)
})
