import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { elementFixture } from '../src/test/elementFixture'
import { messages } from '../src/i18n/messages'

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

for (const language of ['en', 'de', 'ru'] as const) {
  test(`interface language ${language}: persistence, routes, focus, and accessibility`, async ({
    page,
  }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/it-definitions')
    const t = messages[language]
    const menu = page.getByRole('button', {
      name: messages.en.uiLanguage,
      exact: true,
    })
    await menu.focus()
    // Drive the header menu with the keyboard rather than a mouse-only control.
    await page.keyboard.press('Enter')
    for (let i = 0; i <= ['en', 'de', 'ru'].indexOf(language); i++)
      await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')
    const changed = page.getByRole('button', {
      name: t.uiLanguage,
      exact: true,
    })
    await expect(changed).toBeFocused()
    await expect(changed).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    await expect(page).toHaveTitle(`${t.homeTitle} | Magpie`)
    await expect(
      page
        .getByRole('radiogroup', { name: t.contentLanguage, exact: true })
        .getByRole('radio', { name: 'EN', exact: true }),
    ).toBeChecked()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', language)
    for (const [path, heading] of [
      ['/', t.dashboard],
      ['/it-definitions', t.homeTitle],
      ['/settings', t.settings],
      ['/it-definitions/new', t.create],
      ['/it-definitions/example-id', t.detail],
      ['/it-definitions/example-id/edit', t.edit],
      ['/unknown', t.notFound],
    ]) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
      await expect(page).toHaveTitle(`${heading} | Magpie`)
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true)
    }
    await page.getByRole('link', { name: t.back }).click()
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
    await page.goBack()
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.notFound)
    await page.screenshot({
      path: `test-results/language-${language}.png`,
      fullPage: true,
    })
    expect(errors).toEqual([])
  })
}

test('invalid saved language falls back to English', async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem('it-useful.ui-language', 'invalid'),
  )
  await page.goto('/it-definitions/new')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'New definition',
  )
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})
