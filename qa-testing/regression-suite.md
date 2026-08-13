# Critical Regression Suite

Execute after changes to auth, reviews, models/controllers, routing, client API service, or deployment configuration.

| Priority | Tests | Reason |
|---|---|---|
| P0 | TC-009, 013–016, 018, 021, 030–035, 039–046, 049–054 | Protects authentication, authorization, review integrity, and ratings |
| P1 | TC-001–008, 024–029, 037–038, 055–060, 062–066 | Protects registration, discovery, UI/error handling and basic security |
| P2 | TC-019–020, 048, 061, 067–070 | Empty/large data and operational/configuration checks |

Automate P0 via `automation/playwright` and `automation/mocha`; retain the Postman collection as an independently runnable API smoke suite. Any approved fix requires re-execution of its linked test plus this P0 set.
