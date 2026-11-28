# Audit — Black Friday deal finder, final refinement (2026-11-28)

## Starting state
- Repository was at `1363f61 Add sourced roundup deals and sharpen search`, pushed to `origin/master`; only `screenshots/04-phone-board.jpg` was dirty from a baseline capture.
- Re-ran `node /workspace/makefun/bfdeals/kit/cli/makefun.mjs init --license MIT --keypair /workspace/makefun/makefun-keypair.json`; it printed the unchanged anchor `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
- Baseline capture passed: 12/10/16/2 visible cards, 8/10/12/1 complete cards, 0px overflow, no console errors, interactive checks passed with 206 deals.
- Baseline preflight passed: 206 deals, 14 lows, 18 strong prices, 171 event prices, 3 routine sales, first load 8 files / 17,834 gzip bytes.
- The prior `AUDIT.md` described the earlier `734e5d7` baseline, not the current `1363f61` work.

## Weak points found
- **Top-of-board freshness**: four of the ten highest-scoring deals came from sources dated 19–25 November (`nike-jordan-trunner-nike`, `ff7-remake-xbox`, `insignia-fridge-bestbuy`, `ninja-slushi-bestbuy`). Two Best Buy rows publish an end date of 28 November and should not lead the final board.
- **Evidence balance**: 171 of 206 offers were `event`, only 14 were `low` and 18 were `strong`. Score is dominated by cut size, so shallow evidence crowded the top.
- **Store concentration**: 143 of 206 offers were Amazon, 22 Walmart and 13 Best Buy. The breadth claim was weaker than the card count suggested.
- **Fresh proof not harvested**: the 28 November 9to5Toys Anker roundup listed dozens of explicit “lowest price”, “2026 low” and “all-time low” offers; only a handful had been added and several existing Anker rows still carried weaker `event` verdicts.
- **Cross-store breadth missed**: the 28 November ABC general and Walmart roundups named Target, Macy's, Sur la Table, Pottery Barn, HexClad, brooklinen and Walmart products with printed sale/regular prices that were not on the board.
- **Phone composition**: the phone screenshot showed two cards and one complete card because smooth scrolling was still settling; card copy also used four clamped evidence lines.
- **Brittle counts**: `DEAL_TOTAL`, the verification note, hero proof strip, expected verdicts and required IDs all had to move together.

## Changes made
- Added `app/weekend-deals.js` as a later-loaded module with `32` freshly checked 28 November offers, each with a canonical HTTPS store URL, a dated source URL, an explicit condition, a check stamp of `2026-11-28T16:35:00Z`, and at least one sentence of evidence.
- Added `weekendFixes` for four existing Anker rows where the new source explicitly claims a low: `anker-maggo-2-pro-10k-amazon`, `anker-laptop-power-bank-amazon`, `anker-universal-charger-amazon`, and `anker-prime-qi2-foldable-amazon`. The fixes also replace stale affiliate URLs with canonical Amazon product URLs where the source points to a different ASIN.
- New Anker rows include documented lows `anker-100w-laptop-smart-charger-amazon` (“Lowest price”) and `anker-10in1-smart-hub-amazon` (“Lowest price”); their short `amzn.to` links were resolved to canonical Amazon product URLs.
- New cross-store rows add Target, Sur la Table, HexClad, brooklinen and Pottery Barn coverage, plus Walmart products with a published `29 Nov 2026` end date.
- Wired the new module into `app/catalogue.js`, `main.ts` required/later file lists, `REQUIRED_DEAL_IDS`, `EXPECTED_VERDICTS`, `EXPECTED_CATEGORIES`, and `weekendFixes` checks.
- Raised `CHECK_STAMP` to `2026-11-28T16:35:00Z` and `DEAL_TOTAL` to `238`; updated the verification note and hero proof strip to `238 checked offers`, `29 stores · 40 categories`, `20 documented lows`.
- Changed `html { scroll-behavior: smooth; }` to `auto` so capture scrolling is deterministic, and compacted phone card evidence, condition, and foot spacing.
- Rewrote each changed deliverable file in full rather than leaving stale content in place.

## Verification
- `auditDeals(deals)` reports no issues: `238` deals, `20` lows, `17` strong prices, `198` event prices, `3` routine sales, `29` stores, `40` categories.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` passed: `Deal Ledger ready: 238 deals, 20 lows, 17 strong prices, 198 event prices, first load 8 files / 17833 gzip bytes.`
- `node capture.mjs` passed with no console errors:
  - `01-deal-board.jpg: captured (12 visible, 8 complete, 310px, 0px overflow)`
  - `02-filtered-board.jpg: captured (13 visible, 12 complete, 187px, 0px overflow)`
  - `03-verdict-evidence.jpg: captured (16 visible, 12 complete, 187px, 0px overflow)`
  - `04-phone-board.jpg: captured (4 visible, 3 complete, 44px, 0px overflow)`
  - `interactive checks: passed (238 deals, 238 sorted)`
- Search, cross-store comparison, BFRIDAY evidence, quick category/store filters, reset, and all four required screenshot paths were re-verified by `capture.mjs`.
- The only Node warnings are the pre-existing `MODULE_TYPELESS_PACKAGE_JSON` notices for untyped `.ts`/`.js` files.

## Outcome
- The board now leads with more explicit low-price evidence, broadens merchant coverage from 25 to 29 stores, and shows three complete phone cards instead of one while keeping every card linked, stamped and sourced.
- The final artifact is ready for kit checks, commit and push to `origin`.
