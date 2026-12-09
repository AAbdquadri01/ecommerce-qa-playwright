# E-Commerce QA Automation Suite (Playwright)

[![Playwright Tests](https://github.com/AAbdquadri01/ecommerce-qa-playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/AAbdquadri01/ecommerce-qa-playwright/actions/workflows/playwright.yml)

End-to-end e-commerce QA automation suite built with **JavaScript** and **Playwright** using the **Page Object Model (POM)** pattern, automated via **GitHub Actions CI/CD**, and mapped to **Zephyr** test cases.

## Test Coverage (Sprint 1)
* **@ECQ-T1:** Inventory catalog sorting verification
* **@ECQ-T2:** Add-to-cart badge update and cart item validation
* **@ECQ-T3:** Checkout form validation and order summary subtotal calculation

## Project Structure
* `pages/` — Page Object classes (`LoginPage.js`, `InventoryPage.js`, `CheckoutPage.js`)
* `tests/` — Automated Playwright test specs (`ecommerce-smoke.spec.js`)
* `.github/workflows/` — GitHub Actions CI pipeline configuration