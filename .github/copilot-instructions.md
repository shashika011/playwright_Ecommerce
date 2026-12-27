
# Playwright Automation Project Instructions

## Project Overview
This is a Playwright JavaScript automation framework
covering UI and API testing.

## Architecture
- Use Page Object Model (POM).
- Keep page locators and page actions in page classes.
- Keep test scenarios inside the tests directory.
- Reuse fixtures for common test setup.
- Keep reusable functions inside utils.
- Separate test data from test implementation.

## UI Automation
- Use Playwright recommended locator strategies.
- Prefer getByRole, getByLabel and getByTestId.
- Avoid unnecessary hard-coded waits.
- Use assertions with expect().
- Follow existing naming conventions.

## API Automation
- Use Playwright APIRequestContext or the
  existing API utility layer.
- Validate HTTP status codes and response bodies.
- Cover positive and negative scenarios.
- Keep authentication and test data reusable.

## Coding Standards
- Use JavaScript and async/await.
- Avoid duplicate code.
- Follow existing framework patterns.
- Do not introduce unnecessary dependencies.
- Do not change existing functionality without approval.

## Validation
- Run relevant Playwright tests after changes.
- Check for linting or syntax errors.
- Explain all modified files.
- Do not commit or push without approval.
