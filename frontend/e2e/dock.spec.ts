import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  for (const path of [
    'elements',
    'md-files',
    'history-articles',
    'art-pictures',
    'beers',
    'plants',
    'english-words?fresh=true',
    'english-words/chapters',
  ])
    await page.route(`**/api/${path}`, (route) => route.fulfill({ json: [] }))
})

test('the dock has no Dashboard link, the site name leads home, and the dashboard has no visible title', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/it-definitions')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await expect(nav).toBeVisible()
  await expect(nav.getByRole('link', { name: 'Dashboard' })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden()
  await page.getByRole('link', { name: 'Magpie', exact: true }).click()
  await expect(page).toHaveURL(/\/$/)
  const title = page.getByRole('heading', { level: 1, name: 'Dashboard' })
  await expect(title).toHaveCount(1)
  expect((await title.boundingBox())!.width).toBeLessThanOrEqual(1)
})

for (const width of [375, 820, 1024]) {
  test(`at ${width}px the dock stays on top and keeps its links in a burger menu`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 700 })
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Main navigation' })
    const menu = page.getByRole('button', { name: 'Menu' })
    await expect(nav).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')
    await expect(page.getByRole('button', { name: 'Dark mode' })).toBeVisible()

    await page.evaluate(() => {
      document.querySelector('main')!.style.minHeight = '3000px'
      window.scrollTo(0, 1500)
    })
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(1000)
    const dock = (await menu.boundingBox())!
    expect(dock.y).toBeGreaterThanOrEqual(0)
    expect(dock.y).toBeLessThan(80)

    await menu.click()
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await expect(nav).toBeVisible()
    await expect(nav.getByRole('link').first()).toBeFocused()
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    await nav.getByRole('link', { name: 'History' }).click()
    await expect(page).toHaveURL(/\/history$/)
    await expect(nav).toBeHidden()

    await menu.click()
    await page.keyboard.press('Escape')
    await expect(nav).toBeHidden()
    await expect(menu).toBeFocused()

    await menu.click()
    await page.getByRole('link', { name: 'Magpie', exact: true }).click()
    await expect(page).toHaveURL(/\/$/)
    await expect(nav).toBeHidden()
    await page.goBack()
    await expect(page).toHaveURL(/\/history$/)
    await expect(nav).toBeHidden()
    await expect(menu).toHaveAttribute('aria-expanded', 'false')

    await menu.click()
    await page.getByRole('link', { name: 'Magpie', exact: true }).click()
    await page.goto('/')
    await menu.click()
    await page.getByRole('link', { name: 'Magpie', exact: true }).click()
    await expect(nav).toBeHidden()
  })
}
