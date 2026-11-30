const { test, expect } = require('@playwright/test');
const { login, loginOk } = require('./helpers');

test.describe('Login (TC-01..TC-07)', () => {
  test('TC-01 valid standard_user logs in and sees product list', async ({ page }) => {
    await loginOk(page);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC-02 locked_out_user is blocked with correct error', async ({ page }) => {
    await login(page, 'locked_out_user');
    await expect(page.locator('[data-test="error"]')).toContainText('this user has been locked out');
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('TC-03 wrong password shows mismatch error', async ({ page }) => {
    await login(page, 'standard_user', 'wrong_pw');
    await expect(page.locator('[data-test="error"]')).toContainText('do not match any user');
  });

  test('TC-04 empty username shows "Username is required"', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });

  test('TC-05 empty password shows "Password is required"', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="error"]')).toContainText('Password is required');
  });

  test('TC-06 inventory page is not reachable without login', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toContainText("when you are logged in");
  });

  test('TC-07 logout returns to login page and clears session', async ({ page }) => {
    await loginOk(page);
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    await page.goto('/inventory.html');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
