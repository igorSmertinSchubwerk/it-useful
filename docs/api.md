# REST API contract

The Spring backend exposes JSON endpoints under `/api`. Development examples
below assume `http://127.0.0.1:8080`; the container frontend uses the same paths
through its same-origin `/api` proxy. There is no authentication in the local MVP.

## Server-profile authentication contract

The `server` profile requires an account for every API request
([`PUBLIC_ACCOUNTS_SPEC.md`](PUBLIC_ACCOUNTS_SPEC.md)). It is not enabled by the
local Compose workflow.

- `GET /api/session/csrf` is open to anonymous browsers and returns the CSRF
  header name and token for the sign-in request.
- `POST /api/session/login` takes the form fields `email` and `password` and the
  CSRF header. Success returns `204 No Content` and a new session id. Every
  failure returns `401` with code `sign_in_failed` and the same detail, whether
  the email address is unknown, the password is wrong, or the account is locked
  or disabled. Five failures within 15 minutes lock the account for 15 minutes.
- `GET /api/session` returns `email`, `role` (`USER` or `ADMIN`), `status`
  (`ACCEPTED`, `CONFIRMED`, or `DISABLED`), and a fresh CSRF header/token pair.
- Confirmed `USER` and `ADMIN` accounts may read with `GET`. Every other method
  on `/api/**`, and every `/api/admin/**` route, requires `ADMIN`. An accepted
  account can sign in but receives `403` for content.
- Send the CSRF token in the named header for every `POST`, `PUT`, `PATCH`,
  `DELETE`, and logout request. `POST /logout` invalidates the session and
  returns `204 No Content`.
- An anonymous API request returns `401` with code `authentication_required`.
  A signed-in account without the required role returns `403` with code
  `forbidden`. A missing or invalid CSRF token returns `403` with code
  `csrf_invalid`.
- `POST /api/admin/invitations` takes `{"email", "role"}` and returns `201` with
  `id`, `email`, `role`, `expiresAt`, the one-time `link`, and `emailSent`. The
  token sits in the link's fragment, is never stored, and cannot be shown again.
  `emailSent` is `true` only when SMTP is configured and the mail server accepted
  the email.
  `DELETE /api/admin/invitations/{id}` revokes an invitation.
- `POST /api/invitations/accept` is open to anonymous browsers and takes
  `{"token", "password"}` with the CSRF header. It returns `204` and creates an
  `ACCEPTED` account. A rejected password returns `400 password_rejected` with
  `violation` set to `TOO_SHORT`, `TOO_LONG`, `MATCHES_EMAIL`, or `TOO_COMMON`.
- An `ACCEPTED` account receives `403 confirmation_pending` for content.
  `GET /api/admin/accounts` lists accounts, and
  `POST /api/admin/accounts/{id}/confirm` confirms an accepted one. The new role
  applies to sessions that are already open.
- `POST /api/session/password` takes `{"currentPassword", "newPassword"}` from any
  signed-in account. It keeps the current session under a new id and ends every
  other session of the account. A wrong current password returns
  `400 current_password_incorrect`.
- Admins manage accounts with `PUT /api/admin/accounts/{id}/role` (`{"role"}`),
  `POST /api/admin/accounts/{id}/disable` and `/enable`, and
  `POST /api/admin/accounts/{id}/password-resets`, which returns a one-time
  `link` valid for 24 hours and `emailSent`. Disabling ends the account's sessions. The last
  confirmed admin cannot be disabled or demoted (`409 last_admin`).
  `GET /api/admin/invitations` lists open invitations without their links.
- `POST /api/password-resets/complete` is open to anonymous browsers and takes
  `{"token", "password"}` with the CSRF header. It sets the password, ends every
  session of the account, and lifts a lockout.
- The server session cookie is named `IT_USEFUL_SESSION`, ends after 60 idle
  minutes, and is configured as `Secure`, `HttpOnly`, and `SameSite=Lax`.
- A sign-in with `remember-me=on` also sets `IT_USEFUL_REMEMBER_ME`, with the
  same flags, for 30 days. It signs the browser in again after the session
  ends, also across restarts. The database stores only a SHA-256 hash of its
  token. Sign-out ends the account's 30-day sign-ins on every browser. A
  password change or reset and disabling the account end them too.

Swagger and OpenAPI are disabled in the server profile. Actuator health is the
only unauthenticated operational route and must remain inside the private backend
network; the later server topology must not proxy it.

## Common rules

