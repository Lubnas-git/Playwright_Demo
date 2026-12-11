import { test, expect } from '../../Fixtures/InventoryFixture';

test('TC-I01 - Product list displays', async ({ Inventory }) => {
    await expect(Inventory.inventory_items).toHaveCount(6);

    const itemLocators = await Inventory.inventory_items.all();

    for (const itemLocator of itemLocators) {
        await expect(itemLocator.getByRole('img')).toBeVisible();

        await expect(itemLocator.locator('.inventory_item_name')).toBeVisible();
        await expect(itemLocator.locator('.inventory_item_description')).toBeVisible();
        await expect(itemLocator.locator('.inventory_item_price')).toBeVisible();

        await expect(itemLocator.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
});

test('TC-I02 - Sort by Name (A to Z)', async ({ Inventory }) => {

    await Inventory.product_sort.selectOption('az');
    const actualNames = await Inventory.item_name.allTextContents();
    const expectedNames = [...actualNames].sort();
    expect(actualNames).toEqual(expectedNames);
});

test('TC-I03 - Sort by Name (Z to A)', async ({ Inventory }) => {

    await Inventory.product_sort.selectOption('za');
    const actualNames = await Inventory.item_name.allTextContents();
    const expectedNames = [...actualNames].sort().reverse();
    expect(actualNames).toEqual(expectedNames);
});

test('TC-I04 - Sort by Price (low to high)', async ({ Inventory }) => {
    await Inventory.product_sort.selectOption('lohi');
    const actualPrices = await Inventory.item_price.allTextContents();
    const expectedPrices = [...actualPrices].sort((a, b) => {
        return parseFloat(a.replace('$', '')) - parseFloat(b.replace('$', ''));
    });
    expect(actualPrices).toEqual(expectedPrices);
});

test('TC-I05 - Sort by Price (high to low)', async ({ Inventory }) => {
    await Inventory.product_sort.selectOption('hilo');
    const actualPrices = await Inventory.item_price.allTextContents();
    const expectedPrices = [...actualPrices].sort((a, b) => {
        return parseFloat(b.replace('$', '')) - parseFloat(a.replace('$', ''));
    });
    expect(actualPrices).toEqual(expectedPrices);
});

test('TC-I06 - Open product details', async ({ Inventory }) => {
    const listItemName = await Inventory.item_name.first().textContent();
    const listItemDescription = await Inventory.item_description.first().textContent();
    const listItemPrice = await Inventory.item_price.first().textContent();

    await Inventory.item_name.first().click();

    await expect(Inventory.page).toHaveURL(/inventory-item/);

    await expect(Inventory.page.locator('.inventory_details_name')).toHaveText(listItemName);
    await expect(Inventory.page.locator('.inventory_details_desc')).toHaveText(listItemDescription);
    await expect(Inventory.page.locator('.inventory_details_price')).toHaveText(listItemPrice);

});

test('TC-I07 - Back to products', async ({ Inventory }) => {

    await Inventory.item_name.first().click();
    await expect(Inventory.page).toHaveURL(/inventory-item\.html\?id=\d+/);
    await Inventory.page.getByRole('button', { name: 'Back to products' }).click();
    await expect(Inventory.page).toHaveURL('/inventory.html');
});

test('TC-I08 - Add to cart from list', async ({ Inventory }) => {
    await Inventory.inventory_items.first().getByRole('button', { name: 'Add to Cart' }).click();
    await expect(Inventory.inventory_items.first().getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(Inventory.shopping_cart_badge).toHaveCount(1);
});

test('TC-I09 - Remove from list', async ({ Inventory }) => {
    await Inventory.inventory_items.first().getByRole('button', { name: 'Add to Cart' }).click();
    await Inventory.inventory_items.first().getByRole('button', { name: 'Remove' }).click();
    await expect(Inventory.inventory_items.first().getByRole('button', { name: 'Add to Cart' })).toBeVisible();
    await expect(Inventory.shopping_cart_badge).toHaveCount(0);
});