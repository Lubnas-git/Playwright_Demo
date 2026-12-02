
exports.InventoryPage = class InventoryPage {
    constructor(page) {

        this.page = page;

        this.inventory_items = page.locator('.inventory_item');

        //old: this.product_sort = page.locator('.product_sort_container');
        this.product_sort = page.getByRole('combobox');

        this.item_name = page.locator('.inventory_item_name');
        this.item_price = page.locator('.inventory_item_price');
        this.item_description = page.locator('.inventory_item_desc');

        this.shopping_cart_badge = page.locator('.shopping_cart_badge');
        this.shopping_cart_button = page.getByRole("button", {
            name: /Cart/
        });
        //this.addToCartBtn = this.inventory_items.getByRole("button", { name: "Add to cart" });

        this.burger_menu = page.getByRole("button", { name: "Open Menu" });

        this.dynamic_catalog = page.getByRole('button', { name: 'Dynamic Catalog' });
    }

}