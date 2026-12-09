const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test.describe('Sprint 1 - Ecommerce Smoke & Checkout Suite (ECQ)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login();
  });

  test('@ECQ-T1 Verify product catalog sorting and accurate pricing', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortByPriceLowToHigh();

    await expect(inventoryPage.inventoryItems).toHaveCount(6);
    const firstPrice = await inventoryPage.itemPrices.first().textContent();
    expect(firstPrice).toBe('$7.99');
  });

  test('@ECQ-T2 Verify adding item to cart updates badge count and cart view', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addItemToCartBySlug('sauce-labs-backpack');

    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.openCart();
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Backpack');
  });

  test('@ECQ-T3 Verify checkout validation and order summary calculation', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addItemToCartBySlug('sauce-labs-backpack');
    await inventoryPage.openCart();
    await checkoutPage.startCheckout();

    await checkoutPage.submitShippingDetails('', '', '');
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');

    await checkoutPage.submitShippingDetails('Uzamoth', 'QA', '10001');
    await expect(checkoutPage.subtotalLabel).toContainText('Item total: $29.99');
  });
});