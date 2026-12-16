# Magpie frontend

React and TypeScript with Vite and Tailwind CSS. Run commands inside WSL
using the Node.js 26 version selected by the root `.nvmrc`.

```bash
cd ~/workspace/icebreaker/it-useful
source "$HOME/.nvm/nvm.sh"
nvm use
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. Stop the server with Ctrl+C.
The server binds to loopback only and fails clearly if its port is occupied.

## Authentication modes

The default `VITE_AUTHENTICATION=local` keeps the existing loopback development
workflow authentication-free. It does not call `/api/session`, require a CSRF
token, or show a sign-out control. This is only suitable for the documented
trusted local setup.

The future private server build sets `VITE_AUTHENTICATION=server`. In that mode,
the app checks `/api/session` before rendering any definition route. Anonymous
users see the GitHub sign-in page; a different GitHub identity sees access
denied; a later API `401` shows session expired. Successful login can return to
the remembered internal route. Return values are restricted to local paths to
prevent open redirects.

The session endpoint supplies a CSRF header name and token. The token stays in
JavaScript memory and is attached automatically to same-origin POST, PUT, PATCH,
and DELETE requests, including image uploads and logout. It is never sent to a
cross-origin API base and is not placed in localStorage,
sessionStorage, URLs, or build variables. Logout and session expiry clear the
token and the complete TanStack Query cache before private pages can render
again. `VITE_AUTHENTICATION` accepts only `local` or `server`; other values stop
the build/app instead of weakening the selected mode silently.

Run `npm run test:e2e` to exercise both the ordinary local build and a separate
mocked server-authentication build. These tests never contact GitHub and do not
use real OAuth credentials.

- `npm run build`: TypeScript check and production output in `dist/`.
- `npm run lint`: ESLint checks with zero warnings allowed.
- `npm run typecheck`: strict TypeScript checks, including test configurations.
- `npm run format` / `npm run format-check`: apply / verify Prettier formatting.
- `npm test` / `npm run test:watch`: Vitest once / watch mode.
- `npm run check`: formatting, lint, types, unit tests, and production build.
- `npm run test:e2e`: Chromium smoke test against a fresh production preview.
- `npm run preview`: serve the production build at http://localhost:4173.

The dashboard at `/` shows one card per section: the definition count with the
three most recently changed definitions, and the Settings summary with the
interface language, the account, and for admins on the server variant the
accounts waiting for confirmation and the open invitations. The definition list at `/it-definitions` loads
definitions from the backend and supports confirmed deletion. Start Spring and PostgreSQL using the root project instructions to
see your saved definitions. Without the backend, a localized error and Retry
button are shown. Detail, create, and edit pages are connected to the same API.

## Definition table

Choose the definition language independently of the interface language. The
table shows that translation's title and last-updated date. Missing
translations are clearly labelled; they are not replaced with another language.
Dates use the interface locale and browser time zone. A click anywhere in a row
opens the detail route, except on the edit and delete icon buttons. The title
stays a link for keyboard use.

Search matches the selected-language title or slug, case-insensitively, with
leading/trailing whitespace ignored. Sort by localized title in either direction
or by update time. Missing titles stay last for title sorting; equal values use
slug and ID as deterministic tie-breakers. Clear resets search and sorting but
keeps the chosen content language.

The URL stores `language=EN|DE|RU`, `q`, and `sort=title-asc|title-desc|newest|oldest`.
Invalid options fall back to English content and title ascending. Filter selections
survive reload and Back/Forward; typing replaces the current history entry to
avoid one entry per keystroke. Interface preference remains separate in localStorage.

TanStack Query owns the server list (`elementKeys.list`), with a 30-second stale
time and explicit Retry on errors. Search/sort/language changes reuse the same
list rather than fetching separate translations. Refresh errors retain the cached
table with a warning. The toolbar and the table share one card. From 1024 px
width the toolbar and the column headings stick below the header dock while the
page scrolls. On narrower screens the table scrolls inside its labelled,
keyboard-focusable region, at most 70 % of the window height. New definition
sits in a dock that sticks to the bottom of the window.

Filtering and sorting are deliberately client-side while the catalogue is small.
Before lists grow to thousands of records, or measured payload/render times make
interaction slow, add server-side search, sorting, and pagination together. Do not
paginate first and then search only the downloaded page.

Delete opens a native modal showing the selected title and slug, with initial
focus on Cancel. Cancel/Escape preserve the record and restore trigger focus.
Confirmation permanently deletes all translations and images too. Duplicate
submissions and dismissal are blocked while the request is pending; writes are
never automatically retried. Errors stay in the dialog for explicit retry or
cancel. After success, in-flight list reads are cancelled, the deleted row is
removed from cache, its detail cache is cleared, and the list is refreshed.
Focus returns to the page heading. A failed refresh shows a warning without
undoing the confirmed deletion locally.

## Definition detail card

Title links preserve the list's content language, search, and sorting in the
URL. The detail content selector works independently of interface language,
supports browser history, and the Back link restores list filters.
The edit form and its Cancel link also preserve these parameters.

The card loads all translations with `elementKeys.detail(id)` and a 30-second
stale time. Missing translations never fall back silently. Missing titles and
blank explanations have localized messages. The examples card and the images
card are hidden when they are empty, and the slug is not shown. Loading, failed
requests, and Retry are supported. There is no Refresh button: stale content
reloads when the page opens or the window regains focus. A failed
reload preserves cached content with a warning, except HTTP 404, which hides
cached content and the edit action because the definition no longer exists.

Explanation and examples use the same `SafeMarkdown` component and the installed
`react-markdown` CommonMark renderer. Raw HTML is disabled, no HTML plugins are
enabled, and the library's safe URL transform remains active. Inline Markdown
images display their alt text only: image requests are restricted to the separate
API-backed gallery. This avoids automatic third-party image requests from saved
Markdown. Links remain ordinary same-tab links. Markdown headings render below
the card title; code blocks scroll within the card and are keyboard-focusable.
GitHub-specific tables and syntax highlighting are not enabled.

Images are shared across translations, ordered by `displayOrder` and then ID,
and served through the configured API base. Alt text falls back to the file name
when absent; neither metadata field is automatically translated. Images are
responsive and lazy-loaded. Failed images retain their caption and offer a
localized retry without reloading the whole definition.

## Creating and editing definitions

The shared `ElementForm` uses React Hook Form and `schemas/elementSchema.ts`.
It always sends exactly EN, DE, RU translations in that order. The form has no
slug field: `slugFromTitle` builds the slug from the English title, and a saved
definition keeps its slug until that title changes. A title another definition
already uses in the same language shows a warning while typing and blocks the
save. Each language requires a title (maximum 255 UTF-16 code units)
and explanation (maximum 50,000). Examples are optional, at most 50,000 units.
Java-compatible blank checks and length checks mirror the backend DTO rules,
including supplementary characters such as emoji. Empty/null examples are
represented by empty editor text.

Explanation and examples use a visual editor (Tiptap) that reads and saves
Markdown, so the API and the stored texts are unchanged. A text is rewritten
only when you edit it. The toolbar offers what Markdown can store: a text
style menu with five heading levels, bold, italic, strikethrough, inline code
and code block side by side, lists, quote, and a link that can be added and removed. A heading
keeps one tag for the page outline, and its level only sets the size, both while
editing and reading.

### Importing a definition from a file

**Import from file** fills the form from one `.txt`, `.md`, `.xml` or `.json`
file of at most 5 MiB. One file can carry all three languages. Languages are
`en`, `de`, `ru`. Fields are `title`, `explanation`, `examples`. Explanation and
examples are Markdown. Keys the file leaves out keep what the form holds.

```json
{
  "en": {
    "title": "Cache",
    "explanation": "Keeps **copies**.",
    "examples": "- Redis"
  },
  "de": { "title": "Zwischenspeicher", "explanation": "Hält Kopien." },
  "ru": { "title": "Кэш", "explanation": "Хранит копии." }
}
```

```xml
<definition>
  <en><title>Cache</title><explanation>Keeps **copies**.</explanation><examples>- Redis</examples></en>
  <de><title>Zwischenspeicher</title><explanation>Hält Kopien.</explanation></de>
  <ru><title>Кэш</title><explanation>Хранит копии.</explanation></ru>
