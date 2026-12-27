class SearchItem {
    constructor(page) {
        this.page = page;
        this.cards = page.locator('#tbodyid .card');
        this.nextButton = page.locator('#next2');
        this.previousButton = page.locator('#prev2');
    }
   
    async haomePageLink()
    {
         await this.page.goto('https://www.demoblaze.com/');
         await this.cards.first().waitFor({ state: 'visible' });
    }

    async selectItem(itemCategory, itemName, itemPrice) {
        await this.page.getByRole('link', { name: itemCategory, exact: true }).click();
        await this.page.getByRole('link', { name: itemName, exact: true }).click();
       

        const priceText = `$${itemPrice}`;
        this.itemPrice = this.page
            .locator('h3.price-container')
            .filter({ hasText: priceText });

        await this.itemPrice.waitFor({ state: 'visible' });
        return this.itemPrice;
    }
   
    async addToCart() {
        const dialogPromise = this.page.waitForEvent('dialog');
        await this.page.getByRole('link', { name: 'Add to cart' }).click();
        const dialog = await dialogPromise;
        const message = dialog.message();
        await dialog.accept();
        return message;
    }
    
     async getProducts() {
            await this.cards.first().waitFor({ state: 'visible' });
            const count = await this.cards.count();
    
            return Promise.all(Array.from({ length: count }, async (_, index) => {
                const card = this.cards.nth(index);
                return {
                    name: (await card.locator('h4 a').innerText()).trim(),
                    price: (await card.locator('h5').innerText()).trim(),
                };
            }));
        }
    
        async getProductNames() {
            return (await this.getProducts()).map(product => product.name);
        }
    
        async waitForProductNamesToChange(previousNames) {
            await this.page.waitForFunction((names) => {
                const cards = document.querySelectorAll('#tbodyid .card');
                const currentNames = Array.from(cards).map(card =>
                    card.querySelector('h4 a')?.textContent?.trim() || ''
                );

                return currentNames.length > 0
                    && JSON.stringify(currentNames) !== JSON.stringify(names);
            }, previousNames);
        }

        async goToNextPage() {
            const currentProducts = await this.getProductNames();
            if (!(await this.nextButton.isVisible())) {
                return;
            }

            await this.nextButton.click();
            await this.waitForProductNamesToChange(currentProducts);
        }
    
        async goToPreviousPage() {
            const currentProducts = await this.getProductNames();
            if (!(await this.previousButton.isVisible())) {
                return;
            }

            await this.previousButton.click();
            await this.waitForProductNamesToChange(currentProducts);
        }
}

module.exports = SearchItem;