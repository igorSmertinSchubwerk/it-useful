import { expect, test } from '@playwright/test'

const updatedAt = '2026-12-15T12:00:00Z'

test.beforeEach(async ({ page }) => {
  let words = ['abandon', 'apple'].map((word) => ({
    id: word,
    chapter: 'A',
    word,
    translation: 'слово',
    fresh: false,
    updatedAt,
  }))
  await page.route('**/api/english-words?chapter=A', (route) =>
    route.fulfill({ json: words }),
  )
  await page.route('**/api/english-words/*', (route) => {
    const id = route.request().url().split('/').at(-1)!
    if (route.request().method() === 'DELETE') {
      words = words.filter((word) => word.id !== id)
      return route.fulfill({ status: 204 })
    }
    return route.fulfill({ json: words.find((word) => word.id === id) })
  })
  await page.route('**/api/english-words/*/fresh', async (route) => {
    const id = route.request().url().split('/').at(-2)!
    const { fresh } = route.request().postDataJSON() as { fresh: boolean }
    words = words.map((word) => (word.id === id ? { ...word, fresh } : word))
    // Long enough for the button to show its pending state.
    await new Promise((resolve) => setTimeout(resolve, 200))
    return route.fulfill({ json: words.find((word) => word.id === id) })
  })
  await page.goto('/english/A')
})

test('focus returns to the opening button when a dialog closes, and to the heading after a delete', async ({
  page,
}) => {
  const edit = page.getByRole('button', { name: 'Edit entry: apple' })
  await edit.press('Enter')
  await page.keyboard.press('Escape')
  await expect(edit).toBeFocused()
  await edit.press('Enter')
  await page.getByRole('button', { name: 'Save' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(edit).toBeFocused()

  const remove = page.getByRole('button', { name: 'Delete: apple' })
  await remove.press('Enter')
  await page.getByRole('button', { name: 'Cancel' }).click()
  await expect(remove).toBeFocused()
  await remove.press('Enter')
  await page.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(remove).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
})

test('the star keeps the focus, so the keyboard can take the mark back', async ({
  page,
}) => {
  const star = page.getByRole('button', { name: 'Fresh: apple' })
  await star.press('Enter')
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await expect(star).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(star).toHaveAttribute('aria-pressed', 'false')
})
