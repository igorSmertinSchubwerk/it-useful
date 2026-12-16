import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { MouseEvent, ReactNode, Ref } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import type { Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Heading } from '@tiptap/extension-heading'
import { Image } from '@tiptap/extension-image'
import { TableKit } from '@tiptap/extension-table'
import { Markdown } from '@tiptap/markdown'
import { ImageIcon, LinkIcon } from '../../components/icons'
import { localizeApiError } from '../../i18n/errors'
import { isInlineImagePath, uploadInlineImage } from './inlineImages'
import { useCropImage } from '../images/cropContext'
import { useFocusAfterUpload } from '../images/useFocusAfterUpload'
import { useI18n } from '../../i18n/context'
import type { MessageKey } from '../../i18n/messages'

export interface RichTextHandle {
  focus: () => void
}
type Tool = {
  label: MessageKey
  /** Shows the name beside the sign, for tools whose sign alone is unclear. */
  named?: true
  glyph: ReactNode
  active: (editor: Editor) => boolean
  run: (editor: Editor) => void
}
const tools: Tool[][] = [
  [
    {
      label: 'formatBold',
      glyph: <b>B</b>,
      active: (editor) => editor.isActive('bold'),
      run: (editor) => editor.chain().focus().toggleBold().run(),
    },
    {
      label: 'formatItalic',
      glyph: <i className="font-serif">I</i>,
      active: (editor) => editor.isActive('italic'),
      run: (editor) => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: 'formatStrike',
      glyph: <s>S</s>,
      active: (editor) => editor.isActive('strike'),
      run: (editor) => editor.chain().focus().toggleStrike().run(),
    },
  ],
  // Code inside a line and code as its own block, side by side.
  [
    {
      label: 'formatCode',
      glyph: <span className="font-mono text-xs">{'</>'}</span>,
      active: (editor) => editor.isActive('code'),
      run: (editor) => editor.chain().focus().toggleCode().run(),
    },
    {
      label: 'formatCodeBlock',
      glyph: <span className="font-mono text-xs">{'{ }'}</span>,
      active: (editor) => editor.isActive('codeBlock'),
      run: (editor) => editor.chain().focus().toggleCodeBlock().run(),
    },
  ],
  [
    {
      label: 'formatBullet',
      glyph: '•',
      active: (editor) => editor.isActive('bulletList'),
      run: (editor) => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: 'formatNumbered',
      // Drawn by CSS, so the digit is not read as the button's visible name.
      glyph: <span className="text-xs before:content-['1.']" />,
      active: (editor) => editor.isActive('orderedList'),
      run: (editor) => editor.chain().focus().toggleOrderedList().run(),
    },
  ],
  [
    {
      label: 'formatQuote',
      named: true,
      // Drawn by CSS, so the sign is not read as part of the button's name.
      glyph: <span className="before:content-['❝']" />,
      active: (editor) => editor.isActive('blockquote'),
      run: (editor) => editor.chain().focus().toggleBlockquote().run(),
    },
  ],
]
const headingLevels = [1, 2, 3, 4, 5] as const
// The page keeps its single h1 and an unbroken heading order, so every heading
// is an h2 under it and data-level sets its size. The saved Markdown keeps the
// level it had.
const FlatHeading = Heading.extend({
  renderHTML({ node, HTMLAttributes }) {
    return [
      'h2',
      { ...HTMLAttributes, 'data-level': node.attrs.level as number },
      0,
    ]
  },
}).configure({ levels: [1, 2, 3, 4, 5, 6] })
// Only images from the upload store become images, as in SafeMarkdown. An
// image address on another server stays text, so opening a text never calls it.
const StoredImage = Image.extend({
  parseHTML() {
    return [
      {
        tag: 'img[src]',
        getAttrs: (node) =>
          isInlineImagePath(node.getAttribute('src')) ? null : false,
      },
    ]
  },
  parseMarkdown: (token, helpers) =>
    isInlineImagePath(token.href)
      ? helpers.createNode('image', { src: token.href, alt: token.text })
      : helpers.createTextNode(token.raw ?? ''),
}).configure({ inline: true })
// A click must not move the focus to the button. Otherwise the editor gets it
// back a frame later, and keys pressed in between are lost.
const keepEditorFocus = (event: MouseEvent) => event.preventDefault()
const toolClass =
  'grid h-9 min-w-9 place-items-center rounded-lg px-2 font-semibold hover:bg-brand/10 aria-pressed:bg-brand aria-pressed:text-on-brand'
