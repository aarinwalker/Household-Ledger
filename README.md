# Household Ledger 0.2

An iPhone-friendly household spending tracker. This update adds a local, store-specific product-name learning system while preserving the existing purchase database.

## What is new in 0.2
- Store selector for Walmart, Kroger, Fresh Thyme, Target, Amazon, and Other. The app can try to detect the store from receipt text; you can override it.
- Product-name cleanup for a few common receipt abbreviations (for example, `GV` on a Walmart receipt). This is intentionally conservative and is not a live retailer catalog lookup.
- Review fields for product name, brand, package size, price, and category.
- When you correct a receipt description, the app saves a store-specific match locally. The same receipt wording from that store can then be recognized on future receipts.
- Purchase history keeps the original receipt wording as well as the product name you confirmed.
- A Learned product names section shows the corrections the app has learned.
- JSON backup now includes purchases and learned product matches. CSV export remains available.

## Existing data
The app keeps the same IndexedDB database name (`household-ledger-db`) and existing `purchases` object store. It upgrades the database to add a separate `product-aliases` store; it does not clear or replace existing purchases. Keep the GitHub Pages site address and path unchanged when updating the files so Safari continues using the same local database.

## Privacy and limitations
- Purchase records, product corrections, and receipt OCR stay in the browser's local database. The app does not send receipt images or household spending records to retailer APIs.
- OCR still uses Tesseract.js loaded from a CDN. The library and language data require an internet connection when not cached.
- Store detection is based on text printed on the receipt and may need manual correction.
- Product matching in this version is based on your own saved corrections and a small set of safe abbreviation rules. It does not yet connect to Walmart, Kroger, Fresh Thyme, Target, or Amazon product catalogs.
- A JSON backup is important: clearing Safari website data, changing browser/device, or losing the phone can remove local data.

## Update the GitHub Pages app
1. Download and extract this ZIP.
2. In your existing `household-ledger` GitHub repository, replace `index.html`, `manifest.json`, `sw.js`, and `README.md` with the versions from this folder.
3. Commit the changes.
4. Close any other open Household Ledger tabs/app windows, then open the same app on your iPhone and refresh/reopen it.
5. Check that your existing purchase history is still present before continuing.

Do not create a new repository or change the published site address. The local database upgrade should retain your existing purchase records.
