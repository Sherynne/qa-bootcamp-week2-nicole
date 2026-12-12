
import { Locator, Page } from '@playwright/test';

// Page object for searching products on the home page
export class ProductSearchPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator;
  readonly productNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.searchCaption = page.getByTestId('search_completed');
    this.productNames = page.getByTestId('product-name');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  // Waits for the search response, not for a number of seconds,
  // so the test cannot read the old product list
  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    const searchResponse = this.page.waitForResponse(
      (response) => response.url().includes('/products/search') && response.ok()
    );
    await this.searchButton.click();
    await searchResponse;
  }
}