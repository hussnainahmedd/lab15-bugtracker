# Bug Tracker — Lab 15

[![CI](https://github.com/hussnainahmedd/lab15-bugtracker/actions/workflows/ci.yml/badge.svg)](https://github.com/hussnainahmedd/lab15-bugtracker/actions/workflows/ci.yml)

CS-301L Full Stack Web Development Lab 15: REST APIs, React Routing, Agile
and CI/CD. A team reports bugs, filters them, moves them on a sprint board
and resolves them through a tested Express API.

## Run

Terminal 1, API on port 3000:

```bash
cd server
npm install
npm run dev
```

Terminal 2, React on port 5173:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. In development Vite proxies `/api` to the server.
Set `VITE_API_URL` when the API is hosted somewhere else.

Checks:

```bash
cd server && npm test
cd client && npm run lint && npm run build
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard with counts per status |
| `/bugs` | Bug list with URL filters and pagination |
| `/bugs/new` | Report a bug |
| `/bugs/:id` | Bug details |
| `/bugs/:id/edit` | Edit a bug |
| `/board` | Sprint board with burndown progress |
| `*` | 404 page |

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/bugs` | List, filter, search and paginate bugs |
| GET | `/api/bugs/:id` | One bug |
| POST | `/api/bugs` | Create, returns 201 |
| PUT | `/api/bugs/:id` | Replace a bug |
| PATCH | `/api/bugs/:id` | Change selected fields |
| DELETE | `/api/bugs/:id` | Delete, returns 204 |

Full contract and curl examples: [docs/api.md](docs/api.md).
Backlog: [docs/backlog.md](docs/backlog.md).
Sprint report: [docs/sprint-report.md](docs/sprint-report.md).

## Reflection

1. **Why does fetch not reject for 404?** Fetch rejects mainly for network
   failure, not HTTP status. `api.js` checks `res.ok`, reads the JSON error,
   and throws an error carrying `status` and field `errors`.
2. **Params vs search params vs location state?** `/bugs/3` identifies one
   bug; `?status=open&q=login` describes a shareable list view; location
   state remembers the filtered list URL for the back link.
3. **CORS and the proxy?** CORS is the browser rule for cross-origin calls.
   The Vite proxy makes `/api` look same-origin in development, so no CORS
   preflight is needed; the server still allows only localhost:5173.
4. **Race condition and AbortController?** Slow earlier requests can finish
   after newer filter requests and overwrite them. `useFetch` aborts the
   previous request whenever filters change or the page unmounts.
5. **PUT vs PATCH?** PUT replaces the editable bug and validates all fields;
   PATCH changes only sent fields. The board uses PATCH because a move changes
   only `status`.
6. **Scrum roles and sprint goal?** Product Owner orders value, Scrum Master
   protects the process, Developers build the increment. Sprint 1 scope was
   the smallest end-to-end tracker: report, filter, board, docs and CI.
7. **CI, delivery and deployment?** CI tests every change; delivery keeps a
   deployable artifact ready; deployment releases automatically. This
   pipeline implements CI plus a main-only delivery preview job.
8. **Why npm ci?** It installs exactly the lockfile versions and fails if
   package files disagree, so CI is reproducible instead of drifting.
