# QA  – Playwright UI and API Testing

## Overview

This repository contains automated UI and API tests for the Practice Software Testing Toolshop application.

The test suite uses Playwright and TypeScript to cover:

- UI testing
- Product search
- Authentication
- Page Object Model (POM)
- REST API testing
- Cart creation, product addition, and cleanup
- Negative API testing

## Prerequisites

- Node.js (LTS)
- npm
- Git

Clone the repository and enter its directory:

```bash
git clone https://github.com/Sherynne/qa-bootcamp-week2-nicole.git
cd qa-bootcamp-week2-nicole
```

## Setup and Running Tests

### Step 1: Install dependencies and Chromium

```bash
npm install
npx playwright install chromium
```

### Step 2: Configure environment variables

Copy `.env.example` to `.env`.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Mac/Linux:

```bash
cp .env.example .env
```

### Step 3: Run the complete test suite

```bash
npm test
```

## Project Structure

```text
pages/
  search-page.ts

tests/
  toolshop.spec.ts
  search.spec.ts
  products-api.test.ts
  cart-api.spec.ts
```

## Technologies

- TypeScript
- Playwright
- REST API
- Page Object Model
- Git and GitHub

## Available Scripts

| Command | Purpose |
|---|---|
| `npm test` | Runs the complete Playwright test suite |
| `npm run check` | Checks the project setup and API connectivity |

## Security

Never commit `.env` or expose passwords, API keys, or access tokens. The `.env` file is excluded through `.gitignore`.
