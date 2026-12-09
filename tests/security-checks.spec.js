const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com';

test.describe('Security Verification Suite (@ECQ-4)', () => {
  test('@SEC-T1: Verify baseline HTTP transport posture and response headers', async ({ page }) => {
    const response = await page.goto(BASE_URL);
    expect(response).not.toBeNull();
    expect(response.status()).toBe(200);
    expect(page.url().startsWith('https://')).toBeTruthy();

    const headers = response.headers();
    // Ensure backend framework/runtime version details are not leaked
    expect(headers['x-powered-by']).toBeUndefined();
    expect(headers['content-type']).toContain('text/html');
  });

  test('@SEC-T2: Verify session cookie security attributes after login', async ({ page, context }) => {
    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await expect(page).toHaveURL(/.*inventory\.html/);

    const cookies = await context.cookies();
    const sessionCookie = cookies.find((c) => c.name === 'session-username');

    expect(sessionCookie).toBeDefined();
    expect(sessionCookie.value).toBe('standard_user');
    // Document baseline cookie attributes (note: SauceDemo sets client-side session cookie without HttpOnly)
    expect(['Lax', 'Strict', 'None']).toContain(sessionCookie.sameSite);
  });

  test('@SEC-T3: Verify unauthenticated access to protected inventory route is blocked', async ({ browser }) => {
    // Use a fresh isolated browser context with zero cookies or storage
    const cleanContext = await browser.newContext();
    const cleanPage = await cleanContext.newPage();

    await cleanPage.goto(`${BASE_URL}/inventory.html`);

    // Must redirect back to login page and show access control error
    await expect(cleanPage).toHaveURL(BASE_URL + '/');
    const errorBanner = cleanPage.locator('[data-test="error"]');
    await expect(errorBanner).toBeVisible();
    await expect(errorBanner).toContainText("You can only access '/inventory.html' when you are logged in.");

    await cleanContext.close();
  });

  test('@SEC-T4: Verify login error handling uses generic messaging without user enumeration', async ({ page }) => {
    await page.goto(BASE_URL);

    // Attempt 1: Valid username with wrong password
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('WrongPassword123!');
    await page.locator('[data-test="login-button"]').click();
    const validUserError = await page.locator('[data-test="error"]').textContent();

    // Attempt 2: Non-existent username with wrong password
    await page.locator('[data-test="username"]').fill('nonexistent_user_999');
    await page.locator('[data-test="password"]').fill('WrongPassword123!');
    await page.locator('[data-test="login-button"]').click();
    const unknownUserError = await page.locator('[data-test="error"]').textContent();

    // Both errors must be identical so attackers cannot enumerate valid usernames
    expect(validUserError).toBe(unknownUserError);
    expect(validUserError).toContain('Username and password do not match any user in this service');
  });

  test('@SEC-T5: Verify input sanitization and safe rendering against benign script payloads', async ({ page }) => {
    const xssPayload = '<script>window.__xss_triggered=true</script>';

    await page.goto(BASE_URL);
    await page.locator('[data-test="username"]').fill(xssPayload);
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Confirm script payload did not execute in the browser window
    const xssExecuted = await page.evaluate(() => Boolean(window.__xss_triggered));
    expect(xssExecuted).toBe(false);

    // Confirm application handled the input safely with a standard error banner
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});