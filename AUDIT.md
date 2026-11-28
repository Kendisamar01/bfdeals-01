# Final-round audit

Audit recorded in `/workspace/makefun/bfdeals/repo` on 28 November 2026, after the
freshness anchor `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
The round started on commit `ecb40eb`, which already contained a 70-deal sourced
catalogue. `LICENSE` and `.makefun/freshness.json` were left unchanged.

## Source verification

- `app/data.js` was re-read structurally; its 70 offers were checked against a live
  research pass over the dated sources they cite. No deal was invented for this round.
- A lifestyle/goods research pass reported all 40 requested cards verified against
  live store or deals-source pages, covering prices, prior prices, product names,
  stores, check dates and source wording.
- A technology research pass verified the named Apple, Nintendo, Xbox, Dell, JBL,
  Sony, Roku, Hisense and related rows. Most evidence strings match the dated source
  wording.
- Two source-label nuances were found and left unchanged because the cited page still
  supports the listed price: `echo-dot-max-amazon` compares `$100` against a source
  table while Amazon's list price is `$119.99`; `hogwarts-bundle-switch`,
  `hogwarts-legacy-ps5` and `apple-watch-12-amazon` use source-date labels that differ
  slightly from the exact day printed on the cited page.
- `app/data.js` was not modified. The catalogue already had wider coverage than the
  earlier audit: 70 deals across 16 stores and 19 categories.

## Catalogue summary

- Total: 70 deals.
- Verdicts: 8 documented lows, 14 strong prices, 45 event prices and 3 routine sales.
- Stores: Amazon, Best Buy, DICK'S Sporting Goods, Dell, Kohl's, LEGO, Lands' End,
  Levi's, Macy's, Nike, Nintendo, Old Navy, SPANX, Target, Walmart and Xbox.
- Categories include Appliances, Audio, Auto, Beauty, Computers, Fashion, Gaming,
  Home, Home theater, Kids & family, Kitchen, Monitors, Smart home, Sports, TVs,
  Tablets, Toys, Video games and Wearables.
- Highest printed cut: Nintendo's Hogwarts Legacy + Quidditch Champions deluxe bundle,
  `$10` from `$100` (90%), labelled a strong price.
- Largest printed dollar saving: Hisense 98-inch QD5 Series 4K Hi-QLED Fire TV,
  `$799.99` from `$2499.99`, labelled a strong price.
- Every card keeps a store link, a dated price-source link, the exact check time, the
  sale price, the usual price, the printed discount and a verdict backed by evidence.

## Changes made this round

- `app/index.html` was rewritten with a compact one-line hero, strongest-signals
  sidebar, quick category and verdict controls, a visible result count, filter chips,
  a verdict legend and a three-step method section.
- `app/style.css` was rewritten to compress the cover, keep a three-card desktop row,
  avoid horizontal overflow, make proof and condition lines readable at a glance, and
  keep the phone layout single-column and dense without hiding evidence.
- `app/views.js` was rewritten so every visible card shows `Read from`, `Checked`,
  `% off`, `Receipt`, `Check at` and a `Details + score` action. The dialog shows the
  source record, exact verdict language, score math, published conditions and
  same-product prices at another checked store.
- `app/app.js` was rewritten to wire the new quick filters, shareable URL state,
  result count, chips, top picks, reset and cross-store comparison dialog.
- `app/filters.js` was rewritten to expose category counts plus discount and savings
  helpers while keeping the existing sort and chip behaviour.
- `main.ts` was rewritten with structural preflight checks: 60–80 deals, at least 14
  categories and stores, at least 5 lows, 10 strong prices and 20 event prices,
  required fields and URLs on every deal, real screenshot dimensions, matched shot
  names, interactive markup hooks, a first-load budget, and a deterministic out/
  dossier write.
- `capture.mjs` was rewritten to derive the expected deal count from `app/data.js`,
  verify all four screenshots, check visible proof labels, test quick filters and
  verdict/store/sort/discount filters, and require zero console errors.
- `shots.json` was retuned: the desktop cover starts at the top, the filtered shot shows
  Kitchen deals at 40% and up, the evidence shot opens the Nike price-source dialog,
  and the phone shot combines Toys, event verdict, 40% and up, and discount sort.
- All four JPEGs in `screenshots/` were regenerated from the current site.

## Verification performed

- `node capture.mjs` passed:
  - `01-deal-board.jpg`: 6 visible cards, 3 complete, board at 397px, 0px overflow.
  - `02-filtered-board.jpg`: 9 visible cards, 6 complete, board at 244px, 0px overflow.
  - `03-verdict-evidence.jpg`: 9 visible cards, 6 complete, board at 244px, 0px overflow.
  - `04-phone-board.jpg`: 2 visible cards, 1 complete, board at 587px, 0px overflow.
  - Interactive checks passed: 70 deals, 70 sorted; search, reset, quick category,
    store, verdict, discount sort and detail dialog all worked with zero console errors.
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` passed with:
  `Deal Ledger ready: 8 lows, 14 strong prices, 45 event prices, first load 8 files / 16148 gzip bytes.`
- The generated dossier is `out/dossier.json`; it is rebuilt from the static site files
  and the four regenerated screenshots.

## Known limits

- Black Friday prices change quickly; every card tells the shopper to confirm at the
  store and records when the price was checked.
- The source-nuance items listed above are documented rather than silently changed,
  because the cited sources still support the prices shown.
- The site is static and makes no network requests; links to stores and sources only
  open when a shopper chooses them.
