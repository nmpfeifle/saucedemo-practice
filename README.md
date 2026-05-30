# Playwright Take-Home Assessment

Welcome, and thank you for taking the time to complete this assessment.

## Getting Started

The full task description is in [ASSESSMENT.md](ASSESSMENT.md). Please read it before you begin.

## Prerequisites

- Node.js 18 or higher
- npm, yarn, or pnpm

## Setup

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/rdpfeifle/swag_labs_ecommerce.git
   cd swag_labs_ecommerce
   ```

2. Create a **new public repository** under your own GitHub account.

3. Reset the git history and connect to your new repo:

   ```bash
   rm -rf .git
   git init
   git remote add origin <your-new-repo-url>
   ```

4. Install dependencies:

   ```bash
   npm install
   npx playwright install
   ```

> **Please do not fork this repository.** Forks are publicly linked back to the original and visible to other candidates.

## Running Tests

Run the full suite:

```bash
npx playwright test
```

Run in headed mode:

```bash
npx playwright test --headed
```

View the HTML report after a run:

```bash
npx playwright show-report
```

## Project Structure

You are free to organize the project however you see fit.

## Submission

When you are finished:

1. Push your solution to a public GitHub repository
2. Make sure `npm install && npx playwright test` runs cleanly from a fresh clone
3. Include a `NOTES.md` with your trade-offs and reflections (see [ASSESSMENT.md](ASSESSMENT.md))

## Questions

If anything is unclear, please reach out before making assumptions.

Good luck.
