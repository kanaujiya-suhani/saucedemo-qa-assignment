const { test, expect } = require('@playwright/test');
const { loginOk } = require('./helpers');

const BACKPACK = 'sauce-labs-backpack';
const BIKE = 'sauce-labs-bike-light';

async function fillInfo(page, first, last, zip) {
  await page.locator('[data-test="firstName"]').fill(first);
  await page.locator('[data-test="lastName"]').fill(last);
  await page.locator('[data-test="postalCode"]').fill(zip);
  await page.locator('[data-test="continue"]').click();
}

test.describe('Cart (TC-13..TC-16)', () => {
  test.beforeEach(async ({ page }) => loginOk(page));

  test('TC-13 adding items updates cart badge and cart page', async ({ page }) => {
    await page.locator(`[data-test="add-to-cart-${BACKPACK}"]`).click();
    await page.locator(`[data-test="add-to-cart-${BIKE}"]`).click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('2');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(['Sauce Labs Backpack', 'Sauce Labs Bike Light']);
  });

  test('TC-14 removing an item from inventory page clears the badge', async ({ page }) => {
    await page.locator(`[data-test="add-to-cart-${BACKPACK}"]`).click();
    await page.locator(`[data-test="remove-${BACKPACK}"]`).click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
  });

  test('TC-15 removing an item inside the cart page', async ({ page }) => {
    await page.locator(`[data-test="add-to-cart-${BACKPACK}"]`).click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator(`[data-test="remove-${BACKPACK}"]`).click();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });

  test('TC-16 cart contents persist after navigating back to products', async ({ page }) => {
    await page.locator(`[data-test="add-to-cart-${BACKPACK}"]`).click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="continue-shopping"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});

test.describe('Checkout (TC-17..TC-22)', () => {
  test.beforeEach(async ({ page }) => {
    await loginOk(page);
    await page.locator(`[data-test="add-to-cart-${BACKPACK}"]`).click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
  });

  test('TC-17 happy path: complete an order', async ({ page }) => {
    await fillInfo(page, 'Suhani', 'Tester', '12345');
    await expect(page).toHaveURL(/checkout-step-two/);
    await expect(page.locator('[data-test="total-label"]')).toContainText('$32.39'); // 29.99 + 2.40 tax
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
  });

  test('TC-18 missing first name is rejected', async ({ page }) => {
    await fillInfo(page, '', 'Tester', '12345');
    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('TC-19 missing last name is rejected', async ({ page }) => {
    await fillInfo(page, 'Suhani', '', '12345');
    await expect(page.locator('[data-test="error"]')).toContainText('Last Name is required');
  });

  test('TC-20 missing postal code is rejected', async ({ page }) => {
    await fillInfo(page, 'Suhani', 'Tester', '');
    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });

  test('TC-21 special characters in form fields do not break the flow', async ({ page }) => {
    await fillInfo(page, `<script>alert(1)</script>`, "O'Brien-Smith", '!@#$%^&*()');
    await expect(page).toHaveURL(/checkout-step-two/);
  });

  test('TC-22 cancel on step one returns to cart with items intact', async ({ page }) => {
    await page.locator('[data-test="cancel"]').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);
  });
});
