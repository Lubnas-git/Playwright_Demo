const { test: base, expect } = require('./LoginFixture');
const { InventoryPage } = require('../pages/inventory');

exports.test = base.extend({

    Inventory: async ({ LoggedInPage }, use) => {

        const inventory = new InventoryPage(LoggedInPage);

        await use(inventory);
    }
});

exports.expect = expect;