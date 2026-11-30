/**
 * Regression tests documenting defects on the seeded users.
 * test.fail(): suite stays green while the bug exists, and turns RED
 * ("expected to fail but passed") once the site is fixed -> prompts a review.
 * Each maps to a GitHub Issue (see docs/bug-reports.md).
 * Verify each bug manually first; if one does not reproduce, adjust or remove it.
 */
const { test, expect } = require('@playwright/test');
const { loginOk } = require('./helpers');

test.describe('problem_user known defects', () => {
  test('BUG-01 every product shows its own image', async ({ page }) => {
    test.fail();
    await loginOk(page, 'problem_user');
    const srcs = await page.locator('.inventory_item img').evaluateAll((els) => els.map((e) => e.getAttribute('src')));
    expect(new Set(srcs).size).toBe(srcs.length);
  });

  test('BUG-02 sorting Z-A actually reorders products', async ({ page }) => {
    test.fail();
    await loginOk(page, 'problem_user');
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    const names = await page.locator('[data-test="inventory-item-name"]').allTextContents();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('BUG-03 typing last name must not overwrite first name on checkout', async ({ page }) => {
    test.fail();
    await loginOk(page, 'problem_user');
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('Suhani');
    await page.locator('[data-test="lastName"]').fill('Tester');
    await expect(page.locator('[data-test="firstName"]')).toHaveValue('Suhani');
  });
});

test.describe('performance_glitch_user', () => {
  test('BUG-04 login completes within 2 seconds', async ({ page }) => {
    test.fail();
    await page.goto('/');
    await page.locator('[data-test="username"]').fill('performance_glitch_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    const start = Date.now();
    await page.locator('[data-test="login-button"]').click();
    await page.waitForURL(/inventory/);
    expect(Date.now() - start).toBeLessThan(2000);
  });
});

test.describe('standard_user known defects', () => {
  test('BUG-05 checkout must not be allowed with an empty cart', async ({ page }) => {
    test.fail();
    await loginOk(page);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(page).not.toHaveURL(/checkout-step-one/);
  });
});
