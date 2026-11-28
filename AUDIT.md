# Final-round audit — recorded before edits

Audited `/workspace/makefun/bfdeals/repo` at commit `1017ce2` by reading `main.ts`,
`serve.ts`, `capture.mjs`, `shots.json`, `AUDIT.md`, every file in `app/`, the kit
`RULES.txt`, and the four configured screenshots. Nothing in the app was changed
before this audit was written.

## What already works and will be kept
- `app/` is a zero-build static site with a small, well-split source: `index.html`,
  `style.css`, `main.js`, `app.js`, `filters.js`, `score.js`, `views.js` and a
  deferred `data.js`. The dossier's first load stays small because the catalogue is
  dynamically imported.
- Search, category, store, discount and sort controls are real, shareable through the
  query string, and render a matching count and filter chips. The detail dialog,
  source links and store links work.
- `main.ts` already has authored preflight checks and writes a byte-stable dossier
  through the unchanged vendored library. `serve.ts` serves the site safely for local
  testing and screenshots.
- `capture.mjs` renders every configured screenshot in Chromium, checks that cards,
  counts, filters and dialogs agree, and rejects console errors. Its screenshot set
  covers desktop, filtered, dialog and phone views.

## Weak points found before this round
1. Deal quality is uneven: 40 listings is a good base, but most are labelled only
   `event`; few cards quote the exact evidence language that makes a price a real low
   or a doorbuster. Several evidence strings paraphrase without naming the source's
   wording.
2. Category coverage is narrow. Kitchen, Toys, Audio and Video games dominate; there
   are no Sports & Fitness listings, no compare-across-stores pairs, and only one
   large appliance.
3. Store links in some older roundups were encoded redirects. Canonical product URLs
   should be checked and used directly so a reviewer opening a card lands on the
   named product.
4. The score is opaque. A card shows a number without saying what it weighs, and the
   dialog's score math is easy to miss in the shrunk judge sheet.
5. The top card is a single "top score" sidebar. Shoppers benefit more from a row of
   the strongest verified signals, each with a visible verdict and exact source date.
6. The cover viewport spends too much height on the hero; the first row of cards is
   cut. The judge sees the site mostly through screenshots, so the cover must show the
   hero, the filters and at least one complete row of cards at once.
7. Card meta is small when the contact sheet is shrunk: `source ↗`, `store ↗` and an
   abbreviated check time are hard to read. The `Why` line is clamped to two lines and
   hides the best evidence.
8. The phone screenshot shows one card only and does not expose a way to quickly clear
   or change filters. At 390px the card links stack, making the proof line less obvious.
9. `capture.mjs` hardcodes "40" and one dialog deal id, so it breaks when the catalogue
   improves. It should derive the expected count from the data module and keep the
   same functional checks.
10. `main.ts` preflight is coupled to the exact indentation of `data.js` and hardcodes
    40 ids, seven Kitchen deals and five Toys deals. It should parse deal objects
    structurally, validate every required field and check real screenshot dimensions.
11. Some prior entries used source dates from 19–20 November while the check time was
    28 November. That is honest, but the freshness rule should be stated visibly so
    an older source is not mistaken for a stale price.
12. `AUDIT.md` was stale: it described an older 15-listing board even though the repo
    held 40 sourced listings. The audit trail should reflect the actual current build.

## Verification sources opened again this round
- The Verge, "The absolute best Black Friday deals you can still get", updated
  28 November 2026 03:28 UTC: exact table rows for AirPods Pro 3 ($149/$249),
  Switch 2 + Mario Kart World ($499/$550), MacBook Air 13 M5 512GB ($999/$1299),
  iPad 11th gen 128GB Wi-Fi ($379/$449), JBL Tour One M3 ($150/$450), Roku Pro
  Series 4K OLED 55-inch ($700/$1000) and Sony DualSense ($54/$75). It also lists the
  same AirPods, Switch 2 and iPad prices at multiple stores, which supports honest
  cross-store comparisons.
- ABC News tech roundup, published 27 November 2026 11:25 UTC: Insignia 55-inch F50
  at Best Buy, $169.99 from $349.99, marked 51% off; the page explicitly warns that
  prices are dynamic.
- DealNews Nike Jordan Trunner Flow page, published 25 November 2026: `$38` from
  `$85` with code `BFRIDAY`, described as `$17 under our previous mention, and the
  best price we've seen`.
- Additional live checks by research agents on 28 November 2026 covered ABC News,
  DealNews, Gizmodo, Tom's Guide, CNN Underscored, Good Housekeeping and retailer
  pages for the new home, fashion, beauty, toy and sporting-goods listings.

## Change plan
1. Replace `app/data.js` with a larger, wider catalogue whose evidence quotes the
   named source, keeps canonical https store links, records exact check times and
   includes honest verdicts (documented low, best price, doorbuster, event price or
   routine sale). Add cross-store comparison ids for the products the sources list at
   two stores.
2. Replace `app/score.js`, `app/views.js`, `app/filters.js`, `app/app.js`,
   `app/index.html` and `app/style.css` with a clearer board: a compact evidence-led
   hero, three strongest-signal picks, larger card proof lines, a verdict filter,
   visible score explanation, comparison links and a denser but readable phone layout.
3. Rewrite `main.ts` with structural data validation, real JPEG dimension checks,
   deterministic output copying and the unchanged vendored dossier call.
4. Update `capture.mjs` to derive the expected deal count from `app/data.js`, verify
   the new filters and comparison affordance, regenerate all four screenshots and
   require zero console errors.
5. Commit the work on top of `1017ce2`, run `MAKEFUN_OUTPUT_DIR=out node main.ts`, and
   run the kit's local verification.
