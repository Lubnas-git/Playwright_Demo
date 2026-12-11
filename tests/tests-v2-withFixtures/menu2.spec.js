import { test, expect } from '../../Fixtures/LoginFixture';
import { InventoryPage } from "../../pages/inventory";

test.describe("Menu Tests", () => {
    let inventory, burgerMenu, inventoryItems, shoppingCart;

    test.beforeEach(async ({ LoggedInPage }) => {
        await expect(LoggedInPage).toHaveURL(/inventory/);
        inventory = new InventoryPage(LoggedInPage);
        burgerMenu = inventory.burger_menu;
        inventoryItems = inventory.inventory_items;
        shoppingCart = inventory.shopping_cart_badge;

    });

    test("TC-M01 - Open and close the side menu", async ({ LoggedInPage }) => {
        //open the menu
        await burgerMenu.click();

        await expect(LoggedInPage.getByText("All Items")).toBeVisible();

        await expect(LoggedInPage.getByText("About")).toBeVisible();

        await expect(LoggedInPage.getByText("Dynamic Catalog")).toBeVisible();

        await expect(LoggedInPage.getByText("Logout")).toBeVisible();

        await expect(LoggedInPage.getByText("Reset App State")).toBeVisible();

        //close the menu
        await LoggedInPage.getByRole("button", { name: "Close Menu" }).click();

        await expect(LoggedInPage.getByText("All Items")).toBeHidden();

        await expect(LoggedInPage.getByText("About")).toBeHidden();

        await expect(LoggedInPage.getByText("Dynamic Catalog")).toBeHidden();

        await expect(LoggedInPage.getByText("Logout")).toBeHidden();

        await expect(LoggedInPage.getByText("Reset App State")).toBeHidden();

    });

    test("TC-M02 - Logout", async ({ LoggedInPage }) => {
        //open the menu
        await burgerMenu.click();

        await LoggedInPage.getByRole("button", { name: "Logout" }).click();

        await expect(LoggedInPage).toHaveURL('/');
    });

    test("TC-M03 - Back button after logout", async ({ LoggedInPage }) => {
        //open the menu
        await burgerMenu.click();

        await LoggedInPage.getByRole("button", { name: "Logout" }).click();

        await expect(LoggedInPage).toHaveURL('/');

        await LoggedInPage.goBack();

        await expect(LoggedInPage).toHaveURL('/');

        //old & working: await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: You can only access');
        await expect(LoggedInPage.getByText('Epic sadface:')).toBeVisible;
    });

    test("TC-M04 - Reset App State", async ({ LoggedInPage }) => {

        await inventoryItems.first().getByRole("button", { name: "Add to cart" }).click();

        await expect(shoppingCart).toHaveCount(1);

        //open the menu
        await burgerMenu.click();

        await LoggedInPage.getByRole("button", { name: "Reset App State" }).click();

        await expect(shoppingCart).toHaveCount(0);

    });

    test("TC-M05 - About link", async ({ LoggedInPage }) => {
        //open the menu
        test.slow(); //this test needs extra time to check

        await burgerMenu.click();

        await LoggedInPage.getByRole("link", { name: "About" }).click();

        await expect(LoggedInPage).toHaveURL("https://saucelabs.com/");

    });

});


test.describe("Session test", () => {

    test("TC-M06 - Session timeout", async ({ LoggedInPage }) => {

        await LoggedInPage.clock.install();

        await expect(LoggedInPage).toHaveURL(/inventory/);

        await LoggedInPage.clock.fastForward('10:00');

        await expect(LoggedInPage).toHaveURL('/');
        //this is a bug: supposed to fail since the website doesn't go back to login page after 10 minutes of inactivity
    });

});
