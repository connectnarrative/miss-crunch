# Miss Crunch checkout recovery · 2026-12-18

Use Node 24, npm ci, npm run build and npm start. Use npm run lint, npx tsc --noEmit, node --test tests/office.test.mjs tests/product-pricing.test.mjs and npm run test:sites for regression. The latter is a legacy build only. Never deploy the archived Sites worker as the Office backend.

The October 14 35k archive supplied all storefront assets. This branch omits the old admin, cost client, private preparation steps and duplicate static SEO files. Historical Drizzle migrations remain for provenance. The public Next.js runtime needs neither D1 nor identity headers. The no-hyphen live domain responded on December 18 with 12 Shop items and Hallacas at COP 85,000 on Specials. The approved correction uses COP 70,000 per ten, Pasteles COP 85,000 per ten and Árabes COP 35,000 per package. Confirm package count independently. Live source ownership and newer changes still require comparison before promotion.

## Preview contract

Configure server-only OFFICE_URL to the trusted HTTPS Office origin, STOREFRONT_URL to this deployment's exact origin without a trailing slash and CRUNCH_SECRET to a unique random secret of at least 32 bytes shared only with its matching Office environment. No browser or Git exposure. Keep a protected preview's platform authentication in place. Provide a restricted server-to-server access path for /api/crunch. Never point preview at live customer data.

GET /api/orders returns an allowlisted catalog. POST accepts same-origin JSON and a UUID Idempotency-Key. The server signs the timestamp and body, forces Web and order, and forwards to /api/crunch. Office resolves prices, validates totals and returns an opaque pending reference. Session storage keeps a hash and retry key per identical payload. Repeating an identical request in the same tab reuses the reference. The customer must start a fresh session for a genuinely separate identical order. No WhatsApp send or payment is inferred. A submission error stays on the storefront. Offline prices are reference-only. Retired /api/cocina-settings returns 410.

## Release and recovery

Run the sibling Money OS browser harness against both local builds. Check physical iOS, language, geolocation, addresses, dates, all five WhatsApp messages, out-of-stock presentation and the correct production project before launch. For reversal, disable the integration and restore the last safe storefront deployment, keeping the old cost and admin endpoints blocked. Preserve pending references for staff review. Do not reset the database or expose historical admin code.
