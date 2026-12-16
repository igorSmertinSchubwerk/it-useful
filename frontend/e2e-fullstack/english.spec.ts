import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('the imported vocabulary shows by letter, a word is added, starred and deleted, and the cards turn through the real API', async ({
  page,
}) => {
  await page.goto('/english')
  const chapters = page.getByRole('list', { name: 'Letters and phrases' })
  await expect(chapters.getByRole('link')).toHaveCount(27)
  await expect(chapters.getByRole('link', { name: /^A/ })).toContainText(
    '363 words',
  )
  await expect(chapters.getByRole('link', { name: /^Phrases/ })).toContainText(
    '300 phrases',
  )
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])

  await chapters.getByRole('link', { name: /^X/ }).click()
  await expect(
    page.getByRole('rowheader', { name: 'xenophobia' }),
  ).toBeVisible()
  await page.getByRole('button', { name: 'New word' }).click()
  const dialog = page.getByRole('dialog', { name: 'New word' })
  await dialog.getByRole('textbox', { name: 'Word' }).fill('xylophone')
  await dialog.getByRole('textbox', { name: 'Translation' }).fill('ксилофон')
  await dialog.getByRole('button', { name: 'Save' }).click()
  const row = page.getByRole('row').filter({ hasText: 'xylophone' })
  const star = row.getByRole('button', { name: 'Fresh: xylophone' })
  await expect(star).toHaveAttribute('aria-pressed', 'true')
  await star.click()
  await expect(star).toHaveAttribute('aria-pressed', 'false')
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await row.getByRole('button', { name: 'Delete: xylophone' }).click()
  await page.getByRole('button', { name: 'Delete', exact: true }).click()
  await expect(row).toHaveCount(0)

  await page.getByRole('link', { name: 'Back to the letters' }).click()
  await page.getByRole('link', { name: /^Fresh words/ }).click()
  await expect(page.getByText('177 / 177')).toBeVisible()
  const timid = page.getByRole('button', { name: 'Fresh: timid' })
  await timid.click()
  await expect(timid).toHaveCount(0)
  await expect(page.getByText('176 / 176')).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.goto('/english/T?search=timid')
  await timid.click()
  await expect(timid).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('link', { name: 'Back to the letters' }).click()
  await page.getByRole('link', { name: 'Learn words' }).click()
  await expect(page.getByText('5625 cards')).toBeVisible()
  await page.getByText('Fresh words').click()
  await expect(page.getByText('177 cards')).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Start' }).click()
  await page.getByText('Click to see the answer').click()
  await page.getByText('Click for the next card').click()
  await expect(page.getByText('Card 2')).toBeVisible()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.getByRole('button', { name: 'Stop' }).click()
  await expect(page.getByRole('button', { name: 'Start' })).toBeFocused()
})
