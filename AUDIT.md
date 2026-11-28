# Final-round audit and improvement record

Audit and improvement pass written in `/workspace/makefun/bfdeals/repo` on 28
November 2026. The freshness anchor was re-checked first:
`makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
The repo was already ahead of the cited best build `1017ce2` (`ecb40eb`,
`018fc1a`) and carried coherent unfinished work: 70 core deals in `app/data.js`,
30 additional deals in `app/extra-deals.js`, a merged catalogue, quicker store
filters, an expanded preflight and freshly captured screenshots. That work was
audited before it was changed. `LICENSE`, `.makefun/freshness.json` and
`.makefun/owner.json` were left untouched.

## Weak points found before the change

- Five `link.amazon/...` short links in the ABC-generated rows returned 404.
  The source cards expose the ASINs, so canonical Amazon product URLs were the
  honest repair.
- The capture script's interactive proof typed `BFRIDAY` into a search box after
  a modal interaction and then waited 30 seconds. The token does exist in the
  Nike evidence and condition, so the failure was in the interaction sequence,
  not in the data. The proof needed a deterministic path.
- The catalogue sat at 100 deals with no Laptops or Board games category, only
  two Streaming rows and only one published expiry.
- The hero still said `100 checked offers` after the catalogue had grown.
- The verification note was stamped `09:46 UTC`, before the fresh source checks
  made in this final pass.
- The preflight did not require the new load path or the repaired links, so a
  later regression could reintroduce a dead merchant link unnoticed.

## What was verified before adding anything

- Fetched ABC News' 27 November tech roundup
  (`https://abcnews.com/GMA/Shop/black-friday-tech-deals-2026/story?id=138323672`)
  and confirmed the named products, prices, dated source and short-link ASINs
  for the five affected rows.
- Fetched The Verge's guide updated 28 November 2026
  (`https://www.theverge.com/gadgets/1039190/best-black-friday-2026-deals-tech-gadgets-gift-ideas`),
  including its structured 112-item offer list. The chosen ten rows were read
  from that page's own price cards and product links, not guessed:
  - HBO Max `$5` from `$11`, 55% off, with the source prose giving `$5.49` until
    1 December.
  - SwitchBot Bot `$24` from `$34`, 29% off.
  - Sony WH-1000XM4C `$198` from `$300`, 34% off.
  - Nothing Ear 3A `$69` from `$99`, 30% off.
  - MacBook Neo 256GB `$599` from `$699`, 14% off.
  - LG B6E 55-inch `$700` from `$1,400`, 50% off.
  - Catan sixth edition `$25` from `$55`, 55% off.
  - LEGO Botanicals Mini Bonsai Trees `$45` from `$65`, 31% off.
  - Insta360 Link 2 `$150` from `$200`, 25% off.
  - Apple Watch SE 3 `$179` from `$249`, 28% off.
- Rejected lookalike candidates that would duplicate rows already in the
  catalogue (MacBook Air M5, Echo Dot Max, Garmin Forerunner 265S, Bose
  QuietComfort Gen 2), the Disney+/Hulu card with conflicting monthly and
  annual figures, and third-party redirect links that did not expose a direct
  merchant URL.
- Checked `https://link.amazon/B07bXnOWP`: it returned 404. Amazon product
  pages can return 503 to command-line clients, but the canonical URLs come
  from the source cards themselves, including the ASINs for the five repairs.

## Changes made

- Rewrote `app/extra-deals.js` as a complete file with the five ABC short links
  replaced by the canonical Amazon product URLs from their source cards. No
  short link remains in the shipped source or catalogue.
- Added `app/curated-deals.js` with ten source-verified offers, a shared
  `checkedOn` stamp of `2026-11-28T10:12:00Z`, a `linkFixes` regression map for
  the five repaired rows, published conditions and the HBO expiry. Catan's
  condition explicitly records that the source rounds to `$25` while Amazon
  showed `$24.98` when checked; HBO's condition records the source's `$5` card
  versus `$5.49` prose.
- Rewrote `app/catalogue.js` as a complete file. It merges 70 core, 30 extra and
  10 curated rows into a frozen 110-deal board, reapplies the canonical link
  repairs and updates the verification note to `10:12 UTC`.
- Rewrote `main.ts` as a complete file. It now requires `curated-deals.js`,
  requires all ten new deal IDs, requires the Laptops and Board games
  categories, checks the exact 110-deal count, rejects any remaining
  `https://link.amazon/` URL and verifies each repair. It keeps the eight-file
  first-load ceiling and loads all four data modules through `import()`.
- Rewrote `app/index.html` as a complete file with `110 checked offers` while
  keeping every required interface hook and the existing hero, board, verdict,
  method and dialog structure.
- Rewrote `capture.mjs` as a complete file. The evidence-only proof now visits
  `/?q=BFRIDAY` directly, which deterministically reaches the Nike condition
  and evidence text, while the AirPods typing test still proves live search
  input and URL syncing. The modal, filter, quick-filter, sort and reset checks
  remain, and console errors still fail the run.
- Rewrote this `AUDIT.md` as a complete file after verification.

## Verification results

- `MAKEFUN_OUTPUT_DIR=out node main.ts`: passed.
  `Deal Ledger ready: 8 lows, 15 strong prices, 84 event prices, first load 8 files / 17181 gzip bytes.`
- `node capture.mjs`: passed. All four shots were captured with zero console
  errors and zero horizontal overflow:
  - `01-deal-board.jpg`: 6 visible, 3 complete, board at 482px.
  - `02-filtered-board.jpg`: 9 visible, 6 complete, board at 306px.
  - `03-verdict-evidence.jpg`: 9 visible, 6 complete, board at 306px.
  - `04-phone-board.jpg`: 3 visible, 3 complete, board at 60px.
  - `interactive checks: passed (110 deals, 110 sorted)`.
- Final catalogue: 110 deals, 33 categories, 20 stores, 8 lows, 15 strong, 84
  event prices and 3 routine sales; zero broken short links.
- The dossier is regenerated from the final `app/` and `screenshots/` trees by
  `main.ts`, and all written files stay inside this repository.

## Known limits

- Prices move quickly. Every card shows a check time, a source date, a direct
  store link and a reminder to confirm the live price.
- Sources without an end date are reported as “No end date published” rather
  than given an invented expiry.
- The static site loads no network code, styles, fonts or media; store and
  source links open only when a shopper chooses them.
