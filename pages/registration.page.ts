import { Page, Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class RegistrationPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipInput: Locator;
  readonly phoneInput: Locator;
  readonly ssnInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly registerButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[id="customer.firstName"]');
    this.lastNameInput = page.locator('[id="customer.lastName"]');
    this.addressInput = page.locator('[id="customer.address.street"]');
    this.cityInput = page.locator('[id="customer.address.city"]');
    this.stateInput = page.locator('[id="customer.address.state"]');
    this.zipInput = page.locator('[id="customer.address.zipCode"]');
    this.phoneInput = page.locator('[id="customer.phoneNumber"]');
    this.ssnInput = page.locator('[id="customer.ssn"]');
    this.usernameInput = page.locator('[id="customer.username"]');
    this.passwordInput = page.locator('[id="customer.password"]');
    this.confirmPasswordInput = page.locator('[id="repeatedPassword"]');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.logoutButton = page.getByRole('link', { name: 'Log Out' });
  }

  async fillRegistrationForm(userData: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    phone: string;
    ssn: string;
    username: string;
    password: string;
  }) {
    await this.fill(this.firstNameInput, userData.firstName);
    await this.fill(this.lastNameInput, userData.lastName);
    await this.fill(this.addressInput, userData.address);
    await this.fill(this.cityInput, userData.city);
    await this.fill(this.stateInput, userData.state);
    await this.fill(this.zipInput, userData.zip);
    await this.fill(this.phoneInput, userData.phone);
    await this.fill(this.ssnInput, userData.ssn);
    await this.fill(this.usernameInput, userData.username);
    await this.fill(this.passwordInput, userData.password);
    await this.fill(this.confirmPasswordInput, userData.password);
  }

  async clickRegister() {
    await this.click(this.registerButton);
  }

  async clickLogout() {
    await this.click(this.logoutButton);
  }

  async getSuccessMessage(): Promise<string> {
    return await this.getText('.title');
  }
}
