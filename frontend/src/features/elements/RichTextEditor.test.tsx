import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { http, HttpResponse } from 'msw'
import { expect, test } from 'vitest'
import { server } from '../../test/server'
import { I18nProvider } from '../../i18n/I18nProvider'
import { RichTextEditor } from './RichTextEditor'

function Harness({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <I18nProvider>
      <span id="body-label">Body</span>
      <RichTextEditor
        id="body"
        labelledBy="body-label"
        lang="en"
        value={value}
        onChange={setValue}
      />
      <output data-testid="markdown">{value}</output>
      <button type="button" onClick={() => setValue('1. one\n2. two')}>
        replace
      </button>
    </I18nProvider>
  )
}

test('RichTextEditor shows saved Markdown as formatted text', () => {
  render(<Harness initial={'A **request** and\n\n- Client\n- Server'} />)
  const editor = screen.getByRole('textbox', { name: 'Body' })
  expect(editor.querySelector('strong')).toHaveTextContent('request')
  expect(editor.querySelectorAll('li')).toHaveLength(2)
  expect(editor).not.toHaveTextContent('**')
})

// jsdom cannot type into the editor. The browser tests cover typing.
test('RichTextEditor reports pasted text as Markdown', async () => {
  render(<Harness />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('textbox', { name: 'Body' }))
  await user.paste('Hello')
  await waitFor(() =>
    expect(screen.getByTestId('markdown')).toHaveTextContent('Hello'),
  )
})

test('RichTextEditor formats with the toolbar and saves Markdown syntax', async () => {
  render(<Harness initial="plain" />)
  const user = userEvent.setup()
  const bullet = screen.getByRole('button', { name: 'Bullet list' })
  expect(bullet).toHaveAttribute('aria-pressed', 'false')
  await user.click(bullet)
  await waitFor(() =>
    expect(screen.getByTestId('markdown')).toHaveTextContent('- plain'),
  )
  expect(bullet).toHaveAttribute('aria-pressed', 'true')
})

test('RichTextEditor follows a value set from outside', async () => {
  render(<Harness initial="old" />)
  await userEvent.setup().click(screen.getByRole('button', { name: 'replace' }))
  const editor = screen.getByRole('textbox', { name: 'Body' })
  await waitFor(() => expect(editor.querySelectorAll('ol li')).toHaveLength(2))
  expect(editor).not.toHaveTextContent('old')
})

test('RichTextEditor reports an emptied document as an empty string', async () => {
  render(<Harness initial="x" />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('textbox', { name: 'Body' }))
  await user.keyboard('{Control>}a{/Control}{Backspace}')
  await waitFor(() =>
    expect(screen.getByTestId('markdown')).toBeEmptyDOMElement(),
  )
})

test('RichTextEditor shows every heading as h2 and keeps its saved level', async () => {
  render(<Harness initial={'# How it works\n\nText'} />)
  const editor = screen.getByRole('textbox', { name: 'Body' })
  expect(editor.querySelector('h2')).toHaveTextContent('How it works')
  expect(editor.querySelector('h1')).toBeNull()
  const user = userEvent.setup()
  await user.click(editor)
  await user.paste('more')
  await waitFor(() =>
    // The caret sits at the start, so the pasted text joins the heading.
    expect(screen.getByTestId('markdown')).toHaveTextContent(
      /^# moreHow it works/,
    ),
  )
})

test('RichTextEditor does not report a change when it only loads saved text', async () => {
  const saved = '# Title\n\n~~~http\nGET / HTTP/1.1\n~~~'
  render(<Harness initial={saved} />)
  await screen.findByText('GET / HTTP/1.1', { selector: 'code' })
  await new Promise((resolve) => setTimeout(resolve, 50))
  expect(screen.getByTestId('markdown').textContent).toBe(saved)
})

test('RichTextEditor saves a code block without trailing blank lines', async () => {
  render(<Harness initial="x" />)
  await userEvent
    .setup()
    .click(screen.getByRole('button', { name: 'Code block' }))
  await waitFor(() =>
    expect(screen.getByTestId('markdown').textContent).toBe('```\nx\n```'),
  )
})

test('RichTextEditor offers plain text and five heading levels', () => {
  render(<Harness initial="x" />)
  const style = screen.getByRole('combobox', { name: 'Text style' })
  expect(
    [...style.querySelectorAll('option')].map((option) => option.textContent),
  ).toEqual([
    'Text',
    'Heading 1',
    'Heading 2',
    'Heading 3',
    'Heading 4',
    'Heading 5',
  ])
  expect(style).toHaveValue('0')
})

