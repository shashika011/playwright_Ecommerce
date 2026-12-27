exports.cart = class cartPage {
    constructor(page) {
        this.page = page;
        this.items = page.locator('#tbodyid tr');
        this.total = page.locator('#totalp');
    }

    async linkCartpage() {
        await this.page.getByRole('link', { name: 'Cart' }).click();
        await this.page.waitForURL('**/cart.html');
    }
};