import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import type { ElementWriteRequest } from '../src/api/contracts'
import { elementFixture } from '../src/test/elementFixture'
import { chooseInterfaceLanguage } from './header'

async function mockApi(page: Page) {
  let record = structuredClone(elementFixture)
  record.images = [
    {
      id: 'saved-image',
      fileName: 'saved.svg',
      contentType: 'image/svg+xml',
      altText: 'Existing image',
      displayOrder: 0,
      createdAt: elementFixture.createdAt,
    },
  ]
  await page.route('**/api/images/saved-image', (route) => {
    expect(route.request().method()).toBe('GET')
    return route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="blue"/></svg>',
    })
  })
  const writes: ElementWriteRequest[] = []
  await page.route('**/api/elements', (route) => {
    if (route.request().method() === 'GET')
      return route.fulfill({
        json: [
          {
            id: record.id,
            slug: record.slug,
            titles: Object.fromEntries(
              record.translations.map((item) => [
                item.languageCode,
                item.title,
              ]),
            ),
            updatedAt: record.updatedAt,
          },
        ],
      })
    const body = route.request().postDataJSON() as ElementWriteRequest
    writes.push(body)
    record = {
      ...record,
      ...body,
      translations: body.translations.map((item) => ({
        ...item,
        examples: item.examples ?? null,
      })),
    }
    return route.fulfill({ status: 201, json: record })
  })
  await page.route('**/api/elements/example-id', (route) => {
    if (route.request().method() === 'PUT') {
      const body = route.request().postDataJSON() as ElementWriteRequest
      writes.push(body)
      record = {
        ...record,
        ...body,
        translations: body.translations.map((item) => ({
          ...item,
          examples: item.examples ?? null,
        })),
      }
    }
    return route.fulfill({ json: record })
  })
  return writes
}
async function fillAll(page: Page) {
  for (const [code, label] of [
    ['EN', 'English'],
    ['DE', 'Deutsch'],
    ['RU', 'Русский'],
  ]) {
    await page.getByRole('tab', { name: new RegExp(label) }).click()
    await page.locator(`#${code}-title`).fill(`${code} title`)
    await page.locator(`#${code}-content`).click()
    await page.keyboard.type(`${code} explanation`)
  }
}

test('required validation reveals language errors, focuses fields, and supports keyboard tabs', async ({
  page,
}) => {
  const writes = await mockApi(page)
  await page.goto('/it-definitions/new')
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page.locator('#EN-title')).toBeFocused()
  await expect(
    page.getByRole('tab', { name: 'Deutsch — has errors' }),
  ).toBeVisible()
  await expect(page.getByLabel('Slug')).toHaveCount(0)
  await page.locator('#EN-title').fill('Valid title')
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page.locator('#EN-content')).toBeFocused()
  await page.getByRole('tab', { name: /English/ }).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: /Deutsch/ })).toBeFocused()
  await expect(page.locator('#DE-title')).toBeVisible()
  expect(writes).toHaveLength(0)
})

test('creates exactly once with typed formatting and a generated slug, then refreshes list', async ({
  page,
}) => {
  const writes = await mockApi(page)
  await page.goto('/it-definitions/new')
  await fillAll(page)
  const examples = page.locator('#panel-RU-examples')
  await examples.locator('#RU-examples').click()
  await examples.getByRole('button', { name: 'Code block' }).click()
  // The click leaves the focus in the editor, so no typed key is lost.
  expect(await page.evaluate(() => document.activeElement?.id)).toBe(
    'RU-examples',
  )
  await page.keyboard.type('console.log(1)')
  await expect(examples.locator('pre')).toContainText('console.log(1)')
  await page.locator('#RU-content').click()
  await page.keyboard.press('End')
  await page.keyboard.press('Enter')
  await page
    .locator('#panel-RU-content')
    .getByRole('button', { name: 'Bold' })
    .click()
  await page.keyboard.type('important')
  await page
    .getByRole('button', { name: 'Save definition' })
    .evaluate((button: HTMLButtonElement) => {
      button.click()
      button.click()
    })
  await expect(page).toHaveURL(/\/it-definitions\/example-id\?language=RU$/)
  expect(writes).toHaveLength(1)
  expect(writes[0].slug).toBe('en-title')
  expect(writes[0].translations.map((item) => item.languageCode)).toEqual([
    'EN',
    'DE',
    'RU',
  ])
  expect(writes[0].translations[2].content).toBe(
    'RU explanation\n\n**important**',
  )
  expect(writes[0].translations[2].examples).toBe('```\nconsole.log(1)\n```')
  await expect(page.getByRole('heading', { name: 'RU title' })).toBeVisible()
  await expect(page.locator('pre')).toContainText('console.log(1)')
  await page.getByRole('link', { name: 'Back to definitions' }).click()
  await expect(
    page.getByRole('link', { name: 'RU title', exact: true }),
  ).toBeVisible()
})

