# Leaf & Letter QA Portfolio

This directory is the reproducible QA baseline for Leaf & Letter. It was created from the current source, REST routes, models, UI, Docker, Ansible, and GitHub Actions configuration; it does not change application behaviour.

## Contents

- `system-understanding.md` — tested-system overview and risks
- `test-plan.md` — scope, approach, entry/exit criteria
- `requirements-traceability.md` — source-derived requirements mapped to tests
- `test-cases.md` — 70 manual/API/UI test cases
- `api-testing/` — Postman collection and execution guidance
- `automation/` — Playwright UI smoke/regression and Mocha/Chai API tests
- `test-data/` — synthetic reusable inputs
- `database-validation.md`, `integration-testing.md`, `smoke-testing.md`, `regression-suite.md`
- `bug-report.md`, `test-execution-report.md`, and `FINAL-QA-REPORT.md`

## Prerequisites and setup

Use an isolated local MySQL database and never point the test suite at production. Copy `backend/.env.example` to `backend/.env`, provide a test-only database and JWT secret, then start the stack. The committed Docker Compose file includes placeholders and non-production example secrets; replace them through a local override or environment before use.

```powershell
cd backend; npm ci; npm start
cd ../frontend; npm ci; $env:NEXT_PUBLIC_API_URL='http://localhost:3001'; npm run dev
```

Run API requests in Postman by importing `api-testing/Leaf-and-Letter-API.postman_collection.json` and setting `baseUrl`. Import `api-testing/Leaf-and-Letter.local.postman_environment.json` for the variable template.

For automation, install the isolated QA dependencies and browser once:

```powershell
cd qa-testing/automation
npm ci
npx playwright install chromium
$env:TEST_WEB_BASE_URL='http://127.0.0.1:3000'
$env:TEST_API_BASE_URL='http://127.0.0.1:3001'
npm test
npm run test:api
```

Playwright outputs HTML, screenshots, and traces to `automation/playwright/test-results/`; test reports belong under `reports/`. The current execution report distinguishes actual results from tests that were not run or blocked.

## Known defects and coverage

See `bug-report.md` and `FINAL-QA-REPORT.md`. Coverage prioritises authentication, review ownership, books, ratings, and error handling. Infrastructure deployment and responsive-browser coverage remain planned until an executable environment is supplied.
