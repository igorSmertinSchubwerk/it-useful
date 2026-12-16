# Changelog

This file records user-visible changes and known limitations for each Magpie
release.

## [Unreleased]

### Changed

- Below 1280 pixels the dock folds its section links into the burger menu, so
  seven sections fit on one line above that width.
- A plant page shows passport, care and calendar as accordions, closed until
  opened.
- The tables of IT definitions, MD runner, History and Plants sort by their
  column headings and start in order of title, name or number. The Plants
  table shows its numbers without a heading text.
- The dock has no Dashboard link and the dashboard no visible title. The site
  name leads to the dashboard.
- On phones and tablets the dock stays on top and keeps the section links in a
  burger menu at its right end.
- The text style menu of the editor shows its arrow beside the label and opens
  a rounded list in the section colours.
- The BeerJoy table shows country, kind and strength, and sorts by every
  column.
- The Art table shows the museum and sorts by every column. A picture names
  the country of its artist, for example "Leonardo da Vinci (Italy)".
- The definition form is split into cards with a language switch, a visual
  editor for explanation and examples that still saves Markdown, and a
  two-button dock for Cancel and Save.
- The definition form and its text editor load only when a definition is
  created or edited, which shrinks the first page load.
- The definitions list is laid out as cards, like the form.
- Cancel and Save stay at the bottom of the window while the form scrolls.
- The text editor has a style menu with five heading levels, regrouped buttons,
  and a labelled link button that can also remove a link.
- An import file can be up to 5 MiB.
- The definitions list has one card for toolbar and table. The toolbar holds an
  EN/DE/RU switch, a compact search field, sorting, and icon buttons. It and the
  column headings stay in view while the table scrolls.
- A click anywhere in a list row opens the definition. Edit and Delete are icon
  buttons, and every icon button shows its name on hover.
- The definition view is split into cards. It no longer shows the slug or a
  Refresh button, and it hides the examples and images cards when they are
  empty.
- The slug field is gone. The slug comes from the English title, and a title
  that another definition already uses blocks the save with a warning.

- New definition on the list and Back on the definition view sit in a dock that
  sticks to the bottom of the window, like Cancel and Save on the form.
- Links have no underline. They use the section colour, and titles are bold.
- The definition title sits on a coloured band at the top of its card.
- The Actions column of the list is only as wide as its two buttons.

- The definitions list no longer shows the slug.
- The dashboard has no Settings card. Open IT definitions is a button, and the
  recently changed definitions are plain links.
- The footer stays at the bottom of the window on short pages.

- Edit on the definition view and the MD reader moved into the bottom dock.
- The editor toolbar stays in view below the header dock. Quote shows its name.
- The dashboard shows one card per menu section, now also for the MD runner.
- An MD runner file can hold 300,000 characters instead of 50,000.
- The application is called Magpie instead of IT Useful, in the menu, the
  browser title, the texts and the emails. Technical names such as the
  database and the session cookie keep their old form.
- The sign-in, invitation and password reset pages use the dashboard colours.
- The dashboard shows one low row per section: a stripe in the section
  colour, the name and count, the latest entries as small chips, and an Open
  button in the section colour.
- New section colours: graphite for the dashboard, blue for IT definitions,
  dark red for History, saffron terracotta for Art and gold for BeerJoy. The MD
  runner keeps its teal.
- The editor toolbar is a centred panel, rounded like the top menu.
- Settings has no General card. The interface language is chosen in the top
  menu.
- The editor toolbar shows the inline code and code block buttons side by side.
- A beer card is one image, three wide and four high, with name, rating and
  buttons on it. The beer view shows each value in bold under a coloured label.
- The imported beers have new photos, fitted to the card shape.
- The edit and delete buttons of a table fill with colour on hover.
- The action buttons of the bottom panel are outlined, so they no longer look
  like the selected tab of the top menu.

### Added

- A new English section with 5,625 words by letter and 300 phrases, each with
  its Russian translation. Admins add, edit, delete and star entries. Learning
  cards show a word, a translation or synonyms first and the whole entry on a
  click, for all words, the fresh ones or the phrases.
- A page with all fresh English words and phrases, linked above the letters.
  An entry leaves it when its star is taken away.
