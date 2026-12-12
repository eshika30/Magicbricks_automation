# Magicbricks Automation Framework (Playwright + Cucumber BDD + 4-Layer POM)

## 1. Project Overview
This project automates end-to-end UI testing for the **Magicbricks New Projects** directory and **Project Details Contact Form** using **JavaScript**, **Playwright**, **Cucumber BDD**, and a **Four-Layer Page Object Model (POM)** architecture.

It demonstrates:
- **Positive Testing** (`TC_01`, `TC_02`)
- **Negative Testing** (`TC_03`, `TC_04`)
- **Parameterized Testing** (`TC_05` with Scenario Outline & Examples)
- **Data-Driven Testing** (`TC_06` reading external JSON datasets)

---

## 2. Technology Stack
- **Language:** JavaScript (CommonJS)
- **Runtime:** Node.js
- **Browser Automation:** Playwright (`chromium`, `firefox`, `webkit`)
- **BDD Test Runner:** Cucumber (`@cucumber/cucumber`)
- **Design Pattern:** Four-Layer Page Object Model (BasePage → Page Objects → Action Classes → Step Definitions/Features)
- **Test Data:** External JSON (`test-data/contactTestData.json`)

---

## 3. Four-Layer Architecture

1. **Layer 1 – Base Class (`pages/BasePage.js`)**
   - Holds common Playwright browser/page operations (`navigateTo`, `clickElement`, `fillInput`, `selectOption`, `waitForVisible`, `waitForHidden`, `isVisible`, `getText`, `getCount`, `scrollIntoView`, `waitForTimeout`, `setPage`).
2. **Layer 2 – Object / Page Classes (`pages/NewProjectPage.js`, `pages/ProjectDetailsPage.js`)**
   - Extend `BasePage`.
   - Store **only** page-specific locators (CSS selectors & XPath) and dynamic locator helpers.
3. **Layer 3 – Action Classes (`actions/NewProjectActions.js`, `actions/ContactActions.js`)**
   - Implement reusable business workflows (applying filters, navigating to project details, validating contact forms).
   - Use Page Objects and `BasePage` methods.
4. **Layer 4 – Script / Test Layer (`features/newProjects.feature`, `step-definitions/newProjects.steps.js`)**
   - Gherkin feature file defines readable test scenarios.
   - Step definitions connect each Gherkin step to Action class methods.

---

## 4. Folder Structure

```text
├── actions/
│   ├── ContactActions.js        # Contact form workflows & validations
│   └── NewProjectActions.js     # New Projects directory & filter workflows
├── features/
│   └── newProjects.feature      # 6 Gherkin test cases (8 total executions)
├── pages/
│   ├── BasePage.js              # Common Playwright wrapper methods
│   ├── NewProjectPage.js        # New Projects page locators (CSS & XPath)
│   └── ProjectDetailsPage.js    # Project Details & Contact Form locators
├── reports/                     # Generated Cucumber HTML & JSON reports
├── screenshots/                 # Failure screenshots captured by hooks.js
├── step-definitions/
│   └── newProjects.steps.js     # Maps Gherkin steps to Action methods
├── support/
│   └── hooks.js                 # Browser lifecycle & object initialization
├── test-data/
│   └── contactTestData.json     # Valid & invalid contact form datasets
├── utils/
│   ├── browserUtils.js          # Launches Chromium / Firefox / WebKit
│   └── testData.js              # Loads & filters JSON test data
├── cucumber.js                  # Cucumber runner & report configuration
└── package.json                 # NPM scripts & dependencies
```

---

## 5. BasePage Responsibilities (`pages/BasePage.js`)
`BasePage` wraps common Playwright interactions so page and action classes do not repeat boilerplate code:
- `navigateTo(url)` – opens URLs with `domcontentloaded` wait.
- `clickElement(locator)` / `fillInput(locator, value)` / `selectOption(locator, value)` – waits for visibility before interacting.
- `waitForVisible(locator)` / `waitForHidden(locator)` / `isVisible(locator)` – safe visibility checks.
- `getText(locator)` / `getCount(locator)` – reads element text and counts.

---

## 6. Page Object Responsibilities (`pages/NewProjectPage.js`, `pages/ProjectDetailsPage.js`)
- Extend `BasePage`.
- Contain **only** locators (using CSS selectors, IDs, attributes, and XPath) and dynamic locator helpers (e.g., `getCityOptionLocator(city)`, `getBhkOptionLocator(bhkOption)`).
- `ProjectDetailsPage.setPage(page)` re-binds locators when a project opens in a new browser tab.

---

## 7. Action Class Responsibilities (`actions/NewProjectActions.js`, `actions/ContactActions.js`)
- **`NewProjectActions`**: Opens Magicbricks, navigates to New Projects, selects Mumbai, applies Budget/BHK/Possession filters, checks invalid budget ranges, tests restrictive filter combinations, and opens project details.
- **`ContactActions`**: Opens the Contact Seller form, fills inputs, validates mobile/email/mandatory-field errors, and keeps live contact submission disabled unless `ENABLE_CONTACT_SUBMIT=true`.

---

