# Household Ledger 0.3

## Additions
- Products tab with barcode entry and camera scanning.
- Barcode lookup through Open Food Facts via the included Cloudflare Worker proxy.
- Save product name, brand, package size, barcode, category, and parsed quantity locally.
- Record purchases against saved products.
- Display recorded purchase count, latest price/store/date, lowest recorded price, and approximate unit price.
- Product records are included in JSON backups.

## One-time product lookup setup
1. Create a free Cloudflare account and open Workers & Pages.
2. Create a Worker, paste the contents of `worker.js`, and deploy it.
3. Copy the Worker HTTPS URL (ending in `workers.dev`).
4. In Household Ledger > Products, paste that URL into "Product lookup service URL" and tap "Save lookup URL".

The Worker forwards only the barcode lookup to Open Food Facts and sets the required identifying User-Agent. It does not receive receipts or purchase history. Its CORS policy is open because it serves this personal static app; do not add secrets to the Worker.

## Privacy and limitations
- Purchases, learned aliases, and saved product records remain in this browser's IndexedDB on this device.
- A barcode lookup sends the barcode to Open Food Facts through your Worker. It does not send receipts or purchase history.
- Product lookup requires an internet connection. Not every product is in the catalog.
- Camera scanning requires HTTPS and camera permission. If scanning fails, type the barcode manually.
- Open Food Facts data is subject to its Open Database License, including attribution and share-alike conditions. This prototype performs individual lookups and does not bulk-copy the database.
- This prototype does not directly connect to Walmart, Kroger, Fresh Thyme, Target, or Amazon retailer APIs.
- Export a JSON backup regularly. Clearing website data or losing the device can remove local records.

## Deploy the app
Replace `index.html`, `manifest.json`, `sw.js`, and `README.md` in the existing GitHub Pages repository. Keep the same repository and site URL. Deploy `worker.js` separately to Cloudflare Workers. The IndexedDB database name and existing purchase/alias stores are preserved; a new `products` store is added through a versioned database upgrade.
