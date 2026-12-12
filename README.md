# Week 2 – Day 10: UI & API Test Automation

## Overview

Day 10 focused on selecting test cases for automation, applying the two automation gates, and implementing two tests using Playwright. The goal was to cover both UI and API testing while keeping the tests reliable, maintainable and easy to understand.

## Test Case Selection

I selected two cases for automation:

| Test Case | Description | Type |
|---|---|---|
| C1 | Search by product name | UI |
| C4 | Add a product to a cart | API |

I chose these cases because they cover two important shopping activities: finding a product and adding it to a cart. They also allowed me to practise both Page Object Model implementation and API testing.

The remaining cases were left out because of known application defects, overlapping coverage or limited value as separate automated tests.

## Automated Tests

### C1 – Search by name (UI)

- Implemented using the Page Object Model.
- Searches for products using the term `pliers`.
- Checks that every displayed product name matches the search term.
- Uses Playwright assertions and waits for the search response rather than fixed delays.

**Files:**
- `pages/ProductSearchPage.ts`
- `tests/c1-search-by-name.spec.ts`

### C4 – Add to a cart (API)

- Uses Playwright's API request fixture.
- Creates a new cart.
- Retrieves a valid product ID from the product list.
- Adds the product to the cart.
- Retrieves the cart again to verify the product and quantity.
- Deletes the created cart during cleanup.

**Files:**
- `tests/C4-add-to-cart.spec.ts`
- `tests/helpers/cartApi.ts`

## Flakiness Drill

I also worked on identifying and fixing a flaky test.

The drill included:
- Running a deliberately broken test.
- Observing how timing issues affect test results.
- Comparing the fixed and unfixed implementations.
- Using Playwright assertions instead of fixed waits.

**Files:**
- `tests/drill/drill-fixed.spec.ts`
- `tests/drill/drill-unfixed.spec.ts`
- `tests/drill/index.html`

## Failure Diagnosis

I deliberately changed the C1 search button locator to an incorrect value to observe how the test would fail.

Using the Playwright trace, I identified that the page loaded successfully and the Search button was visible, but the test was waiting for an incorrect locator. I classified this as a test failure rather than an application failure.

## Test Execution

The full Playwright suite passed before the intentional drill changes.

**Execution result:**
- Total tests: 9
- Passed: 9
- Failed: 0

## Key Learnings

- Applying automation gates before selecting test cases.
- Writing test-design notes before implementation.
- Using Page Object Model for UI automation.
- Using Playwright's request fixture for API testing.
- Verifying API data beyond status codes.
- Avoiding fixed waits and reducing flaky tests.
- Using Playwright traces to diagnose failures.
- Cleaning up test data after API tests.

