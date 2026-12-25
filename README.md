# Household Ledger 0.4

## New in 0.4
- Receipt items can be matched against products saved by barcode lookup.
- The receipt review screen lets you link an item to a saved product manually when the automatic match is uncertain.
- Saving a linked receipt item attaches it to the saved product's barcode, so the receipt price enters that product's history.
- Store-specific receipt corrections can remember the linked product for later receipts.
- Product price history now shows the latest recorded price at each store, prior purchase records, and comparable unit-cost estimates when package quantity is known.
- CSV export includes brand, package size, store, barcode, and unit-price basis.

## Updating your existing app
1. Export a JSON backup from Household Ledger before updating.
2. In the existing GitHub Pages repository, replace `index.html`, `manifest.json`, `sw.js`, and `README.md` with these files. Keep the same repository and site URL.
3. Commit the changes and wait for GitHub Pages deployment to finish.
4. Close and reopen the installed iPhone app while online. The service worker cache version is bumped to v5.
5. Do not delete the app or clear Safari website data. The existing IndexedDB database name, purchase store, alias store, and products store are preserved.

## Cloudflare Worker
The existing `worker.js` is unchanged. You do not need to redeploy it for version 0.4. Keep the Worker URL saved in Products.

## How matching works
- Exact store-specific learned receipt aliases are preferred.
- Otherwise, the app checks saved product names and brands using conservative text matching.
- Uncertain matches are not silently forced; you can choose a saved product in the review screen or leave the item unlinked.
- When linked, receipt purchase records store the product barcode key and feed the product's price history.

## Unit price notes
- Unit costs are calculated only when a package quantity and supported unit are available.
- Mass is normalized to grams, volume to millilitres, and counts to individual units.
- Comparisons are meaningful only when the same basis is shown (for example, per 100 g or per 100 ml).
- This version records the latest observed price per store; it does not fetch live shelf prices from retailers.

## Privacy and limitations
- Purchases, learned aliases, and saved products remain in this browser's IndexedDB on this device.
- Product lookup sends only the barcode to Open Food Facts through your Cloudflare Worker.
- Receipt images are processed in the browser; receipt text and purchase history are not sent to the catalog.
- The app does not yet connect directly to Walmart, Kroger, Fresh Thyme, Target, or Amazon retailer APIs.
- Product catalog coverage varies.
- Export a JSON backup regularly. Clearing website data or losing the device can remove local records.


Version 0.5: hardens receipt-to-product linking when saving scanned receipt items. Existing IndexedDB database and object-store names are unchanged; no data reset is performed.
