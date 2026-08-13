# System Understanding

## Purpose and users

Leaf & Letter is a book-review platform for readers. Visitors browse a small library and view book details; registered readers authenticate and publish, edit, or delete only their own reviews. No administrator role or book-management UI is specified.

## Architecture and dependencies

`Next.js 15/React 19` client pages call an `Express 4` REST API through Axios. The API uses Sequelize 6 with MySQL 8, bcryptjs for password hashes, and JWTs for one-hour bearer authentication. Docker Compose defines MySQL, backend, and frontend services. Ansible provisions separate nodes and GitHub Actions provides lint/build checks and an opt-in deployment job.

| Layer | Evidence | Behaviour |
|---|---|---|
| UI | `frontend/src/app`, `components`, `context` | Library, auth forms, book details and review controls |
| API | `backend/src/routes`, `controllers` | User, book, and review REST endpoints |
| Persistence | `backend/src/models` | User, Book, Review tables; relationship constraints are application-enforced rather than defined as Sequelize associations/foreign keys |
| Auth | `authMiddleware.js`, `userController.js` | `Authorization: Bearer <JWT>` checked for review mutation; ownership checked against `review.userId` |

## Main workflows

1. Visitor fetches `GET /api/books`, searches/sorts/filters locally, then opens a book.
2. Registration validates nonblank name/email/password length, hashes the password, and stores a unique normalized email.
3. Login validates credentials and returns a one-hour JWT plus a minimal user object; frontend stores both in localStorage.
4. The detail page fetches the book and its reviews concurrently. An authenticated reader creates, updates, or deletes an owned review.

## Behaviour and validation observed

- `GET /api/books`, `GET /api/books/:id`, `POST /api/books` are public. Book creation authorization is **not specified**.
- Review create/update requires trimmed text and numeric rating 1–5. The model allows `FLOAT` but controller imposes range.
- The UI average is calculated from fetched reviews. With no reviews it falls back to `Book.rating`; stored `Book.rating` is not recalculated on review mutation.
- Routes do not specify malformed JSON behaviour; Express default behaviour applies.
- There are no committed automated application tests, migration files, database associations, or explicit response schemas.

## Important risks

1. Startup seeds two sample users with strings that are not bcrypt hashes. Login for those samples will fail (BUG-001).
2. No foreign-key constraints/associations are declared, so referential integrity depends on controller checks (BUG-002 risk).
3. CORS permits every origin when `ALLOWED_ORIGINS` is absent; safe only when same-origin/reverse-proxy assumptions hold (BUG-003 configuration risk).
4. Docker frontend runs `next dev` and both images use `npm install`, unlike reproducible production builds.
5. JWT in localStorage is exposed to any successful same-origin XSS; HTTP-only cookies are not used.
