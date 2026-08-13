# Final QA Assessment — Leaf & Letter

## Executive summary

The project has a clear full-stack baseline but no pre-existing formal test suite. This assessment adds a reproducible QA portfolio with 70 source-traceable cases, Postman coverage, Playwright browser workflows, Mocha/Chai API workflow tests, synthetic data, database/integration procedures, and release suites. Application code was not changed.

## Scope, strategy, and environment

Scope covered frontend discovery/auth/review workflows, REST controllers, JWT/ownership, Sequelize schema, Docker, Ansible, and GitHub Actions. Testing is risk-based with API/UI/integration/database/security-oriented checks. Static execution occurred on 2026-08-13; live execution was blocked because dependencies, test DB configuration, and Docker runtime were absent. Results are therefore not fabricated.

## Coverage and results

| Category | Total | Passed | Failed | Blocked |
|---|---:|---:|---:|---:|
| Static syntax/QA artifact validation | 6 | 6 | 0 | 0 |
| Functional/API/UI planned cases | 70 | 0 | 0 | 16 |
| Integration/database scenarios | 13 | 0 | 0 | 13 |

The remaining 54 functional/API/UI cases are **not run**, not passed. Requirements are mapped in `requirements-traceability.md`; full case detail/results are in `test-execution-report.md`.

## Automation and CI/CD

Two Playwright specs cover library discovery and register → login → create/edit/delete review → logout. One Mocha/Chai/Supertest spec covers health, registration/login, missing auth, and owned review CRUD. They are intentionally isolated in `qa-testing/automation` to avoid product dependency changes. They require `npm ci`, browser installation, running services, and disposable test data. Existing CI only performs backend syntax and frontend lint/build; add the QA automation after a MySQL service and test environment are available.

## Defect summary and risks

Three open source-review defects: BUG-001 Medium/P2 unusable seeded user passwords; BUG-002 High/P1 no DB foreign keys for reviews; BUG-003 Medium/P2 permissive CORS when allowlist is omitted. Additional risks are JWT localStorage exposure, public book creation whose authorization is unspecified, Docker development-mode frontend, mixed Node versions, and no migrations.

## Recommendations and QA conclusion

1. Resolve BUG-002 before production data growth; apply FK migration after data validation.
2. Replace unusable seed data and require safe production CORS configuration.
3. Provision a local MySQL test DB and run the documented smoke, Postman, Playwright, Mocha, and SQL suites; update the execution report with evidence.
4. Add CI service containers, automation artifacts, and run UI tests in Chromium; add Firefox/WebKit/responsive checks when supported.
5. Keep P0 regression suite mandatory for auth/review/rating changes.

**Final assessment:** conditionally ready for further test execution, but not production-signoff ready. High-priority integrity risk is open and no live functional test evidence exists yet.
