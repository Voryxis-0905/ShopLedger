# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a Node.js/Express POS, inventory, GST invoicing, and Khata ledger app. The entry point is `server.js`; shop, tax, inventory, and coupon settings are in `config.js`. HTTP handlers live in `routes/` (`orders.js`, `products.js`, `customers.js`, `reports.js`). Business logic and persistence are in `lib/`; the browser interface is in `public/index.html`, `public/css/`, and `public/js/`. Local data is stored in `data/db.json`. Architecture documentation is in `docs/`; Node tests are in `test/`.

## Build, Test, and Development Commands

- `npm start` — start the Express app locally at the configured port (default 3000).
- `node --test` — run the built-in Node test suite in `test/`.
- `npm test` — currently a placeholder that exits with an error.

There is no build or lint script. Do not run the server against shared or production data when making local changes.

## Coding Style & Naming Conventions

Follow the existing CommonJS JavaScript style: two-space indentation, single-quoted strings, semicolons, and small modules organized by responsibility. Use descriptive camelCase names for functions and variables; route modules use plural resource names. Keep route handlers focused on HTTP validation and responses, and put reusable business rules in `lib/`. Match the existing browser code style. No formatter or linter is configured.

## Testing Guidelines

Tests use Node's built-in `node:test` and `node:assert`; run them with `node --test`. The `npm test` script is still a placeholder. Add focused cases for pricing, GST, coupon limits, inventory, and ledger behavior, including boundary cases. Keep tests in `test/*.test.js` and use in-memory data.

## Commit & Pull Request Guidelines

Git history is unavailable in this checkout, so no repository-specific commit convention could be confirmed. Use short imperative commit subjects, such as `Validate order quantities`. Pull requests should describe the user-visible change, explain affected business rules, list verification performed, and include screenshots for browser UI changes. Call out any data format or configuration changes.

## Security & Configuration Tips

Treat `data/db.json` as operational customer and transaction data. Keep credentials and deployment-specific settings out of source control; the current `config.js` contains an admin key and shop details that should be reviewed before deployment. Preserve the separation between checkout calculations in `lib/pricing.js` and invoice rendering in `lib/invoice.js`, and verify totals remain consistent when changing tax or coupon logic.


