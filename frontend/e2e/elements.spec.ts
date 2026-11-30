import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Route } from '@playwright/test'
import { chooseInterfaceLanguage } from './header'

const records = [
  {
    id: 'alpha-id',
    slug: 'alpha',
    titles: { EN: 'Alpha', DE: 'Zebra', RU: 'Альфа' },
    updatedAt: '2026-09-01T12:00:00Z',
  },
  {
    id: 'beta-id',
    slug: 'beta',
    titles: { EN: 'Beta', DE: 'Apfel', RU: 'Бета' },
    updatedAt: '2026-09-02T12:00:00Z',
  },
  {
    id: 'missing-id',
    slug: 'missing',
    titles: { EN: 'Missing German' },
    updatedAt: '2026-09-03T12:00:00Z',
  },
]

test('table, language independence, search, sorting, history, and links', async ({
  page,
}) => {
  await page.route('**/api/elements', (route) =>
    route.fulfill({ json: records }),
  )
  await page.route('**/api/elements/beta-id', (route) =>
    route.fulfill({ status: 404, json: { code: 'element_not_found' } }),
  )
  await page.goto('/it-definitions')
  const rows = page.locator('tbody tr')
  await expect(rows).toHaveCount(3)
  await expect(rows.first()).toContainText('Alpha')
  await page.getByLabel('Sort by', { exact: true }).selectOption('newest')
  await expect(rows.first()).toContainText('Missing German')
  await page.getByRole('radio', { name: 'DE', exact: true }).click()
  await page.getByLabel('Search title or slug', { exact: true }).fill(' APF ')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Apfel')
  await page.getByRole('button', { name: 'Clear search and sorting' }).click()
  await expect(rows).toHaveCount(3)
  await expect(rows.first()).toContainText('Apfel')
  await expect(rows.last()).toContainText('Translation missing (missing)')
  await chooseInterfaceLanguage(page, 'ru')
  await expect(
    page
      .getByRole('radiogroup', { name: 'Язык терминов' })
      .getByRole('radio', { name: 'DE', exact: true }),
  ).toBeChecked()
  await expect(rows.first()).toContainText('Apfel')
  await expect(page.getByRole('status')).toContainText('Показано: 3 / 3')
  await rows.first().getByRole('cell', { name: 'beta', exact: true }).click()
  await expect(page).toHaveURL(/\/it-definitions\/beta-id\?language=DE$/)
  await page.goBack()
  await expect(
    page.getByRole('radio', { name: 'DE', exact: true }),
  ).toBeChecked()
  await page.reload()
  await expect(rows.first()).toContainText('Apfel')
  await page
    .getByRole('link', { name: 'Редактировать термин: Apfel', exact: true })
    .click()
  await expect(page).toHaveURL(/\/it-definitions\/beta-id\/edit\?language=DE$/)
})

test('loading, failed request, retry, empty, and no search matches', async ({
  page,
}) => {
  let resolveRequest!: (route: Route) => void
  const requested = new Promise<Route>((resolve) => {
    resolveRequest = resolve
  })
  await page.route('**/api/elements', (route) => {
    resolveRequest(route)
  })
  await page.goto('/it-definitions')
  await expect(page.getByRole('status')).toContainText('Loading definitions')
  await (
    await requested
  ).fulfill({ status: 500, json: { code: 'internal_error' } })
  await expect(page.getByRole('alert')).toContainText(
    'The server encountered an error',
  )
  await page.unroute('**/api/elements')
  await page.route('**/api/elements', (route) => route.fulfill({ json: [] }))
  await page.getByRole('button', { name: 'Retry', exact: true }).click()
  await expect(
    page.getByText('No definitions yet.', { exact: true }),
  ).toBeVisible()
  await page.unroute('**/api/elements')
  await page.route('**/api/elements', (route) =>
    route.fulfill({ json: records }),
  )
  await page.getByRole('button', { name: 'Refresh', exact: true }).click()
  await expect(page.locator('tbody tr')).toHaveCount(3)
  await page
    .getByLabel('Search title or slug', { exact: true })
    .fill('not found')
  await expect(
    page.getByText('No matching definitions.', { exact: true }),
  ).toBeVisible()
})

test('cancel and Escape preserve data and return focus to the delete button', async ({
  page,
}) => {
  let deletes = 0
  await page.route('**/api/elements', (route) =>
    route.fulfill({ json: records }),
  )
  await page.route('**/api/elements/*', (route) => {
    deletes++
    return route.fulfill({ status: 204 })
  })
  await page.goto('/it-definitions')
  const trigger = page.getByRole('button', {
    name: 'Delete: Alpha',
    exact: true,
  })
  await trigger.focus()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Alpha')
  await expect(
    dialog.getByRole('button', { name: 'Cancel', exact: true }),
  ).toBeFocused()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click()
  await expect(trigger).toBeFocused()
  expect(deletes).toBe(0)
  await expect(page.locator('tbody tr')).toHaveCount(3)
})

