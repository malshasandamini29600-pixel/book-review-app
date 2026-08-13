# Integration Testing

| Flow | Integration assertions | Status |
|---|---|---|
| Registration → MySQL | UI/API returns 201; `Users` row exists, normalized email and bcrypt hash stored | Blocked — no local MySQL/runtime |
| Login → JWT → protected API | Login token permits create; missing/invalid token returns 401 | Blocked — no runtime |
| Create → API → DB → UI | Create review persists and appears on book detail with owner controls | Blocked — no runtime |
| Update → DB → UI/rating | Owned PUT persists; refresh shows changed review and recomputed client-side average | Blocked — no runtime |
| Delete → DB → UI/rating | Owned DELETE removes row/card; refresh excludes rating/falls back when empty | Blocked — no runtime |
| Ownership isolation | Second user gets 403 for first user review and record remains | Blocked — no runtime |

Execution order is documented in `automation/` and Postman collection. These flows are not inferred as passed from static review.