</definition>
```

In `.txt` and `.md` files a line holding only `[language.field]` starts a value,
which runs to the next such line:

```text
[en.title]
Cache
[en.explanation]
Keeps **copies**.
[en.examples]
- Redis
[de.title]
Zwischenspeicher
```

### Importing several definitions from one file

**Upload several definitions** in the list dock creates one definition per
entry. The keys are the same as above. Every entry needs a title and an
explanation in all three languages. An entry whose title exists already is
skipped and named in the result, and an incomplete entry is counted there.

- `.json`: an array of the objects shown above, `[ { "en": … }, { "en": … } ]`.
- `.xml`: `<definitions>` around several `<definition>` elements.
- `.txt` and `.md`: a line holding only `[definition]` starts each definition.

```text
[definition]
[en.title]
Cache
[en.explanation]
Keeps **copies**.
[de.title]
Zwischenspeicher
[de.explanation]
Hält Kopien.
[ru.title]
Кэш
[ru.explanation]
Хранит копии.

[definition]
[en.title]
Proxy
```

### Images in the form

A new definition queues up to five images, shows them as a gallery, and uploads
them after the definition is saved. If an upload fails, the edit page opens with
a notice. The edit page uploads at once and stops offering the picker at five
images. The API enforces the same limit and answers a sixth upload with
`409 image_limit_reached`.

Language tabs support arrow keys, Home/End, and preserve entered values. Tabs
with errors are labelled; validation selects and focuses the first affected
field, including server-reported fields in a hidden tab. Error codes are
translated rather than showing raw server messages. Unknown field paths remain
general errors. Interface-language changes do not reset the draft.

Save prevents duplicate submissions, disables editing while pending, and never
retries automatically. Failure retains the draft. A network/server or malformed
success response can leave the save outcome uncertain: check the list before
retrying, especially when creating a definition. On success the detail cache is
updated, the list invalidated, and navigation replaces the editor entry with the
saved detail in the active translation language.

Edit uses a fresh, separate query snapshot per visit; focus/reconnect refetches
are disabled so they cannot replace the draft. The backend currently has no
optimistic version check: concurrent editors use last-write-wins. Existing images
are not part of the text update payload. The separate image manager below the
form handles uploads, metadata, ordering, and deletion.

`MarkdownPreview` renders the active translation's explanation/examples with
the same `SafeMarkdown` component as detail. Rendering is deferred while typing.
Raw HTML and unsafe URLs cannot execute, and inline Markdown image requests
remain disabled under the existing gallery policy.

The browser entry point now uses `createBrowserRouter`/`RouterProvider`, keeping
the existing route layout. React Router's [navigation blocker](https://reactrouter.com/how-to/navigation-blocking)
protects dirty forms on Cancel, header links, and browser Back/Forward. A native
modal offers Keep editing or Discard and leave; discarding is disabled during
save. Reload/close uses the browser's own `beforeunload` warning, subject to
browser restrictions (not a guaranteed recovery mechanism, especially on mobile).
Drafts are not persisted and are lost if navigation is confirmed or the browser
is terminated. A successful save bypasses the warning. Clean forms navigate
normally. Editor tests must use a data router such as `createMemoryRouter`.

## Markdown texts

Definitions, MD runner files and history articles share `SafeMarkdown` for
reading and `RichTextEditor` for writing.

- Pipe tables render as tables and survive editing.
- The editor's **Image** button uploads a JPEG, PNG or WebP to
  `/api/inline-images` and inserts it. Only images from that store load. An
  image address on another server stays text, in the reader and in the editor.
- An image takes 45 % of the text width, so two fit on a line. A click shows it
  on the whole screen.
- The editor toolbar is a centred pill, rounded like the header dock, that
  sticks 10 px below it. `AppLayout` measures the dock and publishes its lower edge as
  `--dock-bottom`.
- Every heading gets an anchor from its text, in the GitHub form
  (`## 2. All spells` becomes `#2-all-spells`), so a table of contents inside a
  text can link to it.

