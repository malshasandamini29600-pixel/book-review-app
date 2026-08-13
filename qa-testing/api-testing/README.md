# API Testing

Import the collection and local environment into Postman. Set `baseUrl` to the Express server root, normally `http://127.0.0.1:3001`. The `Register QA User` and `Login QA User` requests save `authToken` and `userId`; set `bookId` to an existing isolated-test book and requests save `reviewId` after creation.

The collection asserts status codes, JSON response shapes, key types, and absence of passwords. It includes valid registration/login, duplicate registration, book lookup, protected-review authentication, rating validation, review CRUD, and not-found routes. Execute only against a disposable local DB because creation and deletion requests mutate data. The test design and expected behaviour are in `../test-cases.md`; database queries are in `../database-validation.md`.

5xx cases are not intentionally induced against shared systems. Any 5xx response is captured as a defect unless a controlled dependency outage is under test.