## 8. Step Definition Responsibilities (`step-definitions/newProjects.steps.js`)
- Connects every `Given`, `When`, `Then`, and `And` step in `features/newProjects.feature` to `this.newProjectActions` or `this.contactActions`.
- Loads external JSON datasets via `utils/testData.js` for `TC_02` and `TC_06`.

---

## 9. Browser Lifecycle (`support/hooks.js` & `utils/browserUtils.js`)
- **`BeforeAll`**: Ensures `screenshots/` and `reports/` directories exist.
- **`Before`**: Launches the browser (headed by default, supporting `chromium`, `firefox`, `webkit` via `BROWSER` env var), creates a `1366x768` context and page, and initializes `newProjectsPage`, `projectDetailsPage`, `newProjectActions`, and `contactActions`.
- **`After`**: Captures a screenshot on failure (safely skipping if the page is already closed) and closes the context and browser.

---

## 10. Positive Testing
- **`TC_01`**: Applies Budget (`15 Lac`–`40 Lac`), BHK (`1 BHK`), and Possession (`Within 2 years`) together and verifies the applied filter chips and matching listings.
- **`TC_02`**: Opens a project details page and validates the contact form with valid dummy data. Live submission is disabled by default unless `ENABLE_CONTACT_SUBMIT=true`.

---

## 11. Negative Testing
- **`TC_03`**: Attempts to set minimum budget (`50 Lac`) greater than maximum budget (`20 Lac`) and verifies the application prevents/resets the invalid range.
- **`TC_04`**: Applies a restrictive filter combination (`5 Lac–10 Lac`, `>5 BHK`, `1 yr`, `Pre-Launch`) and verifies that no exact matching project count is available.

---

## 12. Parameterized Testing
- **`TC_05`**: Uses a `Scenario Outline` with `Examples` (`1 BHK`, `2 BHK`, `3 BHK`) to run the same reusable BHK filter workflow 3 times.

---

## 13. Data-Driven Testing
- **`TC_06`**: Reads `invalidContact` datasets (`invalid_mobile`, `invalid_email`, `empty_fields`) from `test-data/contactTestData.json` and runs the contact validation workflow for each dataset with a clean form state.

---

## 14. Execution Commands

| Purpose | Command |
| :--- | :--- |
| Run all scenarios | `npm test` |
| Run safe scenarios (excludes `@SubmitContact`) | `npm run test:safe` |
| Run on Chromium | `npm run test:chrome` |
| Run on Firefox | `npm run test:firefox` |
| Run on WebKit | `npm run test:webkit` |
| Run Positive tests | `npm run test:chrome -- --tags "@Positive"` |
| Run Negative tests | `npm run test:chrome -- --tags "@Negative"` |
| Run Parameterized tests | `npm run test:chrome -- --tags "@Parameterized"` |
| Run Data-Driven tests | `npm run test:chrome -- --tags "@DataDriven"` |
| Run individual test (e.g. `TC_01`) | `npm run test:chrome -- --tags "@TC_01"` |

---

## 15. Reporting
Cucumber generates reports in the `reports/` folder (configured in `cucumber.js`):
- `reports/cucumber-report.html`
- `reports/cucumber-report.json`

Reports show total scenarios (`8` across the `6` test cases: `TC_01`=1, `TC_02`=1, `TC_03`=1, `TC_04`=1, `TC_05`=3, `TC_06`=1), passed, failed, skipped counts, step-level results, and failure screenshots.

---

## Property Valuation (Scenario 2 – Excel Data-Driven)
- **Feature File**: `features/PropertyValuation.feature` (single scenario `@TC_02_01`: `Check property valuation data sets from Excel`).
- **Workbook Data**: `test-data/PropertyTestData.xlsx` contains multiple datasets under `TestCaseID = TC_02_01` (`TC_02_01_A`, `TC_02_01_B`, `TC_02_01_C`) with columns `TestCaseID, DataSetID, ProjectName, PropertyType, BHK, SuperBuiltUpArea, AreaUnit, ExpectedResult`.
- **Expected Result (`Login` vs `Estimate`)**: Unauthenticated sessions are typically redirected to a login prompt (`Login`) after clicking `Get Estimate`. If you supply an optional Playwright storage state file via `PROPERTY_VALUATION_STORAGE_STATE=/path/to/state.json`, `hooks.js` loads it; if the file is missing, it logs a warning and launches cleanly without storage state.
- **Run Command**: `npx cucumber-js features/PropertyValuation.feature`
- **Focused Unit Tests**: `node --test tests/PropertyValuationAction.test.js`

---

## Complete Execution Flow (Beginner Summary)
1. You run `npm run test:safe` (or `npm test`).
2. `cucumber-js` reads `cucumber.js` and loads `support/hooks.js`, `step-definitions/newProjects.steps.js`, and `features/newProjects.feature`.
3. For each scenario, `Before` in `hooks.js` launches the browser and creates `NewProjectsPage`, `ProjectDetailsPage`, `NewProjectActions`, and `ContactActions`.
4. Each Gherkin step calls a method on `NewProjectActions` or `ContactActions`, which uses locators from the Page classes and common Playwright helpers from `BasePage`.
5. After each scenario, `After` in `hooks.js` takes a screenshot if it failed and closes the browser.
6. Cucumber writes the final summary and reports to `reports/`.