- Resource identifiers are UUID strings.
- Timestamps are UTC ISO 8601 strings.
- JSON requests must use `Content-Type: application/json`.
- Unknown JSON properties are rejected.
- Create and update replace the complete definition text and require exactly one
  `EN`, one `DE`, and one `RU` translation.
- The API does not use `Accept-Language` and does not choose a fallback language.
  Clients select a translation from the returned language codes.
- Examples and explanation content are Markdown strings. Raw HTML is not part of
  the rendering contract.
- The element list is ordered by slug. It is not paginated in the local MVP.

## Element representation

A complete element response has this shape:

```json
{
  "id": "3d6ba55b-7cb0-4f22-92ad-eaa111cbbf76",
  "slug": "api",
  "translations": [
    {
      "languageCode": "EN",
      "title": "API",
      "content": "An **application programming interface**...",
      "examples": "A weather service can expose a REST API."
    },
    {
      "languageCode": "DE",
      "title": "API",
      "content": "Eine **Programmierschnittstelle**...",
      "examples": null
    },
    {
      "languageCode": "RU",
      "title": "API",
      "content": "**Программный интерфейс**...",
      "examples": null
    }
  ],
  "images": [],
  "createdAt": "2026-09-07T10:00:00Z",
  "updatedAt": "2026-09-07T10:00:00Z"
}
```

`slug` is 1–160 ASCII letters or numbers separated by single hyphens. The server
trims and lowercases it, and uniqueness is case-insensitive. Each title is
required and at most 255 UTF-16 code units. `content` is required and at most
50,000 UTF-16 code units. `examples` is optional and at most 50,000 UTF-16 code
units.

## Element endpoints

### List elements

`GET /api/elements` returns `200 OK` and a JSON array:

```json
[
  {
    "id": "3d6ba55b-7cb0-4f22-92ad-eaa111cbbf76",
    "slug": "api",
    "titles": {
      "EN": "API",
      "DE": "API",
      "RU": "API"
    },
    "updatedAt": "2026-09-07T10:00:00Z"
  }
]
```

### Read an element

`GET /api/elements/{id}` returns `200 OK` with the complete element response, or
`404` with code `element_not_found`.

### Create an element

`POST /api/elements` accepts the complete write request:

```json
{
  "slug": "load-balancer",
  "translations": [
    {
      "languageCode": "EN",
      "title": "Load balancer",
      "content": "Distributes requests across servers.",
      "examples": "Nginx can act as a load balancer."
    },
    {
      "languageCode": "DE",
      "title": "Lastverteiler",
      "content": "Verteilt Anfragen auf mehrere Server.",
      "examples": null
    },
    {
      "languageCode": "RU",
      "title": "Балансировщик нагрузки",
      "content": "Распределяет запросы между серверами.",
      "examples": null
    }
  ]
}
```

Success returns `201 Created`, a `Location` header ending in the new UUID, and
the complete element response. A case-insensitive slug collision returns `409`
with code `duplicate_slug`.

### Replace an element

`PUT /api/elements/{id}` accepts the same complete write request. It replaces the
slug and all three translations but does not change images. Success returns
`200 OK` with the complete element response.

There is no optimistic version field. Concurrent updates are last-write-wins.

### Delete an element

`DELETE /api/elements/{id}` returns `204 No Content`. It permanently deletes the
definition, translations, image metadata, and stored image files.

## Image endpoints

Images belong to an element but are shared across its translations. Their
metadata is returned in ascending `displayOrder`:

```json
{
  "id": "bd577664-87d6-41ec-a7c5-2e2aad6f19a5",
  "fileName": "diagram.png",
  "contentType": "image/png",
  "altText": "Request flow diagram",
  "displayOrder": 0,
  "createdAt": "2026-09-07T10:05:00Z"
}
```

`fileName` is display metadata. Internal storage paths are never returned.

### Upload an image

`POST /api/elements/{elementId}/images` uses `multipart/form-data` with:

| Part | Required | Contract |
| --- | --- | --- |
| `file` | yes | JPEG, PNG, or WebP with a matching signature; 10 MiB maximum by default |
| `altText` | no | Text up to 500 UTF-16 code units |
| `displayOrder` | no | Unique nonnegative integer for this element |

When `displayOrder` is omitted, the server uses the next position after the
current maximum. Success returns `201 Created`, the image metadata, and a
`Location` header for `/api/images/{id}`. Duplicate order returns `409` with
code `duplicate_image_order`. An element holds at most 5 images. One more
returns `409` with code `image_limit_reached`, and no file is stored.

