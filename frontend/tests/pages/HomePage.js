export class HomePage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('h1');
    this.propertyCards = page.locator('.property-card');
    this.addPropertyLink = page.locator('a[href="/add-property"]');
  }

  async goto() {
    await this.page.goto('/');
  }
}