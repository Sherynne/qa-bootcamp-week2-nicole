# QA Bootcamp Week 2 Starter

This is the starting point for Week 2 of the QA bootcamp. During the week you will use it to practise:

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

There are no tests in this repo. You will write them during the week.

## Prerequisites

Install these before you start:

- [Node.js](https://nodejs.org/) (the current LTS version)
- [Git](https://git-scm.com/)
- [VS Code](https://code.visualstudio.com/)

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   cd qa-bootcamp-week2-starter
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

> **Warning:** never commit `.env`. It is where your own settings and, later in the course, your secrets (keys, tokens, passwords) live. It is listed in `.gitignore` so Git ignores it. Do not remove it from there.

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Your Playwright tests. It is empty for now; you will add tests during the week. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |

## Scripts

- `npm run check`: checks your `.env` and that you can reach the Toolshop API.
- `npm test`: runs the Playwright tests in `tests/`.

# Week 2 – Day 6: TypeScript Basics

## TypeScript Exercises

The `src/ts-basics/` folder contains exercises covering:
- Type aliases
- Functions
- Objects
- Optional chaining
- Tuples
- Union types

## Profile Validator

The `src/ts-basics/profile-validator.ts` file defines a `UserProfile` type and an `isNotified()` function.

The function checks whether notifications are enabled and safely returns `false` when settings or notification properties are missing.

**How to run:**

```bash
npx tsx src/ts-basics/profile-validator.ts
```

**Expected output:**

```text
User 1: true
User 2: false
User 3: false
```

# Week 2 Day 7 – Toolshop UI Testing

## Project Overview
This project contains three automated UI tests written using Playwright and TypeScript against the Practice Software Testing Toolshop application.

## Application Under Test
https://with-bugs.practicesoftwaretesting.com/

## Test Scenarios

| # | Test Scenario | Expected Result |
|---|---|---|
| 1 | Verify homepage title | Homepage displays the expected title |
| 2 | Search for pliers | All returned products contain "pliers" in their names |
| 3 | Invalid login | Login is rejected with the message "Invalid email or password" |

## Tools and Technologies
- Playwright
- TypeScript
- Node.js
- Git and GitHub

## Running the Tests

```bash
npx playwright test tests/toolshop.spec.ts
```

Run with browser visible:

```bash
npx playwright test tests/toolshop.spec.ts --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## Test Results
All three UI test scenarios passed in the latest test run.

---
# Week 2 – Day 8: Playwright UI and API Testing

## 1. API Testing
- Created an API test using Playwright's `request` fixture.
- Sent a GET request to the Toolshop API.
- Added assertions to validate the HTTP response status and response data.

## 2. Page Object Model (POM)
- Created `pages/search-page.ts`.
- Implemented a reusable `SearchPage` class using TypeScript and Playwright.
- Defined locators for the search input, search button, product cards, and no-results message.
- Implemented reusable methods for opening the application, searching for products, and validating search results.

## 3. Search Test Using Page Object Model
**File:** `tests/search.spec.ts`

- Created a test for searching for an unavailable product using the search term `fork jembe`.
- Instantiated the `SearchPage` class.
- Reused the `open()`, `searchFor()`, `expectNoResultsMessage()`, and `expectNoProductsListed()` methods.
- Used Playwright assertions to validate the search outcome.

## 4. Toolshop UI Tests
**File:** `tests/toolshop.spec.ts`

Implemented UI tests against the Toolshop application with known bugs:

- **Home page title:** Verified the expected page title.
- **Product search:** Searched for `pliers` and validated that returned product names contain the search term.
- **Search completion:** Used the `search_completed` attribute and searched-results heading to verify that results had loaded.
- **Invalid login:** Submitted invalid credentials and verified that the application displayed an error message.

## 5. Playwright Features Practised
- `test.describe()` for grouping related tests.
- `expect()` assertions and configured timeouts.
- Role-based locators using `getByRole()`.
- Text and placeholder-based locators.
- CSS attribute selectors.
- Locator filtering and iteration.
- Asynchronous UI validation.

## Tools and Technologies
- Visual Studio Code
- Playwright
- TypeScript
- REST API
- Git and GitHub

