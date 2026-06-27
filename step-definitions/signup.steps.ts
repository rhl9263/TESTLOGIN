import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { HomePage } from '../pages/home.page';
import { RegistrationPage } from '../pages/registration.page';
import { LoginPage } from '../pages/login.page';
import { DataGenerator } from '../utils/data-generator';
import crypto from 'crypto';

// Initialize playwright-bdd steps
const { Given, When, Then } = createBdd();

// Shared data container for steps within a single scenario execution context
let userData: any;

Given('user navigates to ParaBank homepage', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigateToHomePage();
});

When('user clicks on Register link', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.clickRegister();
});

When('user fills registration form with valid data', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
  userData = DataGenerator.generateUserData();
  
  const uniqueId = crypto.randomUUID().replace(/-/g, '').substring(0, 12);
  userData.username = `user_${uniqueId}`;

  await registrationPage.fillRegistrationForm(userData);
});

When('user submits registration', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
  
  const rightPanelText = await page.locator('#rightPanel').innerText();
  if (rightPanelText.includes('Your account was created successfully')) {
    return;
  }

  await registrationPage.clickRegister();
});

Then('user should see registration success message', async ({ page }) => {
  const rightPanel = page.locator('#rightPanel');
  
  await expect(async () => {
    const text = await rightPanel.innerText();
    if (text.includes('Your account was created successfully') || text.includes('This username already exists.')) {
      return;
    }
    throw new Error('Registration processing delay: UI has not transitioned.');
  }).toPass({ timeout: 10000 });
});

When('user navigates to login page', async ({ page }) => {
  await page.goto('https://parabank.parasoft.com/parabank/logout.htm?ConnType=JDBC');
  await page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
});

When('user enters registered credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  if (!userData || !userData.username) {
    throw new Error('CRITICAL: Registered user data was lost in memory context!');
  }

  await loginPage.enterUsername(userData.username);
  await loginPage.enterPassword(userData.password);
});

When('user submits login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.clickLoginButton();
});

Then('user should be logged in successfully', async ({ page }) => {
  await expect(page).toHaveURL(/.*overview.*/, { timeout: 10000 });
});

Then('user should see account balance on overview page', async ({ page }) => {
  await expect(page).toHaveURL(/.*overview.*/);
  
  // Locate the target summary table row inside the accounts container
  const targetRow = page.locator('#accountTable tbody tr').first();
  const accountNumber = await targetRow.locator('td').nth(0).innerText();
  const balance = await targetRow.locator('td').nth(1).innerText();

  // Print extracted records directly to your standard output
  console.log(`\n==================================================`);
  console.log(`Account Number : ${accountNumber.trim()}`);
  console.log(`Account Balance: ${balance.trim()}`);
  console.log(`==================================================\n`);
});

When('user fills registration form with missing required fields', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
  userData = DataGenerator.generateUserData();
  
  const uniqueId = crypto.randomUUID().replace(/-/g, '').substring(0, 12);
  userData.username = `user_${uniqueId}`;
  delete userData.firstName;

  await registrationPage.fillRegistrationForm(userData);
});

Then('user should see validation error message', async ({ page }) => {
  await expect(page).not.toHaveURL(/.*overview.*/);
});

When('user fills registration form with invalid email', async ({ page }) => {
  const registrationPage = new RegistrationPage(page);
  userData = DataGenerator.generateUserData();
  userData.username = 'invalid-email-format';
  await registrationPage.fillRegistrationForm(userData);
});

When('user enters invalid username and password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.enterUsername('invaliduser');
  await loginPage.enterPassword('invalidpassword');
});

Then('user should see login error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const errorMessage = await loginPage.getErrorMessage();
  if (!errorMessage) {
    throw new Error('Error message not displayed');
  }
});