### Read image bytes

`GET /api/images/{imageId}` returns `200 OK`, the stored image media type, and an
inline `Content-Disposition`. Missing metadata or storage returns an error.

### Update image metadata

`PATCH /api/images/{imageId}` accepts:

```json
{
  "altText": "Updated request flow diagram",
  "displayOrder": 1
}
```

`altText` may be `null` to clear it. The server treats an omitted `altText` as
`null`, so clients that only change order must resend the current alternative
text if they want to preserve it. `displayOrder` may be omitted to keep its
current value. Success returns `200 OK` with updated metadata.

### Delete an image

`DELETE /api/images/{imageId}` returns `204 No Content` and permanently removes
both the metadata and stored file.

## Markdown file endpoints

The MD runner stores plain Markdown files. A file has an `id`, a `name` of 1–255
characters, a `content` of at most 300,000 characters that may be empty, and
`createdAt` and `updatedAt`. Names are not unique.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/md-files` | – | `200` with `id`, `name` and `updatedAt` per file, ordered by name. The content is left out. |
| `GET /api/md-files/{id}` | – | `200` with the complete file |
| `POST /api/md-files` | `{ "name", "content" }` | `201` with the file and a `Location` header |
| `PUT /api/md-files/{id}` | `{ "name", "content" }` | `200` with the file |
| `DELETE /api/md-files/{id}` | – | `204` |

An unknown `id` answers `404` with code `md_file_not_found`.

## History article endpoints

A history article has an `id`, `createdAt`, `updatedAt` and exactly one
translation for each of `EN`, `DE` and `RU`. A translation has a `title` of
1–255 characters and the Markdown texts `info` and `description`, each optional
and at most 50,000 characters. A blank text is stored and returned as `null`.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/history-articles` | – | `200` with `id`, `titles` by language and `updatedAt` per article. The texts are left out. |
| `GET /api/history-articles/{id}` | – | `200` with the complete article, translations ordered `EN`, `DE`, `RU` |
| `POST /api/history-articles` | `{ "translations": [{ "languageCode", "title", "info", "description" }] }` | `201` with the article and a `Location` header |
| `PUT /api/history-articles/{id}` | as `POST` | `200` with the article |
| `DELETE /api/history-articles/{id}` | – | `204` |

An unknown `id` answers `404` with code `history_article_not_found`.

Migration `V14` imports three articles, about ancient Rome, Greece and Egypt.

## Art picture endpoints

An art picture has an `id`, `createdAt`, `updatedAt`, a `year`, an `imageName`
and exactly one translation for each of `EN`, `DE` and `RU`.

- `year` is free text of 1–50 characters, for example `c. 1503`.
- `imageName` is the `name` that `POST /api/inline-images` returned. The image
  is read through `GET /api/inline-images/{name}`.
- A translation has a `name` and an `artist` of 1–255 characters each and the
  optional Markdown text `info` of at most 50,000 characters. A blank `info`
  is stored and returned as `null`.
- A translation may also name the `museum` (at most 255 characters) and the
  `artistCountry` (at most 100). Blank values are stored as `null` and left
  out of the response.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/art-pictures` | – | `200` with `id`, `names`, `artists` and `museums` by language, `year`, `imageName` and `updatedAt` per picture |
| `GET /api/art-pictures/{id}` | – | `200` with the complete picture, translations ordered `EN`, `DE`, `RU` |
| `POST /api/art-pictures` | `{ "year", "imageName", "translations": [{ "languageCode", "name", "artist", "info", "museum", "artistCountry" }] }` | `201` with the picture and a `Location` header |
| `PUT /api/art-pictures/{id}` | as `POST` | `200` with the picture |
| `DELETE /api/art-pictures/{id}` | – | `204`. The image file stays in the upload store. |

An unknown `id` answers `404` with code `art_picture_not_found`. An `imageName`
that was never uploaded answers `404` with code `image_not_found`.

Migration `V15` imports ten famous pictures. Their images ship inside the
application under `art-catalog/images`, and every start copies the ones the
upload store does not hold yet. `art-catalog/CREDITS.md` names the source of
each image. Migration `V18` adds their museum and the country of their artist.

## Beer endpoints

A beer has an `id`, `createdAt`, `updatedAt`, a `brand`, a `strength`, a
`sugarFree` flag, a `rating`, up to five `imageNames` and exactly one
translation for each of `EN`, `DE` and `RU`.

- `brand` is text of 1–100 characters.
- `strength` is the alcohol content in percent, from 0 to 100, and `rating`
  goes from 0 to 10. Both take one decimal place.
- `imageNames` holds names that `POST /api/inline-images` returned. The first
  one is the cover. The list may be empty.
- A translation has a `sort`, a `kind`, an `origin` and a `brewed` country of
  1–100 characters each and an optional `name` of at most 255 characters. A
  blank `name` is stored and returned as `null`.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/beers` | – | `200` with `id`, `brand`, `names`, `origins` and `kinds` by language, `strength`, `rating`, `updatedAt` and the cover as `imageName` per beer. A beer without images has no `imageName`. |
