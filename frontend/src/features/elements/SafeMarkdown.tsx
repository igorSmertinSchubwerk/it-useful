import Markdown from 'react-markdown'
import type { Components } from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { InlineImage } from './InlineImage'
import { isInlineImagePath } from './inlineImages'

// Every heading stays below the card title. data-level sets its size, and the
// id is the anchor a contents link in the same text points to.
function heading(level: number): Components['h3'] {
  return function Heading({ children, id }) {
    return (
      <h3 id={id} data-level={level}>
        {children}
      </h3>
    )
  }
}

// No raw HTML and no image requests to other servers: only images from the
// upload store load. Keep the library's safe default URL transform.
export function SafeMarkdown({ children }: { children: string }) {
  return (
    <div className="space-y-4 break-words leading-relaxed [&_a]:text-brand [&_a]:font-semibold [&_blockquote]:border-l-4 [&_blockquote]:border-line [&_blockquote]:pl-4 [&_code]:font-mono [&_h3]:scroll-mt-28 [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-canvas [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6 [&_p:has(img)]:text-center [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:border [&_th]:border-line [&_th]:bg-canvas [&_th]:px-3 [&_th]:py-2 [&_th]:text-left">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          h1: heading(1),
          h2: heading(2),
          h3: heading(3),
          h4: heading(4),
          h5: heading(5),
          h6: heading(6),
          table: ({ children }) => (
            <div tabIndex={0} className="max-w-full overflow-x-auto">
              <table>{children}</table>
            </div>
          ),
          img: ({ src, alt = '' }) =>
            isInlineImagePath(src) ? (
              <InlineImage src={src} alt={alt} />
            ) : (
              <span>{alt}</span>
            ),
          a: ({ href, children }) =>
            href ? (
              <a href={href} rel="noopener noreferrer">
                {children}
              </a>
            ) : (
              <span>{children}</span>
            ),
        }}
      >
        {children}
      </Markdown>
    </div>
  )
}