test('edit loads all translations, preserves images and draft on UI change, and persists updates', async ({
  page,
}) => {
  const writes = await mockApi(page)
  await page.goto('/it-definitions/example-id/edit?language=DE')
  await expect(page.locator('#DE-title')).toHaveValue('HTTP auf Deutsch')
  // Loading saved Markdown into the editors is not a change.
  await expect(page.locator('#DE-content')).toContainText('Eine Anfrage')
  await expect(page.getByText('Unsaved changes')).toHaveCount(0)
  await page.locator('#DE-title').fill('Geändert')
  await chooseInterfaceLanguage(page, 'ru')
  await expect(page.locator('#DE-title')).toHaveValue('Geändert')
  await page.getByRole('button', { name: 'Сохранить определение' }).click()
  await expect(page.getByRole('heading', { name: 'Geändert' })).toBeVisible()
  expect(writes[0]).not.toHaveProperty('images')
  await expect(page.getByRole('img', { name: 'Existing image' })).toBeVisible()
  expect(writes[0].translations[0].title).toBe('HTTP')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Geändert' })).toBeVisible()
})

test('server validation selects hidden tab and a taken slug marks the English title', async ({
  page,
}) => {
  await mockApi(page)
  let calls = 0
  await page.route('**/api/elements', (route) => {
    if (route.request().method() === 'GET') return route.fallback()
    calls++
    return route.fulfill({
      status: calls === 1 ? 400 : 409,
      json:
        calls === 1
          ? {
              code: 'validation_failed',
              errors: [
                {
                  field: 'translations[1].title',
                  message: 'private server text',
                },
              ],
            }
          : { code: 'duplicate_slug' },
    })
  })
  await page.goto('/it-definitions/new')
  await fillAll(page)
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page.locator('#DE-title')).toBeFocused()
  await expect(page.locator('#DE-title')).toHaveAttribute(
    'aria-invalid',
    'true',
  )
  await expect(page.getByText('private server text')).toHaveCount(0)
  await page.locator('#DE-title').fill('Corrected')
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page.locator('#EN-title')).toBeFocused()
  await expect(page.locator('#EN-title')).toHaveValue('EN title')
  await expect(page.locator('#EN-title-error')).toHaveText(
    'Another definition already uses this title.',
  )
  await page.getByRole('tab', { name: /Deutsch/ }).click()
  await expect(page.locator('#DE-title')).toHaveValue('Corrected')
  expect(calls).toBe(2)
})

test('pending save disables editing and duplicate submissions, then recovers after failure', async ({
  page,
}) => {
  await mockApi(page)
  let release!: () => void
  let calls = 0
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/elements', async (route) => {
    if (route.request().method() === 'GET') return route.fallback()
    calls++
    await gate
    await route.fulfill({ status: 503, json: { code: 'internal_error' } })
  })
  await page.goto('/it-definitions/new')
  await fillAll(page)
  await page
    .getByRole('button', { name: 'Save definition' })
    .evaluate((button: HTMLButtonElement) => {
      button.click()
      button.click()
    })
  await expect(page.locator('#RU-title')).toBeDisabled()
  await expect(page.locator('#RU-content')).toHaveAttribute(
    'contenteditable',
    'false',
  )
  await expect(page.getByRole('button', { name: 'Saving…' })).toBeDisabled()
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Discard and leave' }),
  ).toBeDisabled()
  await page.getByRole('button', { name: 'Keep editing' }).click()
  release()
  await expect(page.getByRole('alert')).toContainText(
    'save result could not be confirmed',
  )
  await expect(page.locator('#RU-title')).toBeEnabled()
  await expect(page.locator('#RU-title')).toHaveValue('RU title')
  expect(calls).toBe(1)
})

