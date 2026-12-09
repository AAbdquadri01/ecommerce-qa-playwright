### Functional E-Commerce Smoke Suite (`tests/ecommerce-smoke.spec.js`)
* **@ECQ-T1:** Inventory catalog sorting verification
* **@ECQ-T2:** Add-to-cart badge update and cart item validation
* **@ECQ-T3:** Checkout form validation and order summary subtotal calculation

### Security Verification Suite (`ECQ-4` / `tests/security-checks.spec.js`)
Mapped to Jira story **ECQ-4** and Zephyr security test cases **SEC-T1** through **SEC-T5**:
* **@SEC-T1:** Baseline HTTPS transport posture, `200` status code, and response header hygiene (`x-powered-by` suppression)
* **@SEC-T2:** Post-login session cookie presence, value integrity, and `SameSite` attribute verification
* **@SEC-T3:** Unauthenticated access control enforcement on protected `/inventory.html` route using isolated browser context
* **@SEC-T4:** Generic login failure error handling to prevent username enumeration
* **@SEC-T5:** Input sanitization and safe DOM rendering against benign script injection payloads

### Project Structure
* `pages/` — Page Object Model classes (`LoginPage.js`, `InventoryPage.js`, `CheckoutPage.js`)
* `tests/` — Automated Playwright test specs (`ecommerce-smoke.spec.js`, `security-checks.spec.js`)
* `.github/workflows/` — GitHub Actions CI pipeline executing all 8 automated checks on push/PR