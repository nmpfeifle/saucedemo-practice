import { test, expect } from "@playwright/test";

test.describe("Primary Tasks (#1-#4)", () => {
  // This needs to execute at the beginning of each test
  test.beforeEach(async ({page}) => {
    //Open the URL and verify that the page is open
    await page.goto("https://www.saucedemo.com");
    await expect(page).toHaveTitle("Swag Labs");
  });

  test("Task 1 - Login", async ({page}) => {
    // Unsuccessful Login
    await failed_login(page);
    await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: Username and password do not match any user in this service");

    // Successful Login
    await standard_login(page);
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  });

  test("Task 2 - Cart", async ({page}) => {
    // Standard Login
    await standard_login(page);

    // Check that adding each item updates the cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    // Check that removing each item updates the cart
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="remove-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="remove-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="remove-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="remove-sauce-labs-onesie"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).not.toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();

    await page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).not.toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).not.toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).not.toBeVisible();
    await page.locator('[data-test="continue-shopping"]').click();
  });

  test("Task 3 - Checkout", async ({page}) => {
    // Standard Login
    await standard_login(page);

    // Try checking out 1 item
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Backpackcarry.')).toBeVisible();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('firstName');
    await page.locator('[data-test="lastName"]').fill('lastName');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText("Item total: $29.99");
    await expect(page.locator('[data-test="tax-label"]')).toHaveText("Tax: $2.40");
    await expect(page.locator('[data-test="total-label"]')).toHaveText("Total: $32.39");
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText("Thank you for your order!");
    await page.locator('[data-test="back-to-products"]').click();

    // Try checking out 2 items
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Bike LightA red')).toBeVisible();
    await expect(page.getByText('1Sauce Labs Bolt T-ShirtGet')).toBeVisible();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('firstName');
    await page.locator('[data-test="lastName"]').fill('lastName');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText("Item total: $25.98");
    await expect(page.locator('[data-test="tax-label"]')).toHaveText("Tax: $2.08");
    await expect(page.locator('[data-test="total-label"]')).toHaveText("Total: $28.06");
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText("Thank you for your order!");
    await page.locator('[data-test="back-to-products"]').click();

    // Try checking out 3 items
    await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
    await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.getByText('1Sauce Labs Fleece JacketIt\'s')).toBeVisible();
    await expect(page.getByText('1Sauce Labs OnesieRib snap')).toBeVisible();
    await expect(page.getByText('1Test.allTheThings() T-Shirt')).toBeVisible();
    await page.locator('[data-test="checkout"]').click();
    await page.locator('[data-test="firstName"]').fill('firstName');
    await page.locator('[data-test="lastName"]').fill('lastName');
    await page.locator('[data-test="postalCode"]').fill('12345');
    await page.locator('[data-test="continue"]').click();
    await expect(page.locator('[data-test="subtotal-label"]')).toHaveText("Item total: $73.97");
    await expect(page.locator('[data-test="tax-label"]')).toHaveText("Tax: $5.92");
    await expect(page.locator('[data-test="total-label"]')).toHaveText("Total: $79.89");
    await page.locator('[data-test="finish"]').click();
    await expect(page.locator('[data-test="complete-header"]')).toHaveText("Thank you for your order!");
    await page.locator('[data-test="back-to-products"]').click();
  });

  test("Task 4 - Product Sorting", async ({page}) => {
    // Standard Login
    await standard_login(page);
    
    // Ensure that the page sorts ALPHABETICALLY properly
    await page.locator('[data-test="product-sort-container"]').selectOption('az');
    const itemNames = await page.locator(".inventory_item_name ").allTextContents();
    const sortedNames = [...itemNames].sort((a,b)=>a.localeCompare(b));
    expect(itemNames).toEqual(sortedNames);

    // Ensure that the page sorts ALPHABETICALLY (REVERSE) properly
    await page.locator('[data-test="product-sort-container"]').selectOption('za');
    const itemNames2 = await page.locator(".inventory_item_name ").allTextContents();
    const sortedNames2 = [...itemNames].sort((a,b)=>b.localeCompare(a));
    expect(itemNames2).toEqual(sortedNames2);

    // Ensure that the page sorts BY PRICE (ASCENDING) properly
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
    const itemPrices = await page.locator(".inventory_item_price ").allTextContents();
    const numericPrices = itemPrices.map((price => parseFloat(price.replace(/[^0-9.]+/g, ""))))
    const sortedPrices = [...numericPrices].sort((a,b)=>a-b)
    expect(numericPrices).toEqual(sortedPrices)

    // Ensure that the page sorts BY PRICE (DESCENDING) properly
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');
    const itemPrices2 = await page.locator(".inventory_item_price ").allTextContents();
    const numericPrices2 = itemPrices2.map((price => parseFloat(price.replace(/[^0-9.]+/g, ""))))
    const sortedPrices2 = [...numericPrices2].sort((a,b)=>b-a)
    expect(numericPrices2).toEqual(sortedPrices2)
  });
});

// test.describe("Secondary Tasks (#5)", () => {
//   // This needs to execute at the beginning of each test
//   test.beforeEach(async ({page}) => {
//     //Open the URL and verify that the page is open
//     await page.goto("https://www.saucedemo.com");
//     await expect(page).toHaveTitle("Swag Labs");
//   });

//   // 
// });


//////////////////////
// Function Library //
//////////////////////
async function failed_login(page) {
  // Provide a bad username/password combo
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('wrong_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function standard_login(page) {
  // Provide the Standard username/password combo
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function locked_out_user_login(page) {
  // Provide the Locked Out username/password combo
  await page.locator('[data-test="username"]').fill('locked_out_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function problem_user_login(page) {
  // Provide the Problem username/password combo
  await page.locator('[data-test="username"]').fill('problem_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function performance_glitch_user_login(page) {
  // Provide the Performance Glitch username/password combo
  await page.locator('[data-test="username"]').fill('performance_glitch_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function error_user_login(page) {
  // Provide the Error username/password combo
  await page.locator('[data-test="username"]').fill('error_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}

async function visual_user_login(page) {
  // Provide the Visual username/password combo
  await page.locator('[data-test="username"]').fill('visual_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
}