## MD runner

The third tab stores Markdown files in the database through `/api/md-files`.

- **Files** (`/md-runner`): a searchable table. **Upload files** stores several
  `.md`, `.markdown` or `.txt` files at once, each under its file name without
  the extension. A file longer than 300,000 characters is refused and named in
  the result.
- **Reader** (`/md-runner/:id`): renders the file with the same `SafeMarkdown`
  component as a definition.
- **Editor** (`/md-runner/new`, `/md-runner/:id/edit`): a name and the visual
  editor of the definition form. The editor keeps tables and drops raw HTML
  when the file is saved.

Reading needs a signed-in account. Uploading, editing and deleting need the
`ADMIN` role, as for definitions.

## History

The fourth tab stores articles through `/api/history-articles`. An article has
a title, an info text and a description in English, German and Russian. The
title is required in every language.

- **Articles** (`/history`): a table with a language switch and a title search.
- **Article** (`/history/:id`): the title band with the info text, and the
  description in its own card when it has one.
- **Editor** (`/history/new`, `/history/:id/edit`): language tabs and three
  cards, built from the same parts as the definition form.

Reading needs a signed-in account. Creating, editing and deleting need the
admin role.

## Art

The fifth tab stores pictures through `/api/art-pictures`. A picture has a
name, an artist and additional info in English, German and Russian, plus a
year and one image shared by all languages.