| `GET /api/beers/{id}` | – | `200` with the complete beer, translations ordered `EN`, `DE`, `RU` |
| `POST /api/beers` | `{ "brand", "strength", "sugarFree", "rating", "imageNames", "translations": [{ "languageCode", "name", "sort", "kind", "origin", "brewed" }] }` | `201` with the beer and a `Location` header |
| `PUT /api/beers/{id}` | as `POST` | `200` with the beer |
| `DELETE /api/beers/{id}` | – | `204`. The image files stay in the upload store. |

An unknown `id` answers `404` with code `beer_not_found`. An image name that
was never uploaded answers `404` with code `image_not_found`.

Migration `V12` imports 48 beers. Their photos ship inside the application
under `beer-catalog/images`, and every start copies the ones the upload store
does not hold yet. `beer-catalog/CREDITS.md` names the author and licence of
each photo.

## Plant endpoints

A plant has an `id`, `createdAt`, `updatedAt`, a unique `number` from 1 to
9999, an optional `latinName` of at most 255 characters, up to five
`imageNames` (the first one is the cover) and exactly one translation for each
of `EN`, `DE` and `RU`. A translation has a `name` of 1–255 characters and the
optional Markdown texts `passport` and `care` of at most 50,000 characters
each.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/plants` | – | `200` with `id`, `number`, `names` by language, `latinName`, the cover as `imageName` and `updatedAt` per plant, ordered by number |
| `GET /api/plants/{id}` | – | `200` with the complete plant, translations ordered `EN`, `DE`, `RU` |
| `POST /api/plants` | `{ "number", "latinName", "imageNames", "translations": [{ "languageCode", "name", "passport", "care" }] }` | `201` with the plant and a `Location` header |
| `PUT /api/plants/{id}` | as `POST` | `200` with the plant |
| `DELETE /api/plants/{id}` | – | `204`. Its calendar entries are deleted with it. |
| `POST /api/plants/{id}/care-entries` | `{ "kind", "dueOn", "doneOn" }` | `201` with the new calendar entry |
| `GET /api/plant-care-entries` | – | `200` with every calendar entry by `dueOn` and plant number: `id`, `plantId`, `plantNumber`, `plantNames`, `dueOn`, `kind`, `doneOn` and `texts` by language (`location`, `action`, `precaution`, `note`) |
| `PUT /api/plant-care-entries/{id}/done` | `{ "doneOn" }`, a day or `null` | `200` with the entry |

`kind` is `CHECK`, `WATER`, `SKIP`, `VISUAL` or `REPOT`. An entry counts as
done once it has a `doneOn` day. Days are written as `2026-12-03`.

An unknown plant answers `404` with code `plant_not_found`, an unknown entry
with `plant_care_entry_not_found`. A `number` that another plant has answers
`409` with code `plant_number_taken`.

Migration `V17` imports the 22 plants of the passports from 22.11.2026 with two
photos each, and their care calendar of 146 entries until 30.12.2026. The
photos ship under `plant-catalog/images` and are copied to the upload store at
start, as the beer photos are.

## English word endpoints

An entry has an `id`, `updatedAt`, a `chapter` (a letter from `A` to `Z`, or
`PHRASES`), a `word` of 1–255 characters, its Russian `translation` of 1–1,000
characters, the optional texts `synonyms` and `transcription` of at most 255
characters each, and the mark `fresh`.

| Method and path | Body | Success |
| --- | --- | --- |
| `GET /api/english-words/chapters` | – | `200` with `chapter` and `count` per chapter that has entries |
| `GET /api/english-words` | – | `200` with the entries by word. `?chapter=A` limits them to a chapter, `?fresh=true` to the fresh ones. |
| `POST /api/english-words` | `{ "chapter", "word", "synonyms", "transcription", "translation" }` | `201` with the entry and a `Location` header. A new entry is fresh. |
| `PUT /api/english-words/{id}` | as `POST` | `200` with the entry. The `fresh` mark stays. |
| `PUT /api/english-words/{id}/fresh` | `{ "fresh" }` | `200` with the entry |
| `DELETE /api/english-words/{id}` | – | `204` |

An unknown entry answers `404` with code `english_word_not_found`.

Migration `V20` imports 5,625 words and 300 phrases. 177 of them start as fresh.

## Inline image endpoints

Images placed inside a Markdown text, in a definition or an MD runner file. The
text refers to an image as `![alt](/api/inline-images/{name})`. No database
record links the two, so deleting a text leaves its images in the upload store.

| Method and path | Body | Success |
| --- | --- | --- |
| `POST /api/inline-images` | multipart field `file`: JPEG, PNG or WebP, up to 10 MiB | `201` with `{ "name" }`, a UUID with the file extension |
| `GET /api/inline-images/{name}` | – | `200` with the image bytes |

An invalid file answers `400 invalid_image`, an unknown name `404
image_not_found`.

## Error format

API errors use `application/problem+json`. Every problem has a stable `code` and
request `instance`; validation problems also have field-level `errors`:

```json
{
  "type": "about:blank",
  "title": "Bad Request",
  "status": 400,
  "detail": "Validation failed",
  "instance": "/api/elements",
  "code": "validation_failed",
  "timestamp": "2026-09-07T10:10:00Z",
  "errors": [
    {
      "field": "slug",
      "message": "must contain only letters, numbers, and single hyphens"
    }
  ]
}
```

Stable codes currently include:

| Status | Code | Meaning |
| --- | --- | --- |
| 400 | `validation_failed` | A validated field or parameter is invalid |
| 400 | `malformed_request` | JSON, multipart data, a UUID, or a required part is malformed |
| 400 | `invalid_image` | Image type, content, name, or signature is invalid |
| 401 | `authentication_required` | The server profile requires a signed-in account |
| 401 | `sign_in_failed` | The email address, password, or account state did not allow sign-in |
| 400 | `invitation_invalid` | The invitation link is unknown, used, revoked, or expired |
| 400 | `password_rejected` | The password breaks a rule named in `violation` |
| 400 | `current_password_incorrect` | The current password does not match |
| 400 | `reset_invalid` | The reset link is unknown, used, replaced, or expired |
| 403 | `forbidden` | The signed-in account does not have the required role |
| 403 | `confirmation_pending` | An admin has not confirmed the account yet |
| 403 | `csrf_invalid` | A state-changing server request lacks a valid CSRF token |
| 404 | `route_not_found` | No API route matches the path |
| 404 | `account_not_found` | The account UUID does not exist |
| 404 | `invitation_not_found` | The invitation UUID does not exist |
| 409 | `account_exists` | An account with the invited email address exists |
| 409 | `account_not_pending` | Only an accepted account can be confirmed |
| 409 | `account_not_disabled` | Only a disabled account can be enabled |
| 409 | `last_admin` | The last confirmed admin cannot be disabled or demoted |
| 404 | `element_not_found` | The element UUID does not exist |
| 404 | `md_file_not_found` | The Markdown file UUID does not exist |
| 404 | `history_article_not_found` | The history article UUID does not exist |
| 404 | `art_picture_not_found` | The art picture UUID does not exist |
| 404 | `beer_not_found` | The beer UUID does not exist |
| 404 | `image_not_found` | The image UUID does not exist |
| 409 | `duplicate_slug` | Another element has the slug |
| 409 | `duplicate_image_order` | The element already has an image at that order |
| 409 | `image_limit_reached` | The element already has 5 images |
| 409 | `data_conflict` | A database constraint rejected the request |
| 413 | `upload_too_large` | The multipart upload exceeds the configured limit |
| 500 | `storage_error` | Image storage failed |
| 500 | `internal_error` | An unexpected server failure occurred |

Clients should branch on `code`, not on the human-readable `detail` text.

## OpenAPI

With the backend running in development mode, use:

- Swagger UI: <http://127.0.0.1:8080/swagger-ui.html>
- OpenAPI JSON: <http://127.0.0.1:8080/v3/api-docs>

These endpoints are disabled in the container profile. The handwritten contract
in this document also records client behavior and operational limits that are
not fully represented by generated endpoint schemas.
