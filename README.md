# Household Ledger — starter MVP

This is a first working prototype for an iPhone-friendly household expense tracker.

## What it does
- Runs as a mobile-friendly web app / installable PWA when hosted over HTTPS.
- Stores purchase records in IndexedDB in the browser on the device.
- Lets you photograph or select a receipt.
- Uses Tesseract.js in the browser to recognize receipt text; the OCR library is loaded from a CDN.
- Extracts likely item/price lines, suggests categories, and lets you review/edit before saving.
- Includes manual entry, monthly category totals, CSV export, and JSON backup.

## Important limitations
- Receipt formats vary. The first-pass parser is deliberately conservative and will need improvements based on real receipts.
- OCR runs locally in the browser, but the Tesseract library and language data are downloaded from jsDelivr the first time. Receipt photos and purchase records are not sent to a backend by this app.
- Data is local to the browser/device. Clearing Safari website data can erase it. Export backups regularly.
- This prototype does not yet sync between devices, import bank transactions, or store receipt images permanently.

## Run / install on iPhone
A PWA must be served from an HTTPS website to be installable. One free option:
1. Create a private or public GitHub repository and upload `index.html`, `manifest.json`, and `sw.js`.
2. Enable GitHub Pages for the repository.
3. Open the resulting HTTPS Pages address in Safari on the iPhone.
4. Tap Share -> Add to Home Screen.

The source code may be hosted publicly, but the household data remains in the browser's local IndexedDB. Do not put private receipts or financial records in the repository.
