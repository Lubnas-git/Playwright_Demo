import { test, expect } from '../../Fixtures/InventoryFixture';
import { CartPage } from "../../pages/cart";

let cart, cartItem;

test.beforeEach(async ({ Inventory }) => {
  cart = new CartPage(Inventory.page);
  cartItem = cart.cart_item;
});

test("TC-C01 - View cart with items", async ({ Inventory }) => {
  const listItemName = await Inventory.item_name.first().textContent();

  const listItemPrice = await Inventory.item_price.first().textContent();

  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await Inventory.shopping_cart_button.click();

  await expect(Inventory.page).toHaveURL(/cart/);

  await expect(Inventory.page.locator(".inventory_item_name")).toHaveText(listItemName);

  await expect(Inventory.page.locator(".inventory_item_price")).toHaveText(listItemPrice);

  await expect(Inventory.page.locator(".cart_quantity")).toHaveCount(1);
});

test("TC-C02 - Empty cart", async ({ Inventory }) => {
  await Inventory.shopping_cart_button.click();

  await expect(Inventory.page).toHaveURL(/cart/);

  await expect(cartItem).toHaveCount(0);

  await expect(Inventory.page.locator(".inventory_item_price")).toHaveCount(0);
});

test("TC-C03 - Remove item in cart", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await Inventory.shopping_cart_button.click();

  await expect(Inventory.page).toHaveURL(/cart/);

  await expect(Inventory.page.locator(".cart_quantity")).toHaveCount(1);

  await cartItem.getByRole("button", { name: "Remove" }).click();

  await expect(cartItem.locator(".cart_quantity")).toHaveCount(0);

  await expect(Inventory.page.locator(".inventory_item_name")).toHaveCount(0);
});

test("TC-C04 - Continue Shopping", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await Inventory.shopping_cart_button.click();

  await expect(Inventory.page).toHaveURL(/cart/);

  await Inventory.page.getByRole("button", { name: "Continue Shopping" }).click();

  await expect(Inventory.page).toHaveURL(/inventory/);

  await expect(Inventory.shopping_cart_badge).toHaveText("1");
});

test("TC-C05 - Cart persists across navigation", async ({ Inventory }) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();

  await expect(Inventory.shopping_cart_badge).toHaveText("1");

  await Inventory.burger_menu.click();

  await Inventory.dynamic_catalog.click();
  await Inventory.page.locator('[data-test="dynamic-catalog-lazy-load-link"]').click();
  await expect(Inventory.shopping_cart_badge).toHaveText("1");

  await Inventory.burger_menu.click();
  await Inventory.dynamic_catalog.click();
  await Inventory.page.locator('[data-test="dynamic-catalog-spinner-link"]').click();
  await expect(Inventory.shopping_cart_badge).toHaveText("1");

  await Inventory.burger_menu.click();
  await Inventory.dynamic_catalog.click();
  await Inventory.page.locator('[data-test="dynamic-catalog-slider-link"]').click();
  await expect(Inventory.shopping_cart_badge).toHaveText("1");
});

test("TC-C06 - Cart badge count", async ({Inventory}) => {
  await Inventory.inventory_items.first().getByRole("button", { name: "Add to cart" }).click();
  await Inventory.inventory_items.nth(1).getByRole("button", { name: "Add to cart" }).click();
  await expect(Inventory.shopping_cart_button).toHaveText("2");
});
