# Playwright Take-Home Assessment

## Context

You're joining the QA team supporting an e-commerce storefront. The product team is preparing for a release and needs an automated test suite to give us confidence before shipping.

**Target site:** https://www.saucedemo.com/

Credentials and accepted users are listed on the login page itself.

## Time Budget

We expect this to take approximately **4 hours**. Please do not spend more than 6.

If you run out of time, that's fine — document what you would have done next in `NOTES.md`.

## Tech Stack

- Playwright
- TypeScript or JavaScript (your choice)

## Tasks

### Task 1 — Login

Cover the login experience, including both successful and unsuccessful scenarios.

### Task 2 — Cart

A user should be able to add and remove items from their cart. The cart state should remain accurate throughout the session.

### Task 3 — Checkout

Verify a user can complete a purchase from start to finish.

Verify if the checkout summary calculates subtotal, tax, and total to see if these values are accurate for different cart contents.

### Task 4 — Product Sorting

The inventory page supports multiple sort options. Ensure they all behave correctly.

### Task 5 — Exploratory (Bonus)

Not all user accounts behave the same way. Investigate the non-standard accounts and write tests that surface any issues you find. Document what you discovered.

## Deliverables

1. A public GitHub repository containing your solution
2. A `README.md` explaining how to install dependencies and run the tests
3. A `NOTES.md` covering:
   - Trade-offs you made
   - What you would improve with more time
   - Anything you found interesting or surprising

## Evaluation

We will be looking at:

- Test reliability and determinism
- Quality of selectors and assertions
- Code organization and readability
- Judgment in deciding what to test
- Clarity of your written notes

## Submission

Send us the link to your repository when you're done.

If anything is unclear, please reach out before making assumptions.

Good luck.