test('dirty navigation guards Cancel, header links, browser Back, and reload without losing drafts', async ({
  page,
}) => {
  await mockApi(page)
  await page.goto('/it-definitions')
  await page.getByRole('link', { name: 'New definition' }).click()
  await page.locator('#EN-title').fill('draft')
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Keep editing' })).toBeFocused()
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  await page.keyboard.press('Escape')
  await expect(page.locator('#EN-title')).toHaveValue('draft')
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'IT definitions', exact: true })
    .click()
  await page.getByRole('button', { name: 'Keep editing' }).click()
  await page.goBack()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Keep editing' }).click()
  await expect(page.locator('#EN-title')).toHaveValue('draft')
  const dialogPromise = page.waitForEvent('dialog')
  await page.evaluate(() => {
    setTimeout(() => window.location.reload(), 0)
  })
  const dialog = await dialogPromise
  expect(dialog.type()).toBe('beforeunload')
  await dialog.dismiss()
  await expect(page.locator('#EN-title')).toHaveValue('draft')
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await page.getByRole('button', { name: 'Discard and leave' }).click()
  await expect(page).toHaveURL(/\/it-definitions$/)
})

test('successful pending save closes a blocked navigation and opens the saved detail', async ({
  page,
}) => {
  await mockApi(page)
  let release!: () => void
  const gate = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/api/elements', async (route) => {
    if (route.request().method() === 'GET') return route.fallback()
    await gate
    const body = route.request().postDataJSON() as ElementWriteRequest
    await route.fulfill({ status: 201, json: { ...elementFixture, ...body } })
  })
  await page.goto('/it-definitions/new')
  await fillAll(page)
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page.locator('#RU-title')).toBeDisabled()
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  release()
  await expect(page.getByRole('heading', { name: 'RU title' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('clean cancel navigates without warning and edit missing/error states can retry', async ({
  page,
}) => {
  await mockApi(page)
  await page.goto('/it-definitions/new')
  await page.getByRole('link', { name: 'Cancel', exact: true }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  let fail = true
  await page.route('**/api/elements/example-id', (route) =>
    route.fulfill({
      status: fail ? 404 : 200,
      json: fail ? { code: 'element_not_found' } : elementFixture,
    }),
  )
  await page.goto('/it-definitions/example-id/edit')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Save definition' }),
  ).toHaveCount(0)
  fail = false
  await page.getByRole('button', { name: 'Retry' }).click()
  await expect(page.locator('#EN-title')).toHaveValue('HTTP')
})

test('Russian mobile editor is accessible and cannot execute HTML from saved Markdown', async ({
  page,
}) => {
  await mockApi(page)
  const unsafe =
    '# Заголовок\n\n<script>window.injected = true</script>\n\n<img src="x" onerror="window.injected = true">\n\n[Unsafe](javascript:alert%281%29)\n\n~~~\n' +
    'long'.repeat(100) +
    '\n~~~'
  await page.route('**/api/elements/example-id', (route) =>
    route.fulfill({
      json: {
        ...elementFixture,
        translations: elementFixture.translations.map((item) => ({
          ...item,
          content: unsafe,
        })),
      },
    }),
  )
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/it-definitions/example-id/edit?language=RU')
  await chooseInterfaceLanguage(page, 'ru')
  const editor = page.locator('#RU-content')
  await expect(
    editor.getByRole('heading', { name: 'Заголовок', level: 2 }),
  ).toBeVisible()
  await expect(editor.locator('script, img')).toHaveCount(0)
  await expect(editor.locator('a[href^="javascript"]')).toHaveCount(0)
  expect(await page.evaluate(() => Object.hasOwn(window, 'injected'))).toBe(
    false,
  )
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: 'test-results/editor-mobile.png',
    fullPage: true,
  })
})

test('an imported file fills the three languages and shows them formatted', async ({
  page,
}) => {
  const writes = await mockApi(page)
  await page.goto('/it-definitions/new')
  await page.getByLabel('Import from file').setInputFiles({
    name: 'cache.md',
    mimeType: 'text/markdown',
    buffer: Buffer.from(
      '[en.title]\nCache\n[en.explanation]\nKeeps **copies**.\n[en.examples]\n- Redis\n[de.title]\nZwischenspeicher\n[de.explanation]\nHält Kopien.\n[ru.title]\nКэш\n[ru.explanation]\nХранит копии.\n',
    ),
  })
  await expect(page.locator('#EN-title')).toHaveValue('Cache')
  await expect(page.locator('#EN-content strong')).toHaveText('copies')
  await expect(page.locator('#EN-examples li')).toHaveText('Redis')
  await expect(page.getByRole('status')).toContainText('File imported')
  await page.getByRole('button', { name: 'Save definition' }).click()
  await expect(page).toHaveURL(/\/it-definitions\/example-id\?language=EN$/)
  expect(writes[0]).toEqual({
    slug: 'cache',
    translations: [
      {
        languageCode: 'EN',
        title: 'Cache',
        content: 'Keeps **copies**.',
        examples: '- Redis',
      },
      {
        languageCode: 'DE',
        title: 'Zwischenspeicher',
        content: 'Hält Kopien.',
        examples: '',
      },
      {
        languageCode: 'RU',
        title: 'Кэш',
        content: 'Хранит копии.',
        examples: '',
      },
    ],
  })
})

test('the language switch and the button dock keep their shape', async ({
  page,
}) => {
  await mockApi(page)
  await page.goto('/it-definitions/new')
  const dock = page.locator('[data-dock]')
  const cancel = await dock.getByRole('link', { name: 'Cancel' }).boundingBox()
  const save = await dock
    .getByRole('button', { name: 'Save definition' })
    .boundingBox()
  expect(cancel!.y).toBe(save!.y)
  const card = await page.locator('#panel-EN-examples').boundingBox()
  expect((await dock.boundingBox())!.width).toBeLessThan(card!.width / 2)
  await page.getByRole('tab', { name: 'Русский' }).click()
  await expect(page.getByRole('tab', { name: 'Русский' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await expect(page.locator('#RU-title')).toBeVisible()
  await expect(page.locator('#EN-title')).toBeHidden()
  await page.screenshot({
    path: 'test-results/editor-desktop.png',
    fullPage: true,
  })
})

test('Cancel and Save stay at the bottom of the window on a long form', async ({
  page,
}) => {
  await mockApi(page)
  await page.setViewportSize({ width: 1280, height: 600 })
  await page.goto('/it-definitions/example-id/edit')
  const dock = page.locator('[data-dock]')
  await expect(dock).toBeVisible()
  expect(
    await page.evaluate(() => document.documentElement.scrollHeight),
  ).toBeGreaterThan(1200)
  const atTop = await dock.boundingBox()
  expect(atTop!.y + atTop!.height).toBeLessThanOrEqual(600)
  expect(atTop!.y).toBeGreaterThan(450)
  await page.mouse.wheel(0, 400)
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(400)
  expect((await dock.boundingBox())!.y).toBe(atTop!.y)
  expect(await dock.evaluate((node) => getComputedStyle(node).boxShadow)).toBe(
    await page
      .getByRole('banner')
      .locator('div')
      .first()
      .evaluate((node) => getComputedStyle(node).boxShadow),
  )
})

test('the text style menu keeps its arrow beside the label and opens a rounded list in the section colours', async ({
  page,
}) => {
  await mockApi(page)
  await page.goto('/it-definitions/new')
  const style = page.getByRole('combobox', { name: 'Text style' }).first()
  await expect(style).toHaveCSS('appearance', 'base-select')
  expect(
    parseFloat(
      await style.evaluate((node) => getComputedStyle(node).paddingRight),
    ),
  ).toBeGreaterThanOrEqual(8)
  await style.click()
  const picker = await style.evaluate((node) => {
    const list = getComputedStyle(node, '::picker(select)')
    const chosen = getComputedStyle(node.querySelector('option:checked')!)
    const brand = getComputedStyle(node).getPropertyValue('--color-brand')
    return {
      radius: list.borderTopLeftRadius,
      border: list.borderTopColor,
      chosen: chosen.backgroundColor,
      chosenRadius: chosen.borderTopLeftRadius,
      brand: brand.trim(),
    }
  })
  expect(parseFloat(picker.radius)).toBeGreaterThanOrEqual(8)
  expect(picker.border).not.toBe('rgb(0, 0, 0)')
  expect(parseFloat(picker.chosenRadius)).toBeGreaterThanOrEqual(6)
  expect(picker.chosen).toBe('rgb(29, 78, 216)')
  await page.keyboard.press('Escape')
})