- **Pictures** (`/art`): a table with name, artist and year. A click on a
  column heading sorts by it, a second click reverses the order. The year is
  free text and sorts by its first number.
- **Picture** (`/art/:id`): main info, the image, which opens on the whole
  screen, and the additional info when there is one.
- **Editor** (`/art/new`, `/art/:id/edit`): three cards for main info, picture
  and additional info. The image uploads to `/api/inline-images` as soon as it
  is chosen, and the picture stores its name.

Reading needs a signed-in account. Creating, editing and deleting need the
admin role.

## BeerJoy

The sixth tab stores beers through `/api/beers`. A beer has a brand, a
strength, a sugar-free flag, a rating from 0 to 10 and up to five images shared
by all languages, plus a name, sort, kind, country of origin and brewing
country in English, German and Russian.

- **Beers** (`/beerjoy`): cards three wide and four high, in alphabetical
  order. The cover image fills the card and carries the brand and name, the
  rating and the edit and delete buttons. The whole card opens the beer.
- **Beer** (`/beerjoy/:id`): all images, each of which opens on the whole
  screen, and the data as tiles with a coloured label and a bold value.
- **Editor** (`/beerjoy/new`, `/beerjoy/:id/edit`): one card for the images and
  one for the data. An image uploads to `/api/inline-images` as soon as it is
  chosen. The first image is the cover, and any other image can take its place.

Reading needs a signed-in account. Creating, editing and deleting need the
admin role.

## English

The English tab stores words and phrases with their Russian translation through
`/api/english-words`.

- **Overview** (`/english`): a link with a count for the fresh words, for each
  letter and for the phrases, and the way to the learning cards.
- **Letter** (`/english/A`, `/english/phrases`): a table with search and
  sorting. Admins add, edit and delete entries in a dialog. The star marks an
  entry as fresh. A new entry starts with it.
- **Fresh words** (`/english/fresh`): every entry with a star, words and
  phrases together. An entry leaves the list when its star is taken away. New
  entries are added on the page of their letter.
- **Learning cards** (`/english/learn`): choose what a card shows first (word,
  translation or synonyms) and which entries to use (all words, fresh ones or
  phrases). A click shows the whole entry, the next click the next card. The
  order is random, and the deck starts over until you stop. A synonym hint uses
  only words that have synonyms.

## Choosing the part of an image

Every place that takes an image first opens a dialog that asks which part to
show: the gallery and the text editor of a definition, History and MD runner
texts, the Art picture and the BeerJoy images. A drag on the image marks the
part, and the mark moves and resizes with the mouse, touch and the arrow keys.
Without a mark the file is uploaded unchanged. With one, the browser cuts the
part out in the image's own resolution and type and uploads that. A beer image
starts with a mark three wide and four high, the shape of its card.

`CropProvider` in `App` shows the dialog, and a form asks through
`useCropImage`. The dialog uses `react-image-crop`. A file the browser cannot
display passes on unchanged, so the form that asked reports it as before.

## Managing images

Save a new definition first, then open Edit to manage its shared images.
Image operations save immediately, independently of the translated text form:
cancelling text edits does not undo successful image changes.

Choose a JPEG, PNG, or WebP file up to 10 MiB and review its local preview.
Empty, unsupported, oversized, and undecodable files are rejected before upload;
the backend remains authoritative for file signatures and configured limits.
Alt text accepts at most 500 UTF-16 code units. Display positions are unique
integers from 0 through 2147483647; smaller numbers appear first. Gaps are allowed.
To swap occupied positions, first move one image to an unused position.
Save each image's metadata explicitly; deletion requires confirmation.

