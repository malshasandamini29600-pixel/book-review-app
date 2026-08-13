# Requirements Traceability Matrix

| ID | Feature | Source/evidence | Requirement | Tests | Status |
|---|---|---|---|---|---|
| REQ-AUTH-001 | Registration | `userController.register`, register page | Valid user data creates a hashed, normalized-email account; duplicate email is rejected. | TC-001–008 | Not executed |
| REQ-AUTH-002 | Login/JWT | `userController.login`, middleware | Valid credentials return a one-hour JWT; missing/invalid token rejects protected review mutations. | TC-009–016 | Not executed |
| REQ-AUTH-003 | Logout | `UserContext`, Navbar | Logout clears locally stored auth state. | TC-017 | Not executed |
| REQ-BOOK-001 | Library | book routes/controller, home page | Visitors can retrieve and view all books. | TC-018–020 | Not executed |
| REQ-BOOK-002 | Details | `getBookById`, detail page | A known book is retrievable; unknown ID returns 404. | TC-021–023 | Not executed |
| REQ-BOOK-003 | Discovery | home page `visibleBooks` | UI search, min-rating filter and sort affect the displayed client-side list. | TC-024–029 | Not executed |
| REQ-REVIEW-001 | Create | review controller/detail page | Authenticated user can create a valid review for an existing book. | TC-030–036 | Not executed |
| REQ-REVIEW-002 | Read | review controller/detail page | Reviews for a book are returned newest first and displayed. | TC-037–038 | Not executed |
| REQ-REVIEW-003 | Update/delete | review controller/detail page | Owner can update/delete own review; another user receives 403. | TC-039–048 | Not executed |
| REQ-RATING-001 | Rating | review controller, detail page | API accepts rating 1–5; detail average uses fetched reviews and no-review fallback. | TC-049–054 | Not executed |
| REQ-API-001 | Errors | controllers/API service | Invalid input receives documented 4xx responses; server failures should not expose implementation detail. | TC-055–061 | Not executed |
| REQ-UI-001 | UI states | home/detail/auth pages | Loading, empty, error and unauthenticated prompts are presented. | TC-062–066 | Not executed |
| REQ-OPS-001 | Quality gates | package scripts/workflow | Frontend lint/build and backend syntax check are available in CI. | TC-067–070 | Partially attempted; see execution report |

Requirement/behavior not specified: account verification, password resets, duplicate-review policy, edit timestamp presentation, admin permissions, book creation authorization, and mobile/browser support matrix.
