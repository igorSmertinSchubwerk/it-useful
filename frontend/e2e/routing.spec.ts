import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { elementFixture } from '../src/test/elementFixture'

test.beforeEach(async ({ page }) => {
  await page.route('**/api/elements/example-id', (route) =>
    route.fulfill({ json: elementFixture }),
  )
  await page.route('**/api/elements', (route) => route.fulfill({ json: [] }))
  await page.route('**/api/md-files', (route) => route.fulfill({ json: [] }))
  await page.route('**/api/history-articles', (route) =>
    route.fulfill({ json: [] }),
  )
  await page.route('**/api/art-pictures', (route) =>
    route.fulfill({ json: [] }),
  )
  await page.route('**/api/beers', (route) => route.fulfill({ json: [] }))
  await page.route('**/api/plants', (route) => route.fulfill({ json: [] }))
  await page.route('**/api/english-words**', (route) =>
    route.fulfill({ json: [] }),
  )
  await page.route('**/api/english-words/chapters', (route) =>
    route.fulfill({ json: [] }),
  )
})

const routes = [
  ['/it-definitions', 'A home for your IT knowledge'],
  ['/', 'Dashboard'],
  ['/settings', 'Settings'],
  ['/it-definitions/new', 'New definition'],
  ['/it-definitions/example-id', 'Definition details'],
  ['/it-definitions/example-id/edit', 'Edit definition'],
  ['/unknown/page', 'Page not found'],
] as const

for (const [path, title] of routes) {
  test(`direct link, refresh, and accessibility: ${path}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    await expect(page).toHaveTitle(`${title} | Magpie`)
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    expect(errors).toEqual([])
  })
}

test('navigation, active links, history, and route focus', async ({ page }) => {
  await page.goto('/it-definitions')
  const navigation = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(
    navigation.getByRole('link', { name: 'IT definitions', exact: true }),
  ).toHaveAttribute('aria-current', 'page')
  await page.getByRole('link', { name: 'New definition' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  await expect(
    navigation.getByRole('link', { name: 'IT definitions', exact: true }),
  ).toHaveAttribute('aria-current', 'page')
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(routes[0][1])
  await page.goForward()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'New definition',
  )

  await page.goto('/it-definitions/example-id')
  await page.getByRole('link', { name: 'Edit definition', exact: true }).click()
  await expect(page).toHaveURL(/\/it-definitions\/example-id\/edit$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Definition details',
  )
  await page.goForward()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Edit definition',
  )
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Definition details',
  )
  await page.getByRole('link', { name: 'Back to definitions' }).click()
  await expect(page).toHaveURL(/\/it-definitions$/)

  await page.goto('/unknown/page')
  await page.getByRole('link', { name: 'Back to definitions' }).click()
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Page not found',
  )
  await page.goForward()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(routes[0][1])
})

test('skip link works by keyboard on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: 'test-results/routing-mobile.png',
    fullPage: true,
  })
})

test('the dock stays in place between a long page and a short one', async ({
  playwright,
  baseURL,
}) => {
  // Playwright hides scrollbars by default. The shift only shows with a real one.
  const browser = await playwright.chromium.launch({
    ignoreDefaultArgs: ['--hide-scrollbars'],
  })
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 1280, height: 720 },
  })
  await page.route('**/api/elements', (route) =>
    route.fulfill({
      json: Array.from({ length: 40 }, (_, index) => ({
        id: `id-${index}`,
        slug: `term-${index}`,
        titles: { EN: `Term ${index}` },
        updatedAt: elementFixture.updatedAt,
      })),
    }),
  )
  await page.goto('/it-definitions')
  await expect(
    page.getByRole('link', { name: 'Term 39', exact: true }),
  ).toBeVisible()
  const dock = page.getByRole('banner').locator('div').first()
  const onLongPage = await dock.boundingBox()
  await page.getByRole('link', { name: 'Settings' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings')
  expect(
    await page.evaluate(
      () => document.documentElement.scrollHeight <= innerHeight,
    ),
  ).toBe(true)
  expect(await dock.boundingBox()).toEqual(onLongPage)
  await browser.close()
})
