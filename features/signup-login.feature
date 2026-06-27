Feature: ParaBank Sign Up and Login Flow

  Scenario: Successful user registration and login
    Given user navigates to ParaBank homepage
    When user clicks on Register link
    And user fills registration form with valid data
    And user submits registration
    Then user should see registration success message
    When user navigates to login page
    And user enters registered credentials
    And user submits login
    Then user should be logged in successfully
    And user should see account balance on overview page

  Scenario: Registration with missing required fields
    Given user navigates to ParaBank homepage
    When user clicks on Register link
    And user fills registration form with missing required fields
    And user submits registration
    Then user should see validation error message

  Scenario: Registration with invalid email format
    Given user navigates to ParaBank homepage
    When user clicks on Register link
    And user fills registration form with invalid email
    And user submits registration
    Then user should see validation error message

  Scenario: Login with invalid credentials
    Given user navigates to ParaBank homepage
    When user navigates to login page
    And user enters invalid username and password
    And user submits login
    Then user should see login error message
