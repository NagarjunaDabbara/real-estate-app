import { test, expect } from '@playwright/test';

test.describe('Property Grid', () => {
  
  test.beforeAll(async ({ request }) => {
    console.log("--- SETUP: Logging in ---");
    const loginRes = await request.post('http://localhost:5000/api/auth/login', {
      data: { email: 'john@example.com', password: 'secret123' }
    });
    
    let token;
    if (loginRes.ok()) {
      console.log("--- SETUP: Login successful ---");
      token = (await loginRes.json()).token;
    } else {
      console.log("--- SETUP: Login failed, registering instead ---");
      const regRes = await request.post('http://localhost:5000/api/auth/register', {
        data: { name: 'John Doe', email: 'john@example.com', password: 'secret123' }
      });
      token = (await regRes.json()).token;
    }

    console.log("--- SETUP: Creating property ---");
    const propRes = await request.post('http://localhost:5000/api/properties', {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        title: 'Playwright Test House',
        description: 'A house created by the test runner',
        price: 123456,
        address: '123 Test Lane',
        propertyType: 'House'
      }
    });
    
    console.log("--- SETUP: Property Creation Status:", propRes.status());
    if (!propRes.ok()) {
      console.log("--- SETUP: Property Creation Error:", await propRes.json());
    }
  });

  test('Should display property cards on the home page', async ({ page }) => {
    // Listen for API responses
    page.on('response', response => {
      if (response.url().includes('/api/properties')) {
        console.log('API STATUS:', response.status());
      }
    });

    await page.goto('/');
    
    // Wait for the grid with a 10s timeout
    const grid = page.locator('.property-grid');
    await expect(grid).toBeVisible({ timeout: 10000 });
    
    // Verify there are cards inside
    const cards = page.locator('.property-card');
    await expect(cards.first()).toBeVisible();
  });

  test('Should navigate to details page when a card is clicked', async ({ page }) => {
    await page.goto('/');
    
    // Wait for the first card to appear
    const firstCard = page.locator('.property-card').first();
    await expect(firstCard).toBeVisible({ timeout: 10000 });
    
    // Click it
    await firstCard.click();

    // Verify URL and details page
    await expect(page).toHaveURL(/.*\/property\/.+/);
    await expect(page.locator('.details-container')).toBeVisible();
  });
});