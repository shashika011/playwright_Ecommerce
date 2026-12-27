# Playwright Automation Generation Instructions

## Objective

Generate executable, maintainable Playwright Test automation for the test scenarios supplied by the user or stored in `test-scenarios/`.

Read every scenario completely before implementation. Do not invent requirements that are not present in the scenario. If a scenario file or required application detail is missing, identify the blocker instead of creating assumptions.

## Required workflow

1. Inspect the project, Playwright configuration, existing spec files, page objects, data helpers, and relevant scenario files.
2. Map each scenario ID to an automation test.
3. Reuse existing page objects, locators, methods, utilities, fixtures, and test data.
4. Add or extend POM and data-helper files only when reuse is not possible or an existing abstraction is incomplete.
5. Implement one test per scenario unless multiple scenarios are naturally and clearly combined.
6. Include meaningful test descriptions and scenario IDs, for example `[P01] loads the first page`.
7. Add assertions that validate the actual application behavior against the scenario's expected result.
8. Run the smallest relevant Playwright test command first, then run broader checks if needed.
9. Report the implementation summary and exact verification result.

## Implementation rules

- Use `@playwright/test` and JavaScript unless the project explicitly uses another language or framework.
- Follow the Page Object Model pattern.
- Keep locators and repeated interactions in page object classes.
- Keep page-independent assertions in spec files.
- Keep test data in existing `.data/` helpers or a separate data file when appropriate.
- Do not duplicate existing page methods or functionality.
- Do not modify unrelated files.
- Follow existing CommonJS/ESM conventions exactly within the project.
- Use descriptive names for tests, methods, variables, and files.
- Use stable locators such as roles, labels, IDs, or application-specific selectors.
- Prefer Playwright auto-waiting and explicit state waits over fixed delays.
- Do not use `waitForTimeout()` unless a specific synchronization need cannot be expressed with Playwright waits, and document the reason in code.
- Use `expect` for browser-state, UI, text, count, URL, and other observable validations.
- Use Playwright dialog APIs for alerts and confirm dialogs.
- Cleanly handle dropdowns, checkboxes, radio buttons, file uploads, API mocks, and loading states according to the application behavior.
- Use `page.route()` or `page.request` where scenarios require network control or API verification.
- Avoid console logging unless it is useful for test diagnostics.
- Preserve test isolation: initialize the required page state in `beforeEach` or within each test.
- Do not add hardcoded credentials or secrets. Reuse existing environment/configuration or data helpers.
- Do not add comments unless code behavior is not obvious.

## Scenario handling

- Treat scenario IDs as traceability identifiers in test names.
- Cover positive and negative scenarios without changing the application itself.
- If a negative scenario allows multiple valid UI behaviors (disabled, hidden, or unchanged), assert all supported behavior variants safely.
- Verify pagination and dynamic content settle before comparing or asserting values.
- For loading failures or network failures, use the appropriate Playwright mocking mechanism only when the scenario explicitly requires it.
- Do not implement a scenario if the required test environment or application support is unavailable; state that limitation explicitly.

## Before editing

Search and inspect:

- `test-scenarios/**/*.md`
- `tests/**/*.js`
- `.pages/**/*.js`
- `.data/**/*`
- `playwright.config.js`
- `package.json`

Do not overwrite existing tests. Extend or update them only when the request clearly requires it.

## Code completion and verification

- Verify imports and exports match existing module conventions.
- Verify no duplicate locator or helper implementation has been introduced.
- Run targeted tests with `npx playwright test <spec-file>`.
- Run `npx playwright test` for the complete suite when the targeted change is stable and the full suite is practical.
- If a test fails, diagnose it and fix the root cause rather than weakening assertions or hiding the failure.
- If the application is unavailable or a browser cannot start, report the exact command and environment error.

## Project structure

# Project Structure

- .data/
  - readLoginData.js
  - readItemSelect.js
- .pages/
  - Loginpage/
    - loginPage.js
  - HomePage/
    - SearchItem.js
  - CartPage/
    - cartPage.js
- .github/
  - workflows/
    - playwright.yml
- package.json
- playwright.config.js
- Instructions/
  - instruction.md
- playwright-report/
  - index.html
- skills/
  - pw-api-testing-skill/
    - SKILL.md
  - testcase-creator-skill/
    - SKILL.md
  - testplan-creator-skill/
    - SKILL.md
    - Test PlanExample.pdf
    - template.md
- test-results/
- test-scenarios/
  - product-list-pagination.md
- tests/
  - loginPage.spec.js
  - selectItem.spec.js
  - selectitemsPagination.spec.js
