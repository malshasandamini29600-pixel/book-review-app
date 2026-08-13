










# Test Plan

## Objective

Provide risk-based evidence that core reader workflows work across UI, API, authentication, authorization, and MySQL persistence, while recording defects without modifying product code.

## Scope

In scope: registration/login/logout; JWT validation; review ownership; books/detail retrieval; UI search, rating filter and sorting; review validation and community average display; REST responses; Sequelize persistence; Docker configuration; CI checks. Out of scope: performance/load testing, penetration testing, accessibility certification, real AWS/Ansible provisioning, email/password recovery, administrator roles, and behaviour not specified by the code.

## Strategy

Risk-based manual scenarios are traced to implementation-derived requirements. Postman validates endpoint contracts and negative paths. Playwright covers browser smoke/regression workflows. Mocha/Chai plus Supertest is evaluated as API automation only when a testable app/database instance is available. SQL checks validate isolated test data. Smoke is run first, then functional/API/integration, then regression after approved fixes.

## Environment and data

Target: Windows host, Node 22.18.0, repository branch `qa-testing-portfolio`; intended runtime is Next.js on 3000, Express on 3001, and local MySQL 8. Synthetic `qa-*` emails and test-only books/reviews are defined in `test-data/`. Production data, deployed hosts, and committed sample credentials are excluded.

## Test types

Functional/UI: navigation, forms, loading/error/empty states and responsive checks. API/integration: normal, invalid, boundary, malformed-ID, missing/invalid JWT, ownership and persistence paths. Security-oriented functional checks: authentication bypass, IDOR, overlong input, SQL-injection-shaped strings, basic reflected/stored-XSS handling, secret exposure. Compatibility consideration: Chromium automated; Firefox/WebKit and mobile devices are planned. Regression repeats auth, books, review CRUD/ownership, and rating display. Sanity follows any approved defect fix.

## Automation strategy

Use Playwright for browser journeys and screenshots/traces on failure; use Postman for portable exploratory/API execution; use Mocha + Chai + Supertest for API integration once the backend exposes/uses a test server and MySQL test database. The isolated automation package avoids changing production dependencies.

## Risks, assumptions, criteria

Risks: no committed DB test environment, no migrations/foreign keys, localStorage JWT, seeded unusable users, public book creation, and configuration secrets. Assumptions: a tester may create isolated records and has no production authority; behaviours absent from source are marked “Requirement/behavior not specified.”

Entry: branch available, dependencies installed, services healthy, test env vars set, isolated DB selected. Exit: all P0/P1 cases executed; no open Critical defects; High defects have explicit acceptance; reports record all blockers; regression/smoke results attached. A test is never marked passed without execution.
