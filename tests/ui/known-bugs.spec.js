/**
 * Regression tests documenting defects seen with problem_user.
 * test.fail(): the suite stays green while the bug exists, and turns red
 * ("expected to fail but passed") once the site is fixed, which prompts a review.
 * Each test maps to a GitHub Issue.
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