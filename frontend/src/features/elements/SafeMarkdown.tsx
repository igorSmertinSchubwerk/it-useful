import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { InlineImage } from './InlineImage'
import { isInlineImagePath } from './inlineImages'

// No raw HTML and no image requests to other servers: only images from the
// upload store load. Keep the library's safe default URL transform.
export function SafeMarkdown({ children }: { children: string }) {
  return (
    <div className="space-y-4 break-words leading-relaxed [&_a]:text-brand [&_a]:font-semibold [&_blockquote]:border-l-4 [&_blockquote]:border-line [&_blockquote]:pl-4 [&_code]:font-mono [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-canvas [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6 [&_p:has(img)]:text-center [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:border [&_th]:border-line [&_th]:bg-canvas [&_th]:px-3 [&_th]:py-2 [&_th]:text-left">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        components={{
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          // Every heading stays below the card title. data-level sets its size.
          h1: ({ children }) => <h3 data-level={1}>{children}</h3>,
          h2: ({ children }) => <h3 data-level={2}>{children}</h3>,
          h3: ({ children }) => <h3 data-level={3}>{children}</h3>,
          h4: ({ children }) => <h3 data-level={4}>{children}</h3>,
          h5: ({ children }) => <h3 data-level={5}>{children}</h3>,
          h6: ({ children }) => <h3 data-level={6}>{children}</h3>,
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