test('RichTextEditor saves the chosen heading level and shows it on the heading', async () => {
  render(<Harness initial="x" />)
  const user = userEvent.setup()
  const style = screen.getByRole('combobox', { name: 'Text style' })
  await user.selectOptions(style, 'Heading 4')
  await waitFor(() =>
    expect(screen.getByTestId('markdown').textContent).toBe('#### x'),
  )
  const heading = screen
    .getByRole('textbox', { name: 'Body' })
    .querySelector('h2')
  expect(heading).toHaveAttribute('data-level', '4')
  expect(style).toHaveValue('4')
  await user.selectOptions(style, 'Text')
  await waitFor(() =>
    expect(screen.getByTestId('markdown').textContent).toBe('x'),
  )
})

test('RichTextEditor turns the selected text into a link and removes it again', async () => {
  render(<Harness initial="docs" />)
  const user = userEvent.setup()
  await user.click(screen.getByRole('textbox', { name: 'Body' }))
  await user.keyboard('{Control>}a{/Control}')
  await user.click(screen.getByRole('button', { name: 'Link' }))
  await user.type(screen.getByLabelText('Link address'), 'https://example.com')
  await user.click(screen.getByRole('button', { name: 'Apply' }))
  await waitFor(() =>
    expect(screen.getByTestId('markdown').textContent).toBe(
      '[docs](https://example.com)',
    ),
  )
  await user.click(screen.getByRole('button', { name: 'Link' }))
  await user.click(screen.getByRole('button', { name: 'Remove link' }))
  await waitFor(() =>
    expect(screen.getByTestId('markdown').textContent).toBe('docs'),
  )
})

const table = '| Device | Address |\n| --- | --- |\n| Router | 192.168.2.1 |'

test('RichTextEditor shows a Markdown table and keeps it when the text changes', async () => {
  render(<Harness initial={`Intro\n\n${table}`} />)
  const user = userEvent.setup()
  const editor = screen.getByRole('textbox', { name: 'Body' })
  expect(editor.querySelectorAll('th')).toHaveLength(2)
  await user.click(screen.getByRole('button', { name: 'Bold' }))
  await waitFor(() => {
    const markdown = screen.getByTestId('markdown').textContent
    expect(markdown).toMatch(/\|\s*Device\s*\|\s*Address\s*\|/)
    expect(markdown).toMatch(/\|\s*Router\s*\|\s*192\.168\.2\.1\s*\|/)
  })
})

test('RichTextEditor uploads a chosen image and saves it as a Markdown image', async () => {
  const name = '11111111-2222-3333-4444-555555555555.png'
  server.use(
    http.post('http://localhost/api/inline-images', () =>
      HttpResponse.json({ name }, { status: 201 }),
    ),
  )
  render(<Harness initial="Text" />)
  const user = userEvent.setup()
  await user.upload(
    screen.getByLabelText('Image'),
    new File(['png'], 'rack photo.png', { type: 'image/png' }),
  )
  await waitFor(() =>
    expect(screen.getByTestId('markdown')).toHaveTextContent(
      `![rack photo](/api/inline-images/${name})`,
    ),
  )
  expect(
    screen
      .getByRole('textbox', { name: 'Body' })
      .querySelector('img[alt="rack photo"]'),
  ).toHaveAttribute('src', `/api/inline-images/${name}`)
})

test('RichTextEditor reports a refused image and leaves the text unchanged', async () => {
  server.use(
    http.post('http://localhost/api/inline-images', () =>
      HttpResponse.json({ code: 'invalid_image' }, { status: 400 }),
    ),
  )
  render(<Harness initial="Text" />)
  await userEvent.upload(
    screen.getByLabelText('Image'),
    new File(['x'], 'note.png', { type: 'image/png' }),
  )
  expect(await screen.findByRole('alert')).toHaveTextContent(
    'Choose a valid JPEG, PNG, or WebP image.',
  )
  expect(screen.getByTestId('markdown')).toHaveTextContent('Text')
})

test('RichTextEditor names the quote button in words', () => {
  render(<Harness />)
  expect(screen.getByRole('button', { name: 'Quote' })).toHaveTextContent(
    'Quote',
  )
})

test('RichTextEditor loads no image from another server', () => {
  render(
    <Harness
      initial={
        'Text ![Remote](https://tracking.invalid/a.png)\n\n<img src="https://tracking.invalid/b.png">'
      }
    />,
  )
  const editor = screen.getByRole('textbox', { name: 'Body' })
  expect(editor.querySelector('img')).toBeNull()
  expect(editor).toHaveTextContent('Remote')
})

test('RichTextEditor keeps the two code buttons side by side in one group', () => {
  render(<Harness />)
  const inline = screen.getByRole('button', { name: 'Inline code' })
  const block = screen.getByRole('button', { name: 'Code block' })
  expect(inline.nextElementSibling).toBe(block)
  expect(inline.parentElement?.children).toHaveLength(2)
})
