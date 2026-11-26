# Mrctrdgtl UI Automation Framework

This is a UI test automation project built with Playwright, CucumberJS, and TypeScript. It validates the SauceDemo login, product, cart, and checkout journeys through Gherkin/BDD scenarios.

> The project scope covers UI tests only.

## Prerequisites

- Node.js 18 or later
- npm 9 or later
- Playwright browsers

Install the dependencies and browsers:

```sh
npm install
npx playwright install
```

## Environment variables

Define the target URL and the user credentials required by the scenarios before running the tests.

### macOS and VS Code

In VS Code, use `Cmd+Shift+P` to open **Preferences: Open User Settings (JSON)**, then add the following setting to `settings.json`. Open a new VS Code terminal after saving the change.

```json
"terminal.integrated.env.osx": {
  "QA_URL": "https://www.saucedemo.com/",
  "STANDARD_USERNAME": "standard_user",
  "STANDARD_PASSWORD": "secret_sauce",
  "LOCKEDOUT_USERNAME": "locked_out_user",
  "LOCKEDOUT_PASSWORD": "secret_sauce",
  "PROBLEM_USERNAME": "problem_user",
  "PROBLEM_PASSWORD": "secret_sauce",
  "PERFORMANCE_USERNAME": "performance_glitch_user",
  "PERFORMANCE_PASSWORD": "secret_sauce",
  "ERROR_USERNAME": "error_user",
  "ERROR_PASSWORD": "secret_sauce",
  "VISUAL_USERNAME": "visual_user",
  "VISUAL_PASSWORD": "secret_sauce"
}
```

Add this setting as a property of the existing JSON object in `settings.json`; separate it with a comma if the file already contains other settings. In CI, define the same values as secret environment variables. `.env` files are excluded from the repository and are not loaded automatically by this project.

## Project structure

```text
.
├── features/
│   ├── loginPage/                 # Login scenarios
│   ├── productPage/               # Product page scenarios
│   └── productCheckOutJourney/    # Cart and checkout journey
├── hooks/
│   └── globalHooks.ts             # Browser lifecycle and failure screenshots
├── pages/                         # Page Object classes
├── steps/                         # Cucumber step definitions
├── reports/                       # Generated HTML/JSON reports and screenshots
├── cucumber.js                    # Cucumber configuration
├── globalPagesSetup.ts            # Page object initialisation
├── package.json
└── tsconfig.json
```

## Running tests

Run all scenarios:

```sh
npm test
```

Run the smoke scenario that checks non-selected products are absent from the cart:

```sh
npm run test:smoke
```

Run the regression scenarios:

```sh
npm run test:tag
```

Script names and their scopes in `package.json`:

| Command | Scope |
| --- | --- |
| `npm test` | All Cucumber scenarios |
| `npm run test:smoke` | Scenario tagged `@otherProdouctNotSeen` |
| `npm run test:tag` | Scenarios tagged `@Regression` |

The `test:` prefix in `test:smoke` and `test:tag` is a naming convention only; the `--tags` argument determines which scenarios run. `npm test` is npm's default test command.

Run a specific feature file:

```sh
npx cucumber-js features/loginPage/loginPage.feature
```

Available tags include `@LoginPage`, `@ProductPage`, `@ProductCheckout`, `@Regression`, `@smoke`, `@checkout2Products`, and `@otherProdouctNotSeen`. For example:

```sh
npx cucumber-js --tags @ProductCheckout
```

## Reports

The following files are produced after each test run:

- `reports/cucumber-report.html`
- `reports/cucumber-report.json`

For a failed scenario, a screenshot is saved under `reports/screenshots/`. On macOS, open the HTML report with:

```sh
npm run Mac-open:report
```

## Technologies

- Playwright: browser automation
- CucumberJS: Gherkin scenario execution
- TypeScript: test and Page Object code
