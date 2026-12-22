# Bug Tracker API

Base URL in development: `http://localhost:3000/api`

| Method | Endpoint | Purpose | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/health` | Health check | 200 | - |
| GET | `/api/bugs` | List bugs; supports `status`, `severity`, `sprint`, `q`, `page`, `limit` | 200 | - |
| GET | `/api/bugs/:id` | One bug | 200 | 404 |
| POST | `/api/bugs` | Create a bug | 201 | 400 |
| PUT | `/api/bugs/:id` | Replace a bug | 200 | 400, 404 |
| PATCH | `/api/bugs/:id` | Change selected fields | 200 | 400, 404 |
| DELETE | `/api/bugs/:id` | Delete a bug | 204 | 404 |

Validation: title 5-100 characters; severity `low`, `medium`, `high` or
`critical`; status `open`, `in-progress` or `resolved`; sprint a whole
number from 1 to 52. Validation errors return
`{ "message": "Validation failed", "errors": { "field": "text" } }`.

## Curl examples

```bash
curl http://localhost:3000/api/health
curl "http://localhost:3000/api/bugs?status=open&severity=critical&q=login"
curl http://localhost:3000/api/bugs/1
curl -X POST http://localhost:3000/api/bugs -H "Content-Type: application/json" -d '{"title":"Chart labels overlap","description":"Labels collide on mobile","severity":"medium","status":"open","assignee":"Sara","sprint":2}'
curl -X PUT http://localhost:3000/api/bugs/1 -H "Content-Type: application/json" -d '{"title":"Login button fixed on Safari","description":"Verified on Safari 17","severity":"critical","status":"resolved","assignee":"Ayesha","sprint":1}'
curl -X PATCH http://localhost:3000/api/bugs/2 -H "Content-Type: application/json" -d '{"status":"resolved"}'
curl -X DELETE http://localhost:3000/api/bugs/2
```
