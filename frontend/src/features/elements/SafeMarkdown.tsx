import Markdown from 'react-markdown'

// No HTML/plugins or user-controlled image requests. Uploaded images live in
// the API-backed gallery. Keep the library's safe default URL transform.
export function SafeMarkdown({ children }: { children: string }) {
  return (
    <div className="space-y-4 break-words leading-relaxed [&_a]:text-brand [&_a]:font-semibold [&_blockquote]:border-l-4 [&_blockquote]:border-line [&_blockquote]:pl-4 [&_code]:font-mono [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-canvas [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6">
      <Markdown
        skipHtml
        components={{
          pre: ({ children }) => <pre tabIndex={0}>{children}</pre>,
          // Every heading stays below the card title. data-level sets its size.
          h1: ({ children }) => <h3 data-level={1}>{children}</h3>,
          h2: ({ children }) => <h3 data-level={2}>{children}</h3>,
          h3: ({ children }) => <h3 data-level={3}>{children}</h3>,
          h4: ({ children }) => <h3 data-level={4}>{children}</h3>,
          h5: ({ children }) => <h3 data-level={5}>{children}</h3>,
          h6: ({ children }) => <h3 data-level={6}>{children}</h3>,
          img: ({ alt }) => <span>{alt}</span>,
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
