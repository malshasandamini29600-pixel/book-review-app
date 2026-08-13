# Defect Report

## BUG-001 — Seeded users cannot authenticate

| Field | Detail |
|---|---|
| Module | Backend startup/authentication |
| Severity / priority | Medium / P2 — affects demonstration/sample accounts, not registration path |
| Preconditions | Empty database, server starts and seed block runs |
| Steps | 1. Inspect `backend/src/server.js`. 2. Seed user passwords are literal `hashedpassword123` / `hashedpassword456`. 3. Inspect `bcrypt.compare` in `userController.login`. 4. Attempt login using literal seeded password in a running isolated stack. |
| Expected | Seeded account can log in, or seed accounts are not presented as usable credentials. |
| Actual | `bcrypt.compare` cannot validate non-bcrypt strings, so literal seed passwords fail. Runtime reproduction is pending a DB. |
| Evidence | `backend/src/server.js:47-48`; `backend/src/controllers/userController.js:52` |
| Reproducibility | Certain by static control-flow analysis; runtime confirmation blocked |
| Status | Open / runtime confirmation pending |
| Suggested fix | Seed bcrypt hashes or omit sample users; never expose sample account credentials as usable. |

## BUG-002 — Referential integrity is not enforced at schema level

| Field | Detail |
|---|---|
| Module | Sequelize models/database |
| Severity / priority | High / P1 — direct DB writes or future code paths can create orphan reviews |
| Preconditions | Database schema synchronized from current models |
| Steps | Inspect `Book.js`, `User.js`, `Review.js`; no `references`, `belongsTo`, or association definitions exist. Query FK metadata after startup. |
| Expected | `Reviews.userId` and `Reviews.bookId` have database foreign keys, or requirement explicitly states application-only integrity. |
| Actual | Current model definitions only use integer fields; controllers perform lookup on create but schema cannot protect all write paths. |
| Evidence | `backend/src/models/Review.js`; database query in `database-validation.md` |
| Reproducibility | Static confirmed; DB metadata execution blocked |
| Status | Open |
| Suggested fix | Add Sequelize associations/references and a migration adding indexed FKs after validating existing data. |

## BUG-003 — CORS defaults to allow any origin when unconfigured

| Field | Detail |
|---|---|
| Module | Backend security configuration |
| Severity / priority | Medium / P2 — browser clients can issue cross-origin requests when environment is incomplete |
| Preconditions | `ALLOWED_ORIGINS` unset |
| Steps | Read `backend/src/server.js`: absent var creates empty list; CORS callback allows when list length is zero. |
| Expected | Production-safe default deny list or explicit required configuration. |
| Actual | Any origin is allowed in this state. |
| Evidence | `backend/src/server.js:10-18` |
| Reproducibility | Static confirmed; runtime header check blocked |
| Status | Open |
| Suggested fix | Require explicit allowlist outside development and fail fast or default to known local origin. |