// Mirrors SafeMarkdown, so a text looks the same while editing and reading.
const contentClass =
  'min-h-40 space-y-4 break-words p-4 leading-relaxed outline-none [&_a]:text-brand [&_a]:font-semibold [&_blockquote]:border-l-4 [&_blockquote]:border-line [&_blockquote]:pl-4 [&_code]:font-mono [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-canvas [&_pre]:p-4 [&_ul]:list-disc [&_ul]:pl-6 [&_img]:mx-[2%] [&_img]:inline-block [&_img]:w-[45%] [&_img]:rounded [&_p:has(img)]:text-center [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_th]:border [&_th]:border-line [&_th]:bg-canvas [&_th]:px-3 [&_th]:py-2 [&_th]:text-left'

/** A visual text editor that reads and reports its content as Markdown. */
export function RichTextEditor({
  id,
  labelledBy,
  describedBy,
  lang,
  value,
  onChange,
  required = false,
  invalid = false,
  disabled = false,
  ref,
}: {
  id: string
  labelledBy: string
  describedBy?: string
  lang: string
  value: string
  onChange: (markdown: string) => void
  required?: boolean
  invalid?: boolean
  disabled?: boolean
  ref?: Ref<RichTextHandle>
}) {
  const { t, language } = useI18n()
  const cropImage = useCropImage()
  const reported = useRef(value)
  const [link, setLink] = useState<string | null>(null)
  const [image, setImage] = useState<{ busy: boolean; error?: unknown }>({
    busy: false,
  })
  const imageField = useFocusAfterUpload(image.busy)
  const attributes = {
    id,
    role: 'textbox',
    'aria-multiline': 'true',
    'aria-labelledby': labelledBy,
    'aria-required': String(required),
    'aria-invalid': String(invalid),
    ...(describedBy ? { 'aria-describedby': describedBy } : {}),
    lang,
    class: contentClass,
  }
  const editor = useEditor({
    extensions: [
      // Markdown has no underline. A trailing empty paragraph would change a
      // saved text on load and end every code block with blank lines.
      StarterKit.configure({
        underline: false,
        heading: false,
        trailingNode: false,
      }),
      FlatHeading,
      // Inline, as in Markdown, so two images can share a line.
      StoredImage,
      TableKit,
      Markdown,
    ],
    content: value,
    contentType: 'markdown',
    editable: !disabled,
    editorProps: { attributes },
    onUpdate: ({ editor }) => {
      reported.current = editor.isEmpty ? '' : editor.getMarkdown()
      onChange(reported.current)
    },
  })
  useImperativeHandle(ref, () => ({ focus: () => editor.commands.focus() }), [
    editor,
  ])
  useEffect(() => {
    editor.setOptions({ editorProps: { attributes } })
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the attributes object is rebuilt from these.
  }, [editor, invalid, describedBy, required])
  useEffect(() => editor.setEditable(!disabled, false), [editor, disabled])
  useEffect(() => {
    if (value === reported.current) return
    reported.current = value
    editor.commands.setContent(value, {
      contentType: 'markdown',
      emitUpdate: false,
    })
  }, [editor, value])
  const pressed = useEditorState({
    editor,
    selector: ({ editor }) => [
      ...tools.flat().map((tool) => tool.active(editor)),
      editor.isActive('link'),
    ],
  })
  const level = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor.isActive('heading')
        ? (editor.getAttributes('heading').level as number)
        : 0,
  })
  const names = tools.flat().map((tool) => tool.label)
  return (
    <div
      className={`mt-2 rounded-xl border bg-surface focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand ${invalid ? 'border-red-800' : 'border-control'} ${disabled ? 'opacity-70' : ''}`}
    >
      <div
        className={`sticky top-[calc(var(--dock-bottom,0px)+10px)] z-10 mx-auto mt-2 w-fit max-w-[calc(100%-1rem)] rounded-3xl border border-line bg-canvas shadow-md ${link === null && image.error === undefined ? 'sm:rounded-full' : ''}`}
      >
        <div
          role="toolbar"
          aria-label={t.formatToolbar}
          aria-controls={id}
          className="flex flex-wrap items-center justify-center gap-1 p-1.5 sm:px-3"
        >
          <select
            disabled={disabled}
            aria-label={t.formatStyle}
            title={t.formatStyle}
            value={level}
            className="style-select mr-1 h-9 max-w-full rounded-lg border border-line bg-surface font-semibold"
            onChange={(event) => {
              const chosen = Number(event.target.value)
              const chain = editor.chain().focus()
              if (chosen) chain.setHeading({ level: chosen as 1 }).run()
              else chain.setParagraph().run()
            }}
          >
            <option value={0}>{t.formatParagraph}</option>
            {headingLevels.map((value) => (
              <option key={value} value={value}>
                {t.formatHeading} {value}
              </option>
            ))}
            {level > 5 && (
              <option value={level}>
                {t.formatHeading} {level}
              </option>
            )}
          </select>
          {tools.map((group, index) => (
            <div
              key={index}
              className="flex flex-wrap gap-1 border-r border-line pr-1 last:border-r-0"
            >
              {group.map((tool) => (
                <button
                  key={tool.label}
                  type="button"
                  disabled={disabled}
                  title={t[tool.label]}
                  aria-label={t[tool.label]}
                  aria-pressed={pressed[names.indexOf(tool.label)]}
                  className={toolClass}
                  onMouseDown={keepEditorFocus}
                  onClick={() => tool.run(editor)}
                >
                  {tool.named ? (
                    <span className="flex items-center gap-1.5">
                      {tool.glyph}
                      {t[tool.label]}
                    </span>
                  ) : (
                    <span aria-hidden="true">{tool.glyph}</span>
                  )}
                </button>
              ))}
            </div>
          ))}
          <button
            type="button"
            disabled={disabled}
            title={t.formatLink}
            aria-label={t.formatLink}
            aria-pressed={pressed[names.length]}
            aria-expanded={link !== null}
            className={toolClass}
            onMouseDown={keepEditorFocus}
            onClick={() =>
              setLink(
                link === null
                  ? ((editor.getAttributes('link').href as string) ?? '')
                  : null,
              )
            }
          >
            <span className="flex items-center gap-1.5">
              <LinkIcon />
              {t.formatLink}
            </span>
          </button>
          <label
            className={`${toolClass} cursor-pointer has-focus-visible:outline-3 has-focus-visible:outline-brand has-disabled:cursor-default has-disabled:opacity-50`}
            title={t.formatImage}
          >
            <span className="flex items-center gap-1.5">
              <ImageIcon />
              {image.busy ? t.imageInserting : t.formatImage}
            </span>
            <input
              ref={imageField}
              type="file"
              aria-label={t.formatImage}
              disabled={disabled || image.busy}
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0]
                event.target.value = ''
                if (file) void insertImage(file)
              }}
            />
          </label>
        </div>
        {link !== null && (
          <div className="flex flex-wrap items-center gap-2 border-t border-line p-2">
            <input
              type="url"
              autoFocus
              value={link}
              aria-label={t.linkAddress}
              placeholder="https://"
              className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-1.5"
              onChange={(event) => setLink(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  applyLink()
                }
              }}
            />
            <button type="button" className={toolClass} onClick={applyLink}>
              {t.linkApply}
            </button>
            {pressed[names.length] && (
              <button
                type="button"
                className={toolClass}
                onClick={() => {
                  editor
                    .chain()
                    .focus()
                    .extendMarkRange('link')
                    .unsetLink()
                    .run()
                  setLink(null)
                }}
              >
                {t.linkRemove}
              </button>
            )}
          </div>
        )}
        {image.error !== undefined && (
          <p role="alert" className="border-t border-line p-2 text-red-800">
            {localizeApiError(image.error, language).message}
          </p>
        )}
      </div>
      <EditorContent editor={editor} />
    </div>
  )

  async function insertImage(file: File) {
    const picked = await cropImage(file)
    if (!picked) return
    setImage({ busy: true })
    try {
      const src = await uploadInlineImage(picked)
      const alt = file.name.replace(/\.[^.]*$/, '')
      editor.chain().focus().setImage({ src, alt }).run()
      setImage({ busy: false })
    } catch (error) {
      setImage({ busy: false, error })
    }
  }

  function applyLink() {
    const chain = editor.chain().focus().extendMarkRange('link')
    if (link?.trim()) chain.setLink({ href: link.trim() }).run()
    else chain.unsetLink().run()
    setLink(null)
  }
}
