import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { elementFixture } from './elementFixture'

// UI tests start with an empty catalogue. Tests override it as needed.
// All other unexpected requests still fail the test.
export const server = setupServer(
  http.get('http://localhost/api/elements', () => HttpResponse.json([])),
  http.get('http://localhost/api/md-files', () => HttpResponse.json([])),
  http.get('http://localhost/api/history-articles', () =>
    HttpResponse.json([]),
  ),
  http.get('http://localhost/api/art-pictures', () => HttpResponse.json([])),
  http.get('http://localhost/api/beers', () => HttpResponse.json([])),
  http.get('http://localhost/api/plants', () => HttpResponse.json([])),
  http.get('http://localhost/api/english-words', () => HttpResponse.json([])),
  http.get('http://localhost/api/english-words/chapters', () =>
    HttpResponse.json([]),
  ),
  http.get('http://localhost/api/plant-care-entries', () =>
    HttpResponse.json([]),
  ),
  http.get('http://localhost/api/elements/:id', ({ params }) =>
    HttpResponse.json({ ...elementFixture, id: params.id }),
  ),
)
