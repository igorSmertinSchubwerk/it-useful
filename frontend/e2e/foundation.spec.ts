import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('**/api/elements', (route) => route.fulfill({ json: [] }))
})

test('renders the foundation without console errors or detected accessibility violations', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.goto('/it-definitions')
  await expect(page).toHaveTitle('A home for your IT knowledge | IT Useful')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(
    page.getByText('No definitions yet.', { exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole('radio', { name: 'EN', exact: true }),
  ).toBeChecked()
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    'href',
    '/favicon.png',
  )
  expect(
    (await page.request.get('/favicon.png')).headers()['content-type'],
  ).toBe('image/png')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(errors).toEqual([])
})

for (const path of ['/', '/it-definitions']) {
  test(`footer sits at the bottom of the window on ${path} with little content`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 1400 })
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const box = (await page.getByRole('contentinfo').boundingBox())!
    expect(Math.round(box.y + box.height)).toBe(1400)
  })
}
