# SQE Automation Framework

This project is a Playwright + Cucumber TypeScript automation framework for UI and API testing. It is built to execute BDD scenarios from feature files and run browser automation with Playwright, while also covering REST API checks with HTTP requests.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Environment Setup](#environment-setup)
3. [Project Structure](#project-structure)
4. [Running Tests](#running-tests)
5. [Git Workflow](#git-workflow)

## Prerequisites

Before starting, make sure the following tools are installed:

- Node.js 18+
- npm 9+
- Git
- Visual Studio Code
- Playwright Test
- CucumberJS
- TypeScript
- ts-node

Install the project dependencies with:

```sh
npm install
```

If you want to install dependencies manually:

```sh
npm install @playwright/test @cucumber/cucumber typescript ts-node @types/node @types/cucumber
```

## Environment Setup

### 1. Open the project in VS Code
Open the project folder using VS Code:

- File > Open Folder
- Select the project folder that contains this README

### 2. Install useful VS Code extensions
Recommended extensions:

- Cucumber (Gherkin) Full Support
- Playwright Test for VS Code
- npm
- NPM Intellisense
- Material Icon Theme
- Better Comments

### 3. Configure environment variables
This project includes login and checkout scenarios that rely on environment variables. Add the needed values in VS Code user settings or export them in the terminal before running tests.

Typical values include:

- STANDARD_USERNAME
- STANDARD_PASSWORD
- LOCKEDOUT_USERNAME
- LOCKEDOUT_PASSWORD
- PROBLEM_USERNAME
- PROBLEM_PASSWORD
- PERFORMANCE_USERNAME
- PERFORMANCE_PASSWORD
- ERROR_USERNAME
- ERROR_PASSWORD
- VISUAL_USERNAME
- VISUAL_PASSWORD

### 4. Verify the setup
Run the default test command to confirm the framework works:

```sh
npm test
```

## Project Structure

```text
.
├── features/
│   ├── loginPage/
│   ├── petStoreApi/
│   ├── productCheckOutJourney/
│   ├── productPage/
│   └── ...
├── hooks/
│   └── globalHooks.ts
├── pages/
│   ├── BasePage.ts
│   ├── CheckoutCompletePage.ts
│   ├── CheckoutOverviewPage.ts
│   ├── CheckoutYourInformationPage.ts
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   └── YourCartPage.ts
├── steps/
│   ├── loginPage/
│   ├── productsPage/
│   ├── petStoreApi/
│   └── ...
├── utilities/
│   ├── Browserutility.ts
│   └── qa-data-reader.ts
├── data/
│   └── qa_data.json
├── reports/
│   ├── cucumber-report.html
│   ├── cucumber-report.json
│   └── screenshots/
├── package.json
├── cucumber.js
├── tsconfig.json
├── globalPagesSetup.ts
├── README.md
└── .gitignore
```

### Key folders

#### features/
This folder stores all Gherkin feature files.

Examples in this project:
- loginPage
- productPage
- petStoreApi
- productCheckOutJourney

#### hooks/
This folder contains browser setup and global test lifecycle hooks.

#### pages/
This folder contains page object classes used for UI automation.

#### steps/
This folder contains step definition files that map feature text to code.

#### utilities/
This folder contains helper utilities such as browser helpers and data readers.

#### data/
This folder stores JSON data used by the tests.

#### reports/
This folder stores generated HTML and JSON reports and screenshots.

## Running Tests

### Run all tests
```sh
npm test
```

### Run only smoke-tagged tests
```sh
npm run test:smoke
```

### Run only a specific tag
```sh
npx cucumber-js --tags @RegressionPCrud
```

### Run a specific feature file
```sh
npx cucumber-js features/petStoreApi/petStoreApi.feature --require-module ts-node/register --require "./steps/**/*.ts" --require "./hooks/**/*.ts"
```

### Open the HTML report
```sh
npm run Mac-open:report
```

## Current Project Coverage

This workspace contains both UI automation and API automation.

### UI tests
Examples include:
- login scenarios
- product page validation
- cart and checkout flow

### API tests
The PetStore CRUD scenario is implemented in:
- [features/petStoreApi/petStoreApi.feature](features/petStoreApi/petStoreApi.feature)
- [steps/petStoreApi/PetStoreApiStepDef.ts](steps/petStoreApi/PetStoreApiStepDef.ts)


## Notes

This framework uses a BDD approach with:

- Feature files written in Gherkin
- Step definitions written in TypeScript
- Playwright used for browser automation and API requests
- Cucumber used for scenario execution
- HTML and JSON reports generated under the reports folder

This project is a practical automation setup for web UI and API validation scenarios.
