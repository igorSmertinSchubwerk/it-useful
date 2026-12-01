import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from '../../i18n/I18nProvider'
import { expect, test } from 'vitest'
import { SafeMarkdown } from './SafeMarkdown'

test('renders CommonMark and remaps headings below the card title', () => {
  render(
    <SafeMarkdown>
      {
        '# Heading\n\n**Bold** and `code`\n\n- One\n- Two\n\n~~~js\nconst x = 1\n~~~'
      }
    </SafeMarkdown>,
  )
  expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Heading')
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByText('const x = 1')).toBeVisible()
})
test('does not render raw HTML or unsafe links or load inline images', () => {
  const { container } = render(
    <SafeMarkdown>
      {
        '<script>alert(1)</script>\n\n<img src="x" onerror="alert(1)">\n\n[Unsafe](javascript:alert%281%29)\n\n[Data](data:text/html,test)\n\n![Diagram](https://untrusted.example/track.png)'
      }
    </SafeMarkdown>,
  )
  expect(container.querySelector('script,img,iframe')).toBeNull()
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.getByText('Diagram')).toBeVisible()
})
test('retains safe links', () => {
  render(
    <SafeMarkdown>
      {'[Docs](https://example.com) and [Local](/elements/example-id)'}
    </SafeMarkdown>,
  )
  expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute(
    'href',
    'https://example.com',
  )
  expect(screen.getByRole('link', { name: 'Local' })).toHaveAttribute(
    'href',
    '/elements/example-id',
  )
})

test('SafeMarkdown keeps five heading sizes apart while every heading stays h3', () => {
  render(
    <SafeMarkdown>
      {'# One\n\n## Two\n\n### Three\n\n#### Four\n\n##### Five'}
    </SafeMarkdown>,
  )
  expect(
    screen
      .getAllByRole('heading', { level: 3 })
      .map((heading) => `${heading.textContent}:${heading.dataset.level}`),
  ).toEqual(['One:1', 'Two:2', 'Three:3', 'Four:4', 'Five:5'])
})

const stored = '/api/inline-images/11111111-2222-3333-4444-555555555555.png'

test('renders a pipe table as a table with header cells', () => {
  render(
    <SafeMarkdown>
      {'| Device | Address |\n| --- | --- |\n| Router | 192.168.2.1 |'}
    </SafeMarkdown>,
  )
  expect(screen.getByRole('table')).toBeVisible()
  expect(screen.getByRole('columnheader', { name: 'Device' })).toBeVisible()
  expect(screen.getByRole('cell', { name: '192.168.2.1' })).toBeVisible()
})

test('shows an uploaded image and opens it on the whole screen on click', async () => {
  const user = userEvent.setup()
  render(
    <I18nProvider>
      <SafeMarkdown>{`![Rack](${stored})`}</SafeMarkdown>
    </I18nProvider>,
  )
  const image = screen.getByRole('img', { name: 'Rack' })
  expect(image).toHaveAttribute('src', stored)
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Rack' }))
  const dialog = screen.getByRole('dialog', { name: 'Rack' })
  expect(dialog.querySelector('img')).toHaveAttribute('src', stored)
  await user.keyboard('{Escape}')
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})

test('an image path outside the upload store stays text', () => {
  const { container } = render(
    <SafeMarkdown>
      {'![One](/api/inline-images/../session) ![Two](/api/images/x.png)'}
    </SafeMarkdown>,
  )
  expect(container.querySelector('img')).toBeNull()
})
test('gives headings anchors so a contents link can reach them', () => {
  render(
    <SafeMarkdown>
      {'[Go](#2-all-spells)\n\n## 2. All spells\n\n## 2. All spells'}
    </SafeMarkdown>,
  )
  const [first, second] = screen.getAllByRole('heading')
  expect(first).toHaveAttribute('id', '2-all-spells')
  expect(second).toHaveAttribute('id', '2-all-spells-1')
  expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute(
    'href',
    '#2-all-spells',
  )
})