- Plants: a seventh section in leaf green with the 22 house plants of the
  passports, each with two photos, passport and care in English, German and
  Russian. It switches between gallery and table, a plant page shows its own
  calendar, and the care calendar lists every check and watering by date.
  Entries can be marked done, and a watering can be logged on the day.
- Art and BeerJoy switch between a gallery and a table, and open as a gallery.
  The choice stays in the page link. A gallery card shows the image with the
  name on a light label and the year or rating on a chip. Art pictures are
  4:3, beers 3:4.
- History starts with three articles, about ancient Rome, Greece and Egypt,
  and Art with ten famous pictures, each in English, German and Russian.
- Every image upload first asks which part of the image to show. Without a
  mark the whole image is used. A beer image starts with a mark in the shape
  of its card.
- BeerJoy: a sixth tab with beer cards in English, German and Russian. A beer
  has up to five images, a brand, name, sort, kind, countries, strength,
  sugar-free flag and rating. 48 beers are imported, most of them with a
  freely licensed photo.
- Art: a fifth tab with pictures in English, German and Russian. A picture has
  a name, an artist, a year, one image and additional info. The table shows
  name, artist and year and sorts by each of them.
- History: a fourth tab with articles in English, German and Russian. An
  article has a title, an info text and a description, with a list, a reading
  view and an editor.
- Headings in Markdown texts are link targets, so a table of contents inside a
  text jumps to its heading.
- Tables in Markdown texts render as tables and survive editing.
- Images inside Markdown texts: the editor uploads them, two fit on a line, and
  a click shows one on the whole screen.
- MD runner: a third tab that stores Markdown files, with a file list, upload
  of several files, a reader and an editor.
- Upload several definitions: one txt, md, xml or json file creates many
  definitions. Existing titles are skipped and reported.
- A favicon.
- Import of a definition in all three languages from a txt, md, xml or json
  file.
- Up to five images can be chosen for a new definition. They upload after it is
  saved.
- The API refuses a sixth image for a definition with `409 image_limit_reached`.

### Fixed

- Focus returns to the button that opened a dialog when the dialog closes, and
  to the page heading after a delete, in MD runner, History, Art, BeerJoy and
  Plants. It also returns to the file field after an image upload.
- A double click on "Use image" no longer loses the images of a definition that
  were chosen together.
- Saving or uploading in a tab that was open during an update of the server no
  longer fails with "The request could not be completed". The app fetches the
  new security token and repeats the request once.
- Every button of the top menu and the bottom docks shows the hand cursor.
- The header dock no longer shifts sideways between pages with and without a
  scrollbar.

## [0.1.0] - 2026-09-08

- New definition on the list and Back on the definition view sit in a dock that
  sticks to the bottom of the window, like Cancel and Save on the form.
- Links have no underline. They use the section colour, and titles are bold.
- The definition title sits on a coloured band at the top of its card.
- The Actions column of the list is only as wide as its two buttons.

### Added

- A favicon.
- A searchable and sortable definition table with create, edit, detail, and
  delete workflows.
- English, German, and Russian interface text and definition content.
- Definition detail cards with Markdown explanations, examples, and ordered
  image galleries.
- JPEG, PNG, and WebP upload validation, alternative text, image ordering, and
  image deletion.
- A Spring Boot REST API backed by PostgreSQL and versioned Flyway migrations.
- A React and TypeScript frontend styled with Tailwind CSS.
- Docker Compose startup with health checks and persistent database and upload
  volumes.
- Unit, integration, browser, full-stack, container, acceptance, accessibility,
  and tracked-content checks.
- WSL, IntelliJ IDEA, PhpStorm, development, testing, API, data-model, security,
  and release documentation.

### Known limitations

- The application has no authentication or authorization. It is designed for
  one trusted user on a local machine and must not be exposed publicly.
- PostgreSQL data and uploaded images use local Docker volumes. Automated backup,
  restore, and remote object storage are not included.
- English, German, and Russian are the only supported content and interface
  languages.
- Browser automation targets Chromium. Firefox, Safari, native mobile devices,
  browser zoom, screen readers, and OS high-contrast modes still need manual
  release checks.
- The accessibility review is not a WCAG conformance certification.
- Roles, audit history, server-side pagination, CI/CD, and production deployment
  configuration are outside this release.

[0.1.0]: https://github.com/igorSmertinSchubwerk/it-useful/releases/tag/v0.1.0
