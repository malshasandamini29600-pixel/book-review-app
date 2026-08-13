# Smoke Test Suite

Run after a local deployment and before deeper testing:

1. `GET /health` returns `200 {"status":"healthy"}`.
2. `GET /api/books` returns 200 and a JSON array.
3. Browser home page displays “Explore the shelf” and at least one book card.
4. Register a unique synthetic user, log in, and receive JWT.
5. Authenticated user creates then deletes a disposable review.
6. Run `npm run check` in backend and frontend lint/build.

Status at assessment: **Blocked** for runtime steps because neither `backend/node_modules` nor `frontend/node_modules` is installed, no `.env` database configuration exists, and Docker was not available. Static syntax checks are recorded in the execution report.
