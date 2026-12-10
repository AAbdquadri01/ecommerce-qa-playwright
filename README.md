# E-Commerce QA Automation & Security Verification Suite

![Playwright Tests](https://github.com/AAbdquadri01/ecommerce-qa-playwright/actions/workflows/playwright.yml/badge.svg)

An end-to-end automated testing portfolio built with **Playwright (JavaScript)** and the **Page Object Model (POM)** against SauceDemo, demonstrating full requirement-to-execution traceability from **Jira** and **Zephyr** through **GitHub Actions CI**.

## About This Framework
- **Functional & Security Coverage:** Automates core e-commerce user flows (`ECQ-T1`–`ECQ-T3`) alongside baseline application security checks (`ECQ-4` / `SEC-T1`–`SEC-T5`) covering HTTPS transport posture, session cookie attributes, unauthenticated route protection, generic login error handling, and XSS input sanitization.
- **Maintainable Architecture:** Separates page locators and user actions (`pages/`) from test assertions (`tests/`) for clean scalability and low maintenance overhead.
- **Continuous Integration:** Executes the full 8-test suite automatically on every push and pull request via GitHub Actions.

## Test Coverage & Traceability

### Sprint 1 — Functional E-Commerce Smoke Suite (`tests/ecommerce-smoke.spec.js`)
- **@ECQ-T1:** Inventory catalog sorting verification
- **@ECQ-T2:** Add-to-cart badge update and cart item validation
- **@ECQ-T3:** Checkout form validation and order summary subtotal calculation

### Sprint 2 — Security Verification Suite (`ECQ-4` / `tests/security-checks.spec.js`)
Mapped to Jira story **ECQ-4** and Zephyr security test cases **SEC-T1** through **SEC-T5**:
- **@SEC-T1:** Baseline HTTPS transport posture, `200` status code, and response header hygiene (`x-powered-by` suppression)
- **@SEC-T2:** Post-login session cookie presence, value integrity, and `SameSite` attribute verification
- **@SEC-T3:** Unauthenticated access control enforcement on protected `/inventory.html` route using isolated browser context
- **@SEC-T4:** Generic login failure error handling to prevent username enumeration
- **@SEC-T5:** Input sanitization and safe DOM rendering against benign script injection payloads

## Project Structure
- `pages/` — Page Object Model classes (`LoginPage.js`, `InventoryPage.js`, `CheckoutPage.js`)
- `tests/` — Automated Playwright test specs (`ecommerce-smoke.spec.js`, `security-checks.spec.js`)
- `.github/workflows/` — GitHub Actions CI pipeline executing all automated checks on push/PR

## Security Findings & Defect Reports
- **[ECQ-BUG-1: Session Cookie Missing `HttpOnly` Attribute](docs/bug-reports/ECQ-BUG-1.md)** — Identified during `@SEC-T2` execution; documents client-side cookie exposure and remediation guidance.

## Run Locally
```bash
npm install
npx playwright install
npx playwright test