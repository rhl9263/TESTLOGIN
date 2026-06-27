# ParaBank Automation Suite

This repository contains an end-to-end automation framework for the ParaBank application using Playwright, Cucumber BDD, and the Page Object Model (POM).

## Overview

The suite covers:
- Successful user registration and login
- Validation errors for missing required fields
- Invalid email format handling
- Invalid login attempts

## Tech Stack

- Playwright
- Cucumber BDD
- TypeScript
- Playwright BDD
- Page Object Model

## Prerequisites

Make sure you have the following installed:
- Node.js (recommended: 18 or newer)
- npm

## Installation

Install the dependencies:

```bash
npm install
```

## Running Tests

Run the BDD test suite:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open the Playwright HTML report:

```bash
npm run test:report
```

Run the Cucumber-style command directly:

```bash
npm run cucumber
```

## Project Structure

- `features/` - Cucumber feature files
- `step-definitions/` - BDD step implementations
- `pages/` - Page Object Model classes
- `utils/` - Helper utilities and generators
- `tests/` - Auto-generated test files from Playwright BDD
- `playwright-report/` - HTML report output
- `cucumber-report.html` - Cucumber HTML report

## Notes

- The Playwright configuration uses the ParaBank base URL and runs tests in Chromium.
- BDD feature files are linked to step definitions through Playwright BDD.
- Test data generation utilities are available under the `utils/` folder.