Upload progress reports bytes sent, then waits for the server's success response.
Pending operations disable competing image/text saves. Selected files and changed
metadata participate in the unsaved-navigation warning. Finish or discard image
drafts before saving text. Discard only clears local drafts; Refresh images reads
the server gallery without replacing unsaved text. After an uncertain network or
server failure, discard image drafts and refresh before deciding whether to retry:
the server may have completed the operation. Writes are never automatically retried.

## API client

`src/api/elements.ts` provides `createElementsApi()` for list, detail, create,
update, delete, image upload, image metadata update, image deletion, and image
URLs. It performs no request until a method is called. List/detail queries and
the delete mutation in `src/features/elements/` use it with TanStack Query.

The default `VITE_API_BASE_URL` is `/api`. Vite's local `/api` proxy forwards
requests to Spring at `http://127.0.0.1:8080`, without rewriting the path.
Start the backend using the existing project setup when testing live requests.
The browser tests and unit tests still do not require a running backend.

To override the public API base, create `frontend/.env.local` using
`.env.example` as a reference and restart Vite (or rebuild production output).
Include the API prefix, for example `/api` or `https://api.example.com/api`.
Trailing slashes are normalized. Credentials, queries, fragments, and
non-HTTP(S) URLs are rejected. `VITE_` settings are visible in the browser:
never put passwords, tokens, or other secrets there.