test('confirmation sends one DELETE, locks dismissal, and refreshes cached data', async ({
  page,
}) => {
  let data = [...records]
  let deletes = 0
  let reads = 0
  let resolveRequest!: (route: Route) => void
  const requested = new Promise<Route>((resolve) => {
    resolveRequest = resolve
  })
  await page.route('**/api/elements', (route) => {
    reads++
    return route.fulfill({ json: data })
  })
  await page.route('**/api/elements/alpha-id', (route) => {
    deletes++
    resolveRequest(route)
  })
  await page.goto('/it-definitions')
  await page.getByRole('button', { name: 'Delete: Alpha', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await dialog
    .getByRole('button', { name: 'Delete', exact: true })
    .evaluate((button: HTMLButtonElement) => {
      button.click()
      button.click()
    })
  const request = await requested
  expect(request.request().method()).toBe('DELETE')
  await expect(
    dialog.getByRole('button', { name: 'Delete', exact: true }),
  ).toBeDisabled()
  await expect(
    dialog.getByRole('button', { name: 'Cancel', exact: true }),
  ).toBeDisabled()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeVisible()
  data = data.filter((item) => item.id !== 'alpha-id')
  await request.fulfill({ status: 204 })
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('tbody tr')).toHaveCount(2)
  await expect(
    page.getByRole('link', { name: 'Alpha', exact: true }),
  ).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  await expect(page.getByRole('status')).toContainText('Definition deleted.')
  expect(deletes).toBe(1)
  await expect.poll(() => reads).toBeGreaterThan(1)
})

test('delete error keeps the record and allows an explicit retry', async ({
  page,
}) => {
  let deletes = 0
  let data = [...records]
  await page.route('**/api/elements', (route) => route.fulfill({ json: data }))
  await page.route('**/api/elements/alpha-id', (route) => {
    deletes++
    if (deletes === 1)
      return route.fulfill({ status: 409, json: { code: 'data_conflict' } })
    data = data.filter((item) => item.id !== 'alpha-id')
    return route.fulfill({ status: 204 })
  })
  await page.goto('/it-definitions')
  await page.getByRole('button', { name: 'Delete: Alpha', exact: true }).click()
  await expect(page).toHaveURL(/\/it-definitions$/)
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(dialog.getByRole('alert')).toContainText(
    'conflicts with existing data',
  )
  expect(deletes).toBe(1)
  await expect(page.locator('tbody tr')).toHaveCount(3)
  await dialog.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(dialog).not.toBeVisible()
  await expect(page.locator('tbody tr')).toHaveCount(2)
  expect(deletes).toBe(2)
})

test('refresh failure retains data and offers recovery', async ({ page }) => {
  let reads = 0
  await page.route('**/api/elements', (route) => {
    reads++
    return reads === 1
      ? route.fulfill({ json: records })
      : route.fulfill({ status: 503, body: 'Unavailable' })
  })
  await page.goto('/it-definitions')
  await expect(page.locator('tbody tr')).toHaveCount(3)
  await page.getByRole('button', { name: 'Refresh', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText(
    'Previously loaded data is shown',
  )
  await expect(page.locator('tbody tr')).toHaveCount(3)
})

test('populated table and dialog fit mobile and remain accessible in Russian', async ({
  page,
}) => {
  await page.route('**/api/elements', (route) =>
    route.fulfill({ json: records }),
  )
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/it-definitions?language=RU')
  await chooseInterfaceLanguage(page, 'ru')
  await expect(page.locator('tbody tr')).toHaveCount(3)
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: 'test-results/elements-mobile.png',
    fullPage: true,
  })
  await page
    .getByRole('button', { name: 'Удалить: Альфа', exact: true })
    .click()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.screenshot({
    path: 'test-results/delete-mobile.png',
    fullPage: true,
  })
})

test('toolbar and column headings stay in view while a long table scrolls', async ({
  page,
}) => {
  await page.route('**/api/elements', (route) =>
    route.fulfill({
      json: Array.from({ length: 60 }, (_, index) => ({
        id: `id-${index}`,
        slug: `term-${String(index).padStart(2, '0')}`,
        titles: { EN: `Term ${String(index).padStart(2, '0')}` },
        updatedAt: '2026-09-01T12:00:00Z',
      })),
    }),
  )
  await page.goto('/it-definitions')
  await page
    .getByRole('link', { name: 'Term 59', exact: true })
    .scrollIntoViewIfNeeded()
  await expect(
    page.getByRole('link', { name: 'Term 59', exact: true }),
  ).toBeInViewport()
  await expect(
    page.getByRole('columnheader', { name: 'Title' }),
  ).toBeInViewport()
  await expect(
    page.getByRole('searchbox', { name: 'Search title or slug' }),
  ).toBeInViewport()
  // Below the desktop width the table scrolls inside its card instead.
  await page.setViewportSize({ width: 375, height: 812 })
  await page
    .getByRole('link', { name: 'Term 59', exact: true })
    .scrollIntoViewIfNeeded()
  await expect(
    page.getByRole('columnheader', { name: 'Title' }),
  ).toBeInViewport()
  expect(
    await page
      .getByRole('region', { name: 'Definitions' })
      .evaluate((node) => node.scrollTop),
  ).toBeGreaterThan(0)
  await expect(page.getByRole('status')).toContainText('Shown: 60 / 60')
  await expect(page.getByText('Shown:')).toHaveCSS('width', '1px')
  await expect(page.getByRole('status').locator('span').nth(1)).toBeHidden()
})

test('actions column hugs its buttons, links carry no underline, the create dock sticks', async ({
  page,
}) => {
  await page.route('**/api/elements', (route) =>
    route.fulfill({ json: records }),
  )
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/it-definitions')
  const cell = page.locator('tbody tr').first().locator('td').last()
  // Two 36 px buttons, an 8 px gap and 16 px padding on each side.
  expect((await cell.boundingBox())!.width).toBeLessThanOrEqual(113)
  const title = page.getByRole('link', { name: 'Alpha', exact: true })
  await expect(title).toHaveCSS('text-decoration-line', 'none')
  await expect(title).toHaveCSS('font-weight', '600')
  await expect(page.getByRole('link', { name: 'Privacy policy' })).toHaveCSS(
    'text-decoration-line',
    'none',
  )
  await expect(
    page.locator('[data-dock]').filter({
      has: page.getByRole('link', { name: 'New definition' }),
    }),
  ).toHaveCSS('position', 'sticky')
})
