const { test, expect } = require('@playwright/test');

test.describe('Network Resilience & Error Handling', () => {
  test('@NET-T1 App remains functional when third-party assets fail', async ({ page }) => {
    await page.route('**/*.{png,jpg,jpeg}', (route) => route.abort());
    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('@NET-T2 Intercepts and mocks an API 500 server error response', async ({ page }) => {
    await page.route('https://fakestoreapi.com/products', (route) =>
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      })
    );

    const response = await page.evaluate(async () => {
      const res = await fetch('https://fakestoreapi.com/products');
      return { status: res.status, body: await res.json() };
    });

    expect(response.status).toBe(500);
    expect(response.body.error).toBe('Internal Server Error');
  });
});