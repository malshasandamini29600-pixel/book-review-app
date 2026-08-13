# Test Cases

`Actual result` is intentionally blank until execution. All data is synthetic; IDs refer to `test-data/`.

| ID | Requirement | Module / scenario | Preconditions & steps | Expected result | Priority / type | Automate | Actual / status |
|---|---|---|---|---|---|---|---|
| TC-001 | AUTH-001 | Register valid user | Services running; submit valid unique user | 201; account persisted | High Functional | Yes | — / Not run |
| TC-002 | AUTH-001 | Register duplicate | Register same normalized email twice | Second request 400 `User already exists` | High Negative | Yes | — / Not run |
| TC-003 | AUTH-001 | Name missing | POST blank name | 400 validation message | High Negative | Yes | — / Not run |
| TC-004 | AUTH-001 | Email missing | POST blank email | 400 validation message | High Negative | Yes | — / Not run |
| TC-005 | AUTH-001 | Password missing | POST without password | 400 validation message | High Negative | Yes | — / Not run |
| TC-006 | AUTH-001 | Password boundary | POST 7 then 8 chars | 400 then 201 | High Boundary | Yes | — / Not run |
| TC-007 | AUTH-001 | Whitespace/email case | Register mixed-case padded email, inspect login | stored/later login uses normalized address | Medium Functional | Yes | — / Not run |
| TC-008 | AUTH-001 | Long/special fields | Submit 255+ and special inputs | safe validation or controlled response; no crash | Medium Security | Yes | — / Not run |
| TC-009 | AUTH-002 | Valid login | Login newly registered user | 200 token and id/name/email user | High Functional | Yes | — / Not run |
| TC-010 | AUTH-002 | Unknown email | POST valid-shaped unknown email | 400 generic invalid credentials | High Negative | Yes | — / Not run |
| TC-011 | AUTH-002 | Wrong password | POST wrong password | 400 generic invalid credentials | High Negative | Yes | — / Not run |
| TC-012 | AUTH-002 | Blank login fields | Submit blank email/password | 400 | High Negative | Yes | — / Not run |
| TC-013 | AUTH-002 | Missing bearer token | POST review without Authorization | 401 | High Authorization | Yes | — / Not run |
| TC-014 | AUTH-002 | Invalid token | POST review with malformed bearer token | 401 session invalid/expired | High Security | Yes | — / Not run |
| TC-015 | AUTH-002 | Expired token | Use locally generated expired JWT | 401 | High Security | Yes | — / Not run |
| TC-016 | AUTH-002 | JWT response shape | Validate login token nonempty and user excludes password | 200, no password field | High API | Yes | — / Not run |
| TC-017 | AUTH-003 | Logout UI | Login then Sign out | storage/auth UI cleared; sign-in links shown | High UI | Yes | — / Not run |
| TC-018 | BOOK-001 | List books | GET books / load home | 200 array / library cards appear | High Smoke | Yes | — / Not run |
| TC-019 | BOOK-001 | Empty library | Use isolated empty DB | 200 empty array; UI empty state | Medium UI | No | — / Blocked: isolated DB |
| TC-020 | BOOK-001 | Large list | Seed 100+ books in isolated DB | all retrievable; UI responsive | Low Reliability | No | — / Blocked: isolated DB |
| TC-021 | BOOK-002 | Existing detail | GET known ID / open card | 200 book / title-author visible | High Functional | Yes | — / Not run |
| TC-022 | BOOK-002 | Nonexistent ID | GET `/api/books/999999` | 404 `Book not found` | High Negative | Yes | — / Not run |
| TC-023 | BOOK-002 | Malformed ID | GET `/api/books/abc` | controlled 4xx/5xx, no sensitive trace | Medium Negative | Yes | — / Not run |
| TC-024 | BOOK-003 | Title search | Search unique title substring | matching cards only | High UI | Yes | — / Not run |
| TC-025 | BOOK-003 | Author/case search | Search author in different case | case-insensitive match | Medium UI | Yes | — / Not run |
| TC-026 | BOOK-003 | No search results | Search absent text | no-matching-books state | Medium UI | Yes | — / Not run |
| TC-027 | BOOK-003 | Rating filter | choose 4+ and 4.5+ | only qualifying persisted book ratings | High UI | Yes | — / Not run |
| TC-028 | BOOK-003 | Rating sort | choose highest rated | descending `Book.rating` | Medium UI | Yes | — / Not run |
| TC-029 | BOOK-003 | Title sort | choose Title A–Z | locale title ascending | Medium UI | Yes | — / Not run |
| TC-030 | REVIEW-001 | Create valid review | Auth user, known book, rating 5/text | 201; review includes owner/name | High Integration | Yes | — / Not run |
| TC-031 | REVIEW-001 | Review no token | POST valid payload no token | 401 | High Authorization | Yes | — / Not run |
| TC-032 | REVIEW-001 | Missing book | POST missing bookId | 400 | High Negative | Yes | — / Not run |
| TC-033 | REVIEW-001 | Unknown book | POST unknown bookId | 404 | High Negative | Yes | — / Not run |
| TC-034 | REVIEW-001 | Blank text | POST whitespace comment | 400 | High Negative | Yes | — / Not run |
| TC-035 | REVIEW-001 | Rating boundaries | POST 0, 1, 5, 6 | 400, 201, 201, 400 | High Boundary | Yes | — / Not run |
| TC-036 | REVIEW-001 | Overlong/XSS-shaped review | POST 1501 chars and harmless `<script>` text | safe controlled handling; no executable output | Medium Security | Yes | — / Not run |
| TC-037 | REVIEW-002 | Read reviews | GET reviews for known book | 200 array, newest-first | High API | Yes | — / Not run |
| TC-038 | REVIEW-002 | Empty book reviews | GET book with no review | 200 empty array; empty UI state | Medium UI | Yes | — / Not run |
| TC-039 | REVIEW-003 | Update owned review | Owner PUT valid comment/rating | 200; persisted changes | High Integration | Yes | — / Not run |
| TC-040 | REVIEW-003 | Update another user | User B PUT User A review | 403 ownership message | High Security | Yes | — / Not run |
| TC-041 | REVIEW-003 | Update unknown review | PUT unknown ID with token | 404 | High Negative | Yes | — / Not run |
| TC-042 | REVIEW-003 | Update blank text | Owner PUT whitespace | 400; prior content remains | High Negative | Yes | — / Not run |
| TC-043 | REVIEW-003 | Update invalid rating | Owner PUT 0 / 6 / nonnumeric | 400; prior rating remains | High Boundary | Yes | — / Not run |
| TC-044 | REVIEW-003 | Delete owned review | Owner DELETE own review | 200; no longer retrievable | High Integration | Yes | — / Not run |
| TC-045 | REVIEW-003 | Delete another user | User B DELETE User A review | 403; remains | High Security | Yes | — / Not run |
| TC-046 | REVIEW-003 | Delete unknown review | DELETE unknown ID | 404 | Medium Negative | Yes | — / Not run |
| TC-047 | REVIEW-003 | UI edit visibility | Login owner then viewer | only owner sees edit/delete | High UI | Yes | — / Not run |
| TC-048 | REVIEW-003 | UI delete cancel | Start delete, decline confirm | card remains | Low UI | Yes | — / Not run |
| TC-049 | RATING-001 | Single review average | Detail with one rating 4 | displayed 4.0 | High Functional | Yes | — / Not run |
| TC-050 | RATING-001 | Multiple average | Detail ratings 3,4,5 | displayed arithmetic 4.0 | High Functional | Yes | — / Not run |
| TC-051 | RATING-001 | No-review fallback | Detail no reviews | uses Book.rating | Medium Functional | Yes | — / Not run |
| TC-052 | RATING-001 | Create affects display | Create then reload detail | new review included in calculated average | High Integration | Yes | — / Not run |
| TC-053 | RATING-001 | Edit affects display | Edit rating then reload | updated rating included | High Integration | Yes | — / Not run |
| TC-054 | RATING-001 | Delete affects display | Delete then reload | deleted rating excluded/fallback used | High Integration | Yes | — / Not run |
| TC-055 | API-001 | Payload type errors | Send object/null/string values | controlled response; server stays up | Medium Negative | Yes | — / Not run |
| TC-056 | API-001 | Malformed JSON | POST invalid JSON body | Express controlled 400; no trace | Medium Negative | No | — / Not run |
| TC-057 | API-001 | SQL-shaped input | Register/review quote payload | no bypass/crash; parameterized query behaviour | High Security | Yes | — / Not run |
| TC-058 | API-001 | Book post validation | POST missing title/author/rating | 400 | Medium API | Yes | — / Not run |
| TC-059 | API-001 | Duplicate book | POST same title/author | 400 | Medium API | Yes | — / Not run |
| TC-060 | API-001 | Error exposure | Trigger invalid resource/input | API response omits stack, DB credentials | High Security | Yes | — / Not run |
| TC-061 | API-001 | Timeout/client error | Stop API then load UI | useful UI error state | Medium UI | No | — / Blocked: runtime |
| TC-062 | UI-001 | Auth navigation | Open login/register and links | routes and labels correct | Medium UI | Yes | — / Not run |
| TC-063 | UI-001 | Form validation | Submit empty forms | browser/API error feedback visible | High UI | Yes | — / Not run |
| TC-064 | UI-001 | Loading state | Throttle API/load pages | skeleton shown until load | Medium UI | No | — / Blocked: runtime |
| TC-065 | UI-001 | Unauthenticated review | Open detail signed out | sign-in prompt, no form | High UI | Yes | — / Not run |
| TC-066 | UI-001 | Refresh auth state | Login then refresh | local auth restored while token valid | Medium UI | Yes | — / Not run |
| TC-067 | OPS-001 | Backend syntax check | `npm run check` | exits 0 | Medium CI | Yes | — / Not run: deps absent |
| TC-068 | OPS-001 | Frontend lint | `npm run lint` | exits 0 | Medium CI | Yes | — / Not run: deps absent |
| TC-069 | OPS-001 | Frontend production build | `npm run build` | exits 0 | High CI | Yes | — / Not run: deps absent |
| TC-070 | OPS-001 | Compose validation | `docker compose config --quiet` | valid resolved Compose config | Medium Config | Yes | — / Not run: Docker unavailable |
