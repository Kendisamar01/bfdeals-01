# Round-2 audit — Clear Palette (before edits)

Recorded before any source was changed, after reading `main.ts`, `serve.ts`,
`app/` and the four screenshots in `shots.json`.

## Deals and trust
- Only 15 listings, all from one aggregator (DealForecast); 7 Amazon and 5 Samsung, thin category coverage (4 Audio, 3 Monitors, no kitchen, home, apparel, toys or software).
- Several Amazon URLs carry a third-party affiliate tag, and some Samsung URLs carry tracking offer IDs. The store link does not visibly match the untracked canonical product page.
- "Record low" is claimed on 13 of 15 cards from the same single source; no independent corroboration, and the evidence text is clamped to three lines. The two "check the was price" deals have discounts of 11% and 33%, which weakens the board.
- One global check timestamp is stamped on every card (`2026-11-28T00:21:21Z`) instead of a per-deal check time; no expiry field, and only one deal's prose mentions an end date.
- Sale/usual prices are internally consistent, but the usual price is usually the seller's tracked "typical" figure rather than an independently shown store list price.

## Screenshots and presentation
- The cover is a tall text-only grid of small cards. At contact-sheet size the product names, source links, check times and verdict evidence are nearly unreadable; no product imagery or clear visual anchor.
- The hero takes a large part of the 800px-high viewport, pushing the first row of deals low; the phone screenshot shows mostly hero and filters, so the judge cannot see cards, prices or links at phone size.
- The filtered and evidence screenshots are hard to distinguish from the cover: chips and the evidence dialog are small, and the screenshots do not demonstrate a visibly working search, store or discount filter.
- No visible "why this is a deal" reason beyond a truncated paragraph; no savings amount, expiry badge, verified-at badge, or explicit deal score on the card face.

## Function and structure
- Search and filters (category, store, discount) and sorting work in `app/app.js` and `app/filters.js`; keep them. The detail dialog in `app/views.js` works; keep it.
- `main.ts`, `serve.ts` and the kit vendored dossier library are sound and unchanged; keep them.
- Data is loaded through a literal dynamic `import()`, which keeps first-load bytes low; keep that pattern.
- `filters.js` has no store-count or discount-count feedback, and sorting by "best signal" ranks only two verdict levels with no score.
- The 3-line clamp on evidence and the tiny 0.7rem meta text make the most trust-building content hard to read at a glance.

## What to improve
1. Verify and rebuild the dataset around real, current, linked deals from named stores/sources, with per-deal checked time, source, expiry where published, and honest verdicts.
2. Give cards a stronger scanned layout: merchant, product, sale, usual, exact discount, savings, verdict reason, source, check time, expiry and both links.
3. Surface filters and a compact result count high on the page; show at least one filtered state and a readable phone view with cards in the screenshots.
4. Keep first load small, split source by job, and keep the kit's vendor and ownership files untouched.
