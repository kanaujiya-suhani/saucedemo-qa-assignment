const { test, expect } = require('@playwright/test');
const { loginOk } = require('./helpers');

const names = (page) => page.locator('[data-test="inventory-item-name"]').allTextContents();
const prices = async (page) =>
  (await page.locator('[data-test="inventory-item-price"]').allTextContents()).map((p) => parseFloat(p.replace('$', '')));

test.describe('Product listing & sorting (TC-08..TC-12)', () => {
  test.beforeEach(async ({ page }) => loginOk(page));

  test('TC-08 each product shows name, price, image and add button', async ({ page }) => {
    const items = page.locator('.inventory_item');
    for (let i = 0; i < 6; i++) {
      const item = items.nth(i);
      await expect(item.locator('[data-test="inventory-item-name"]')).not.toBeEmpty();
      await expect(item.locator('[data-test="inventory-item-price"]')).toContainText('$');
      await expect(item.locator('img')).toBeVisible();
      await expect(item.locator('button')).toHaveText('Add to cart');
    }
  });

  test('TC-09 sort Name (Z to A)', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    const actual = await names(page);
    expect(actual).toEqual([...actual].sort().reverse());
  });

  test('TC-10 sort Name (A to Z)', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('az');
    const actual = await names(page);
    expect(actual).toEqual([...actual].sort());
  });

  test('TC-11 sort Price (low to high)', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    const actual = await prices(page);
    expect(actual).toEqual([...actual].sort((a, b) => a - b));
    expect(actual[0]).toBe(7.99);
  });

  test('TC-12 sort Price (high to low)', async ({ page }) => {
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
    const actual = await prices(page);
    expect(actual).toEqual([...actual].sort((a, b) => b - a));
    expect(actual[0]).toBe(49.99);
  });
});
