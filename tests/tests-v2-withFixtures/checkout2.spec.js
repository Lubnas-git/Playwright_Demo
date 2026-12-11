import { test, expect } from '../../Fixtures/InventoryFixture';
import { CheckoutPage } from "../../pages/checkout";

let checkout, checkoutBtn, continueBtn, finishBtn, firstName, lastName, zipCode;

test.beforeEach(async ({ Inventory }) => {
  checkout = new CheckoutPage(Inventory.page);
  checkoutBtn = checkout.checkout_Btn;
  continueBtn = checkout.continue_Btn;
  finishBtn = checkout.finish_Btn;
  firstName = checkout.first_Name;
  lastName = checkout.last_Name;
  zipCode = checkout.zip_Code;
});

test("TC-CH01 - Checkout with valid info", async ({Inventory}) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.inventory_items.nth(1).getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);
  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await continueBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-two/);
  await expect(Inventory.page.getByText("Overview")).toBeVisible();

  await expect(Inventory.item_name.first()).toBeVisible();
  await expect(Inventory.item_name.nth(1)).toBeVisible();

  await finishBtn.click();

  await expect(Inventory.page.getByText("Thank you for your order!")).toBeVisible();
});

test("TC-CH02 - Empty first name", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  await firstName.fill("");

  await continueBtn.click();

  await expect(Inventory.page.getByText("Error: First Name is required")).toBeVisible();
});
test("TC-CH03 - Empty Last name", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  await firstName.fill("John");

  await lastName.fill("");

  await continueBtn.click();

  await expect(Inventory.page.getByText("Error: Last Name is required")).toBeVisible();
});

test("TC-CH04 - Empty ZIP code", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  await firstName.fill("John");

  await lastName.fill("Doe");

  await zipCode.fill("");

  await continueBtn.click();

  await expect(Inventory.page.getByText("Error: Postal Code is required")).toBeVisible();
});

test("TC-CH05 - All fields empty", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  await firstName.fill("");

  await lastName.fill("");

  await zipCode.fill("");

  await continueBtn.click();

  await expect(Inventory.page.getByText("Error: First Name is required")).toBeVisible();
});

test("TC-CH06 - Overview totals", async ({ Inventory }) => {
  let firstItemPriceText = await Inventory.inventory_items.first().locator(".inventory_item_price").textContent();

  let firstItemPrice = parseFloat(firstItemPriceText.replace("$", ""));

 // console.log("first: " + firstItemPrice);

  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  let secondItemPriceText = await Inventory.inventory_items.nth(1).locator(".inventory_item_price").textContent();

  let secondItemPrice = parseFloat(secondItemPriceText.replace("$", ""));

  //console.log("Second: " + secondItemPrice);

  await Inventory.inventory_items.nth(1).getByRole("button", { name: "Add to cart" }).click();

  let subtotal = firstItemPrice + secondItemPrice;
  let roundedSubtotalNumber = Number(subtotal.toFixed(2));
 // console.log("Rounded sub: " + roundedSubtotalNumber);

  let tax = subtotal * 0.08;
  let roundedTaxNumber = Number(tax.toFixed(2));
 // console.log("Rounded tax: " + roundedTaxNumber);

  let total = subtotal + tax;
  let roundedTotalNumber = Number(total.toFixed(2));
 // console.log("Rounded total: " + roundedTotalNumber);

  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await continueBtn.click();

  await expect(Inventory.page.getByText("Overview")).toBeVisible();

  await expect(Inventory.page.getByText("Item total")).toContainText(
    roundedSubtotalNumber.toString(),
  );

  await expect(Inventory.page.getByText("Tax")).toContainText(
    roundedTaxNumber.toString(),
  );

  await expect(Inventory.page.locator(".summary_total_label")).toContainText(
    roundedTotalNumber.toString(),
  );
});

test("TC-CH07 - Cancel on information page", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);
  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await Inventory.page.getByRole("button", { name: "Cancel" }).click();

  await expect(Inventory.page).toHaveURL(/cart/);
});

test("TC-CH08 - Cancel on overview page", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await continueBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-two/);

  await expect(Inventory.page.getByText("Overview")).toBeVisible();

  await Inventory.page.getByRole("button", { name: "Cancel" }).click();

  await expect(Inventory.page).toHaveURL(/inventory/);
});

test("TC-CH09 - Back Home after order", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-one/);

  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await continueBtn.click();

  await expect(Inventory.page).toHaveURL(/checkout-step-two/);

  await expect(Inventory.page.getByText("Overview")).toBeVisible();

  await expect(Inventory.item_name.first()).toBeVisible();

  await finishBtn.click();

  await expect(Inventory.page.getByText("Thank you for your order!")).toBeVisible();

  await Inventory.page.getByRole("button", { name: "Back Home" }).click();

  await expect(Inventory.page).toHaveURL(/inventory/);

  await Inventory.shopping_cart_button.click();

  await expect(Inventory.page.locator(".cart_item")).toHaveCount(0);
});


test("TC-CH10 - Checkout with an empty cart", async ({ Inventory }) => {
  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  await expect(Inventory.page.getByText(/Error/)).toBeVisible();
  //Real Bug: this test will always fail, since Saucedemo allows to checkout with empty cart!
});

test("TC-CH11 - Download Order PDF", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await Inventory.shopping_cart_button.click();

  await checkoutBtn.click();

  //fills the step 2 page info, first, last name and zip code
  await checkout.inputDetails();

  await continueBtn.click();

  await finishBtn.click();

  const path = require('path');
  
  const downloadPromise = Inventory.page.waitForEvent('download');

  await Inventory.page.getByRole('button', {name: 'Generate PDF order'}).click();

  const download = await downloadPromise;

  await download.saveAs(path.join(__dirname, 'downloads', download.suggestedFilename()));
});