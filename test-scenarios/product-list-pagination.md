# Product List Pagination Test Scenarios

## Positive scenarios

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| P01 | Load the first product page | Open the product list. | The first page of products is displayed without errors. |
| P02 | Navigate to the next page | Record the visible product names, then click **Next**. | A different page of products appears. The list finishes loading and contains no duplicates. |
| P03 | Return to the previous page | Click **Next**, then click **Previous**. | The original products return in the same order. |
| P04 | Navigate through all pages | Click **Next** until the last page is reached. | Every page loads successfully; products are not skipped or repeated between pages. |
| P05 | Navigate back through all pages | From the last page, click **Previous** until the first page is reached. | Each prior page is restored correctly, and the first page's products match the original list. |
| P06 | Open a product from a later page | Navigate forward and open a product card. | The product details match the selected card, including its name and price. |
| P07 | Paginate within a category | Select a product category, then use **Next** and **Previous**. | Pagination behaves as intended for that category, and displayed products belong to the selected category. |

## Negative scenarios

| ID | Scenario | Steps | Expected result |
|---|---|---|---|
| N01 | Click **Previous** on the first page | Open the first page and click **Previous**, if available. | The list does not move to an invalid page or show an error. The button is disabled/hidden or the list remains unchanged. |
| N02 | Click **Next** on the last page | Navigate to the last page and click **Next**, if available. | The list does not move to an invalid page or become empty. The button is disabled/hidden or the list remains unchanged. |
| N03 | Rapidly click **Next** | Click **Next** several times quickly. | The list settles on a valid page without duplicate cards, mixed results, or an application error. |
| N04 | Rapidly click **Previous** | Navigate forward, then click **Previous** several times quickly. | The list settles on a valid page without duplicate cards, mixed results, or an application error. |
| N05 | Navigate while products are loading | Click a pagination button, then attempt another navigation before the list finishes updating. | Navigation does not leave the list in a broken or inconsistent state. |
| N06 | Handle a failed product-list request | Simulate a failed pagination request, if the test environment supports it. | The app does not show incorrect products as though navigation succeeded; it presents the expected error or retry behavior. |

## Test notes

- Compare product names or stable product IDs between pages.
- Wait for the product list to finish updating before making assertions.
- Match the boundary expectations to the application's behavior: pagination controls may be disabled, hidden, or clickable with no effect.
