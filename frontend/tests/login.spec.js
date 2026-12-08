import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';

test.describe('UI Authentication', () => {
  test('Should log in successfully and show the dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // 1. Go to the login page
    await loginPage.goto();

    // 2. Fill out the form using our Page Object method
    await loginPage.login('john@example.com', 'secret123');

    // 3. Verify we are redirected to the Home page
    await expect(page).toHaveURL('http://localhost:5173/');
    
    // 4. Verify the header and the "Add Property" link are visible
    await expect(homePage.header).toContainText('Available Properties');
    await expect(homePage.addPropertyLink).toBeVisible();
  });

  test('Should show an error for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    
    await loginPage.goto();
    await loginPage.login('wrong@example.com', 'wrongpassword');

    // Expect the red error message to appear
    const errorMsg = page.locator('#root > div > div > div.auth-error');
    await expect(errorMsg).toContainText('Invalid email or password');
  });
});