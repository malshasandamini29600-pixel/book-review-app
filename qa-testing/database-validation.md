# Database Validation

Run each query only against a disposable local test database after executing the corresponding API request. The application defines no Sequelize associations or migration files; therefore foreign keys are not currently expected in schema metadata.

| Test | SQL/query | Expected state | Actual/result |
|---|---|---|---|
| User creation | `SELECT id,name,email,password FROM Users WHERE email='qa.reader@example.test';` | one row; email normalized; password differs from plaintext | Not executed — local MySQL unavailable |
| Email uniqueness | `SELECT email,COUNT(*) c FROM Users GROUP BY email HAVING c>1;` | no duplicate normalized emails | Not executed |
| Book retrieval | `SELECT id,title,author,rating FROM Books WHERE id=<bookId>;` | API book fields match row | Not executed |
| Create review | `SELECT userId,bookId,comment,rating,username FROM Reviews WHERE id=<reviewId>;` | owner/book/rating/comment equal POST result | Not executed |
| Update review | `SELECT comment,rating FROM Reviews WHERE id=<reviewId>;` | equals PUT result | Not executed |
| Delete review | `SELECT COUNT(*) FROM Reviews WHERE id=<reviewId>;` | zero after successful DELETE | Not executed |
| Ownership mapping | `SELECT r.id,u.id,r.userId FROM Reviews r JOIN Users u ON u.id=r.userId WHERE r.id=<reviewId>;` | review belongs to authenticated creator | Not executed |
| Book-review mapping | `SELECT r.id,b.id FROM Reviews r LEFT JOIN Books b ON b.id=r.bookId WHERE r.id=<reviewId>;` | existing book for test review | Not executed |
| Foreign-key metadata | `SELECT TABLE_NAME,CONSTRAINT_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA=DATABASE() AND REFERENCED_TABLE_NAME IS NOT NULL;` | Requirement/behavior not specified; current models declare none | Static review: no association/FK declaration |

Do not use `DELETE` cleanup against any shared database. Isolate cleanup by unique `qa.*@example.test` user records and test-only database ownership.
