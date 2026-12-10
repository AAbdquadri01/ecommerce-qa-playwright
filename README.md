# E-Commerce End-to-End QA Automation & API Testing Framework

An end-to-end quality assurance automation portfolio built with **Playwright (JavaScript)**, **Page Object Model (POM)**, **Postman/Newman**, and **GitHub Actions CI/CD**. This framework validates UI workflows, security boundaries, network fault tolerance, and REST API contracts, with full test traceability mapped to **Jira & Zephyr** test IDs.

---

## Tech Stack & QA Architecture

| Testing Layer | Tools & Technologies | Scope & Coverage |
| :--- | :--- | :--- |
| **UI & E2E Automation** | Playwright, JavaScript, Page Object Model (`pages/`) | Authentication, inventory sorting, cart state, checkout flow (`ECQ-T1`–`ECQ-T3`) |
| **Security & Input Validation** | Playwright (`tests/security-checks.spec.js`) | XSS/SQLi payload sanitization, unauthorized route protection, session isolation (`SEC-T1`–`SEC-T5`) |
| **Network Resilience** | Playwright `page.route()` (`tests/network-resilience.spec.js`) | Third-party asset failure tolerance, HTTP `500` API fault injection (`NET-T1`–`NET-T2`) |
| **API Testing** | Postman Collection, Newman CLI (`api/`) | `GET` status/schema validation, negative boundary checks (`200`/`404` invalid ID handling) |
| **CI/CD & Reporting** | GitHub Actions (`.github/workflows/playwright.yml`), HTML Reporter | Automated headless execution on push/PR + downloadable HTML test artifacts |
| **Test Management** | Jira, Zephyr Scale, Markdown Defect Logs | Requirement traceability and formal defect documentation (`ECQ-BUG-1`) |

---

## Project Structure

```text
ecommerce-qa-playwright/
├── .github/workflows/
│   └── playwright.yml                    # CI pipeline running Playwright UI + Newman API suites
├── api/
│   └── ecommerce-api.postman_collection.json  # Postman API smoke & negative test suite
├── pages/                                # Page Object Model (POM) classes
├── tests/
│   ├── ecommerce-smoke.spec.js           # Core E2E purchase & cart journeys (ECQ-T1–ECQ-T3)
│   ├── security-checks.spec.js           # Input sanitization & access control checks (SEC-T1–SEC-T5)
│   └── network-resilience.spec.js        # Asset abort & HTTP 500 error mocking (NET-T1–NET-T2)
├── playwright.config.js                  # Multi-browser configuration & HTML report settings
└── README.md