import { Page, Locator } from '@playwright/test';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async click(locator: Locator | string) {
    if (typeof locator === 'string') {
      await this.page.click(locator);
    } else {
      await locator.click();
    }
  }

  async fill(locator: Locator | string, value: string | undefined) {
    if (value === undefined || value === null) {
      return;
    }
    if (typeof locator === 'string') {
      await this.page.fill(locator, value);
    } else {
      await locator.fill(value);
    }
  }

  async getText(locator: Locator | string): Promise<string> {
    if (typeof locator === 'string') {
      return await this.page.textContent(locator) || '';
    }
    return await locator.textContent() || '';
  }

  async waitForElement(locator: Locator | string) {
    if (typeof locator === 'string') {
      await this.page.waitForSelector(locator);
    } else {
      await locator.waitFor();
    }
  }

  async isVisible(locator: Locator | string): Promise<boolean> {
    if (typeof locator === 'string') {
      return await this.page.isVisible(locator);
    }
    return await locator.isVisible();
  }
}
