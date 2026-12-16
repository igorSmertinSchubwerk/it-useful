import { expect, test } from '@playwright/test'

const updatedAt = '2026-12-16T12:00:00Z'
const names = { EN: 'Sample', DE: 'Beispiel', RU: 'Пример' }
const imageName = '3f2b8a10-1c2d-4e5f-8a9b-0c1d2e3f4a5b.png'

for (const { section, path, api, item } of [
  {
    section: 'MD runner',
    path: '/md-runner',
    api: 'md-files',
    item: { name: 'Sample' },
  },
  {
    section: 'History',
    path: '/history',
    api: 'history-articles',
    item: { titles: names },
  },
  {
    section: 'Art',
    path: '/art',
    api: 'art-pictures',
    item: { names, artists: names, museums: names, year: '1503', imageName },
  },
  {
    section: 'BeerJoy',
    path: '/beerjoy',
    api: 'beers',
    item: {
      brand: 'Brewery',
      names,
      origins: names,
      kinds: names,
      strength: 5,
      rating: 7,
    },
  },
  {
    section: 'Plants',
    path: '/plants',
    api: 'plants',
    item: { number: 1, names },
  },
])
  test(`${section}: focus returns to the delete button when its dialog is dismissed, and moves to the heading after a delete`, async ({
    page,
  }) => {
    let items = [{ ...item, id: 'sample-id', updatedAt }]
    await page.route(`**/api/${api}`, (route) => route.fulfill({ json: items }))
    await page.route(`**/api/${api}/sample-id`, (route) => {
      items = []
      return route.fulfill({ status: 204 })
    })
    await page.route('**/api/inline-images/*', (route) =>
      route.fulfill({ status: 404, json: { code: 'image_not_found' } }),
    )
    await page.goto(path)
    const remove = page.getByRole('button', { name: /^Delete: .*Sample/ })
    const dialog = page.getByRole('dialog')

    await remove.press('Enter')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(remove).toBeFocused()

    await remove.press('Enter')
    await dialog.getByRole('button', { name: 'Cancel' }).click()
    await expect(dialog).toHaveCount(0)
    await expect(remove).toBeFocused()

    await remove.press('Enter')
    await dialog.getByRole('button', { name: 'Delete' }).click()
    await expect(remove).toHaveCount(0)
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
  })
