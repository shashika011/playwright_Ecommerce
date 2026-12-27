// @ts-check

import { test, expect } from '@playwright/test';
import SearchItem from '../.pages/HomePage/SearchItem.js';
import {cart} from '../.pages/CartPage/cartPage.js';
import { readAllItemSelect } from '../.data/readItemSelect.js';

test('select items from Excel data', async ({ page }) => {
    const items = await readAllItemSelect();
    const searchItem = new SearchItem(page);

    for (const item of items) 
    {
        await page.goto('https://www.demoblaze.com/');
        const priceLocator = await searchItem.selectItem(
            item.itemCategory,
            item.itemName,
            item.itemPrice
        );

        await expect(priceLocator).toContainText(`$${item.itemPrice}`);
    }
});

test('validate shopping cart details', async ({ page }) => {
    const items = await readAllItemSelect();
    const searchItem = new SearchItem(page);
    const shoppingCart = new cart(page);
    let expectedTotal = 0;

    for (const item of items) {
        await searchItem.haomePageLink();
        await searchItem.selectItem(item.itemCategory, item.itemName, item.itemPrice);
        expect(await searchItem.addToCart()).toBe('Product added');
        expectedTotal += Number(item.itemPrice);
    }

    await searchItem.haomePageLink();
    await shoppingCart.linkCartpage();

    await expect(shoppingCart.items).toHaveCount(items.length);

       for (const item of items) {
        const row = shoppingCart.items.filter({
            has: page.getByRole('cell', { name: item.itemName, exact: true }),
        });

        await expect(row).toHaveCount(1);
        await expect(row.locator('td').nth(1)).toHaveText(item.itemName);
        await expect(row.locator('td').nth(2)).toHaveText(String(item.itemPrice));
    }

    await expect(shoppingCart.total).toHaveText(String(expectedTotal));
});