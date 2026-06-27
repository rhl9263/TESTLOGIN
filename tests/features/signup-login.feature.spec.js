// Generated from: features/signup-login.feature
import { test } from "playwright-bdd";

test.describe('ParaBank Sign Up and Login Flow', () => {

  test('Successful user registration and login', async ({ Given, When, Then, And, page }) => { 
    await Given('user navigates to ParaBank homepage', null, { page }); 
    await When('user clicks on Register link', null, { page }); 
    await And('user fills registration form with valid data', null, { page }); 
    await And('user submits registration', null, { page }); 
    await Then('user should see registration success message', null, { page }); 
    await When('user navigates to login page', null, { page }); 
    await And('user enters registered credentials', null, { page }); 
    await And('user submits login', null, { page }); 
    await Then('user should be logged in successfully', null, { page }); 
    await And('user should see account balance on overview page', null, { page }); 
  });

  test('Registration with missing required fields', async ({ Given, When, Then, And, page }) => { 
    await Given('user navigates to ParaBank homepage', null, { page }); 
    await When('user clicks on Register link', null, { page }); 
    await And('user fills registration form with missing required fields', null, { page }); 
    await And('user submits registration', null, { page }); 
    await Then('user should see validation error message', null, { page }); 
  });

  test('Registration with invalid email format', async ({ Given, When, Then, And, page }) => { 
    await Given('user navigates to ParaBank homepage', null, { page }); 
    await When('user clicks on Register link', null, { page }); 
    await And('user fills registration form with invalid email', null, { page }); 
    await And('user submits registration', null, { page }); 
    await Then('user should see validation error message', null, { page }); 
  });

  test('Login with invalid credentials', async ({ Given, When, Then, And, page }) => { 
    await Given('user navigates to ParaBank homepage', null, { page }); 
    await When('user navigates to login page', null, { page }); 
    await And('user enters invalid username and password', null, { page }); 
    await And('user submits login', null, { page }); 
    await Then('user should see login error message', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features/signup-login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user navigates to ParaBank homepage","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user clicks on Register link","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user fills registration form with valid data","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user submits registration","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then user should see registration success message","stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user navigates to login page","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And user enters registered credentials","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And user submits login","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"Then user should be logged in successfully","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And user should see account balance on overview page","stepMatchArguments":[]}]},
  {"pwTestLine":19,"pickleLine":15,"tags":[],"steps":[{"pwStepLine":20,"gherkinStepLine":16,"keywordType":"Context","textWithKeyword":"Given user navigates to ParaBank homepage","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When user clicks on Register link","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"And user fills registration form with missing required fields","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And user submits registration","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"Then user should see validation error message","stepMatchArguments":[]}]},
  {"pwTestLine":27,"pickleLine":22,"tags":[],"steps":[{"pwStepLine":28,"gherkinStepLine":23,"keywordType":"Context","textWithKeyword":"Given user navigates to ParaBank homepage","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When user clicks on Register link","stepMatchArguments":[]},{"pwStepLine":30,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"And user fills registration form with invalid email","stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And user submits registration","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":27,"keywordType":"Outcome","textWithKeyword":"Then user should see validation error message","stepMatchArguments":[]}]},
  {"pwTestLine":35,"pickleLine":29,"tags":[],"steps":[{"pwStepLine":36,"gherkinStepLine":30,"keywordType":"Context","textWithKeyword":"Given user navigates to ParaBank homepage","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":31,"keywordType":"Action","textWithKeyword":"When user navigates to login page","stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"And user enters invalid username and password","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":33,"keywordType":"Action","textWithKeyword":"And user submits login","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":34,"keywordType":"Outcome","textWithKeyword":"Then user should see login error message","stepMatchArguments":[]}]},
]; // bdd-data-end