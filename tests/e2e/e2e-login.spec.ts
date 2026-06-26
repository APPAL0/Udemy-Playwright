import { test, expect } from '@playwright/test'

test.describe.parallel('Login / Logout Flow', () => {
  // Before Hook
  test.beforeEach(async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })

  // Negative Scenario
  test('Negative Scenario for login', async ({ page }) => {
    //await page.click('#signin_button')
    //await page.type('#user_login', 'invalid username')
    //await page.type('#user_password', 'invalid password')
    //await page.click('text=Sign in')
    await page.locator('input[name="username"]').fill('Abc')
    await page.locator('input[name="password"]').fill('abc')
    await page.locator('button[type="submit"]').click();

    const errorMessage = await page.locator('.oxd-alert-content-text')
    await expect(errorMessage).toContainText('Invalid credentials')
  })

  // Positive Scenario + Logout
  test.only('Positive Scenario for login + logout', async ({ page }) => {
    await page.locator('input[name="username"]').fill('Admin')
    await page.locator('input[name="password"]').fill('admin123')
    await page.locator('button[type="submit"]').click();

   

    const HomePage = await page.locator('.oxd-topbar-header-breadcrumb-module');
    await expect(HomePage).toBeVisible()

    await page.locator('.oxd-userdropdown-tab').click()
    await page.locator('a[href*="logout"]').click();
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })
})