An absolute cross-origin API URL requires backend CORS configuration, which
this group does not add. The Vite proxy is for local development/preview;
a production host must route `/api` separately from the frontend SPA fallback.
See [Vite environment variables](https://vite.dev/guide/env-and-mode.html) and
[proxy options](https://vite.dev/config/server-options#server-proxy).

Responses are checked with Zod against the backend DTO shapes. Language codes
are `EN`, `DE`, and `RU`; dates and IDs stay strings. Missing title translations
remain missing (no invented fallback). Optional examples and image alt text
can be null. Request types do not replace backend validation or future form
validation; creates/updates must contain all three translations.

`ApiError` exposes `status`, `code`, and `fieldErrors` (an array of field/message
pairs, retaining backend paths such as `translations[0].title`). HTTP status
comes from the response, not the error body. Network failures use a null status
and `network_error`; malformed success bodies use `invalid_response`. Non-JSON
HTTP errors get a safe fallback rather than exposing raw proxy HTML. Abort
signals are supported and cancellation is rethrown unchanged. The transport
does not retry writes automatically. Future UI code should translate error
codes and render messages as text, never HTML.

Uploads send `file`, optional `altText`, and optional `displayOrder` in FormData.
The browser supplies the multipart boundary. Image metadata updates require
an explicit `altText` (string or null), because the backend replaces it even
when only display order changes. Use `imageUrl(id)` for image display; it shares
the same API base as JSON requests.

Passing an upload-progress callback selects XMLHttpRequest with a 120-second
timeout, AbortSignal support, and the same response validation/error mapping as
the fetch transport. Without a callback, uploads use the existing fetch path.

API tests use MSW with Node's native Fetch/File/FormData implementations;
UI tests use jsdom. The transport suite checks methods, payloads, null values,
204 responses, uploads, validation/404/conflict errors, malformed bodies,
network failures, cancellation, and base URLs. These are mocked contract tests,
not a live backend integration test.

## Navigation

Routes: `/`, `/it-definitions`, `/it-definitions/new`, `/it-definitions/:id`,
`/it-definitions/:id/edit`, `/settings`, and a not-found page for other
paths. Old `/elements/...` links redirect to the same page under
`/it-definitions`. Open a definition from the list to get its real ID.
`/it-definitions/example-id` is not a seeded record and will show an API error.
The list, detail, create, and edit routes are connected.
Use the language icon in the header to switch between English, German, and
Russian. The moon icon next to it switches dark mode, and the choice is stored
in the browser. Navigation, forms, page titles, and accessibility
labels follow the selected interface language.

## Interface and content languages

`src/i18n/messages.ts` is the typed interface-message catalogue. Every locale
must contain the same message keys. `useI18n()` exposes the current language,
its messages, and the language setter. No translation dependency is needed.

The preference is stored under `it-useful.ui-language` in localStorage for the
current browser origin. English is the default; invalid or inaccessible storage
also falls back to English. If saving is blocked, switching still works until
reload. Other open tabs pick up the saved setting on reload. Changing between
localhost and 127.0.0.1 uses a different storage origin.

The document's `lang` and title update with the interface. Switching language
keeps focus on the selector; navigating to another route focuses its heading.
The language names remain in their native spelling.

Interface messages are not definition translations. Definition translations
remain backend data in PostgreSQL, with `EN`/`DE`/`RU` API codes; the interface
uses `en`/`de`/`ru`. The table annotates titles with their content language.
No definition data or content-language preference is written by the interface
selector. The list's content selector only changes the URL/display, not records.

`localizeApiError(error, language)` maps API codes to interface messages without
changing the original error. Unknown errors use a translated fallback. Validation
field paths are preserved with a generic translated field prompt; detailed form
constraints will receive their own messages when the editor is implemented.
The list, detail, editor, and deletion dialog use this helper. Render these
messages as text and handle cancellation separately.

The shell includes active navigation, a keyboard skip link, page titles, and
heading focus after client-side navigation. The main navigation has the tabs
Dashboard and IT definitions. Settings opens from the gear icon in the header.
See [source structure](src/README.md)
for folder ownership and state-management conventions.

Vite supports direct links and refresh locally. A future production host must
serve `index.html` for frontend routes while excluding API and asset requests
from that fallback. Deployment configuration is outside this group.

## Testing

The separate full-stack suite uses the actual Spring API and disposable PostgreSQL.
Run `./scripts/test-full-stack.sh` from the repository root; see
[testing instructions](../docs/TESTING.md) for prerequisites, isolation and cleanup.
The `npm run test:e2e` command below remains the fast mocked browser suite.

See the [accessibility and responsive review](../docs/UX_REVIEW.md) for the
three-language viewport matrix, keyboard checks, findings, and remaining manual
release checks. Run its focused regression with
`npx playwright test e2e/ux-quality.spec.ts`.

Install the Playwright Chromium browser once inside WSL:

```bash
npx playwright install chromium
npm run check
npm run test:e2e
```

If Playwright reports missing Linux system libraries, install them with
`npx playwright install-deps chromium` (this can require sudo).
Browser downloads require internet access.

Unit tests use jsdom, Testing Library, and user-event. MSW mocks only
test requests and rejects unhandled HTTP requests; it does not run in the app.
Unit tests verify page content, route matching, URL encoding, and interaction/HTTP tools.
The shared test server defaults the local list GET to an empty catalogue and
detail GETs to a test fixture; other unexpected requests still fail. Unit tests explicitly use the localhost
origin so relative API URLs match the mocks.

Playwright launches its own server on loopback port 4174 and stops it afterwards.
It refuses to reuse an existing server to avoid testing an unrelated app.
Stop another process using that port before running the test.
Browser tests check the three languages, direct links, refresh, history,
keyboard navigation, browser errors, and axe-core accessibility violations.
List tests intercept API traffic with test-only records and exercise filtering,
sorting, language independence, loading/empty/error states, safe deletion,
duplicate-submit prevention, focus restoration, and cache refresh. No real
records are deleted by these tests, and they do not replace live backend testing.
Detail tests cover translations, preserved navigation, loading/retry/404,
cached content after refresh failure, incomplete content, image order/retry,
safe Markdown, code overflow, and Russian mobile accessibility. Unit tests
also check Markdown HTML/script and unsafe-URL rejection.
Editor tests cover schema boundaries and backend field mapping, required fields,
hidden-tab errors, create/update requests, cached detail/list refresh, duplicate
submission prevention, failed-save drafts, unsaved navigation/reload warnings,
safe preview, and Russian mobile accessibility. All browser API writes are
intercepted test traffic, not a full-stack persistence test.
Image tests cover multipart uploads,
previews and validation, metadata ordering, confirmed deletion, duplicate requests,
pending-state guards, failure recovery, localized draft protection, and narrow-screen
accessibility. These use intercepted API responses, not live stored images.
Automated accessibility checks do not replace manual
keyboard and assistive-technology testing.
HTML reports and failure traces are generated locally and ignored by Git.

Tailwind uses its Vite plugin and CSS-first theme in `src/index.css`.
The theme provides neutral surfaces, high-contrast text, blue accents,
system fonts (including Cyrillic fallback), and visible keyboard focus.
No external font or image requests are required.
