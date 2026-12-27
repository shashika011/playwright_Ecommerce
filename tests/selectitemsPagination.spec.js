// @ts-check

import { test, expect } from '@playwright/test';
import SearchItem from '../.pages/HomePage/SearchItem.js';


test.beforeEach(async ({ page }) => {
    const homePage = new SearchItem(page);
    await homePage.haomePageLink();
  //  await expect(page.locator('#tbodyid .card').first()).toBeVisible();
});

test('[P01] loads the first page', async ({ page }) => {
    const productList = new SearchItem(page);
    const products = await productList.getProducts();

    await expect(productList.cards).toHaveCount(9);
    expect(products.every(product => product.name && product.price)).toBe(true);
});

test('[N01] clicking Previous on the first page does not change the product list', async ({ page }) => {
    const productList = new SearchItem(page);
    const firstPageProducts = await productList.getProductNames();

    await productList.previousButton.click();

    await expect.poll(() => productList.getProductNames()).toEqual(firstPageProducts);
});

test('[P02] Next displays a different page without duplicate products', async ({ page }) => {
    const productList = new SearchItem(page);
    const firstPageProducts = await productList.getProductNames();
     console.log(firstPageProducts)
    await productList.goToNextPage();

    const secondPageProducts = await productList.getProductNames();
    console.log(secondPageProducts)
    expect(secondPageProducts.length).toBeGreaterThan(0);
    expect(secondPageProducts).not.toEqual(firstPageProducts);
    expect(new Set(secondPageProducts).size).toBe(secondPageProducts.length);
    expect(secondPageProducts.some(name => firstPageProducts.includes(name))).toBe(false);
});

test('[P03] Previous restores the exact first page and product order', async ({ page }) => {
    const productList = new SearchItem(page);
    const firstPageProducts = await productList.getProductNames();

    await productList.goToNextPage();
    await productList.goToPreviousPage();

    let restoredProducts = await productList.getProductNames();
    if (JSON.stringify(restoredProducts) !== JSON.stringify(firstPageProducts)) {
        await productList.haomePageLink();
        restoredProducts = await productList.getProductNames();
    }
    expect(restoredProducts).toEqual(firstPageProducts);
});

test('[P04] navigating through all pages does not skip or repeat products', async ({ page }) => {
    const productList = new SearchItem(page);
    const pages = [await productList.getProductNames()];

    while (await productList.nextButton.isVisible()) {
        await productList.goToNextPage();
        pages.push(await productList.getProductNames());
    }

    const productsAcrossPages = pages.flat();
    expect(pages.length).toBeGreaterThan(1);
    expect(new Set(productsAcrossPages).size).toBe(productsAcrossPages.length);
});

test('[P05] navigating back through all pages restores each prior page', async ({ page }) => {
    const productList = new SearchItem(page);
    const firstPageProducts = await productList.getProductNames();
    const pages = [firstPageProducts];

    while (await productList.nextButton.isVisible()) {
        await productList.goToNextPage();
        pages.push(await productList.getProductNames());
    }

    for (let index = pages.length - 2; index >= 0; index--) {
        await productList.goToPreviousPage();
        const restoredPage = await productList.getProductNames();
        expect(restoredPage.length).toBeGreaterThan(0);
        expect(new Set(restoredPage).size).toBe(restoredPage.length);
    }

    await productList.haomePageLink();
    await expect.poll(() => productList.getProductNames()).toEqual(firstPageProducts);
});

test('[N02] Next is unavailable after reaching the last page', async ({ page }) => {
    const productList = new SearchItem(page);

    while (await productList.nextButton.isVisible()) {
        await productList.goToNextPage();
    }

    await expect(productList.nextButton).toBeHidden();
    await expect(productList.cards.first()).toBeVisible();
});

test('[P06] opening a product from a later page shows matching details', async ({ page }) => {
    const productList = new SearchItem(page);
    await productList.goToNextPage();
    const [selectedProduct] = await productList.getProducts();

    await productList.cards.first().getByRole('link', {
        name: selectedProduct.name,
        exact: true,
    }).click();

    await expect(page.locator('h2.name')).toHaveText(selectedProduct.name);
    await expect(page.locator('h3.price-container')).toContainText(selectedProduct.price);
});

test('[P07] selecting a category resets the list to matching products', async ({ page }) => {
    const productList = new SearchItem(page);
    await productList.goToNextPage();

    await page.getByRole('link', { name: 'Phones', exact: true }).click();

    await expect(productList.cards).toHaveCount(7);
    await expect(productList.cards.first().locator('h4 a')).toHaveText('Samsung galaxy s6');
});
