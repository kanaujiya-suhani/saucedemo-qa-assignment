const { expect } = require('@playwright/test');

const PASSWORD = 'secret_sauce';

async function login(page, username = 'standard_user', password = PASSWORD) {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

async function loginOk(page, username = 'standard_user') {
  await login(page, username);
  await expect(page).toHaveURL(/inventory\.html/);
}

module.exports = { login, loginOk, PASSWORD };
