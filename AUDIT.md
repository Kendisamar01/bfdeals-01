# Audit — Black Friday deal finder, final round (2026-11-28)

## Starting state
- Clean tree at `146de38 Add fresh weekend deals and sharpen phone board`, in sync with `origin/master`; no partial changes from the interrupted round were left behind.
- Re-ran the kit anchor in the repo: `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
- Baseline preflight: 238 deals, 20 lows / 17 strong / 198 event / 3 routine, 29 stores, 40 categories, first load 8 files / 17,833 gzip bytes.
- Baseline weakness: hero said “score-ranked” but showed `catalog.slice(0, 3)`; stale deals sat high in the ranking; integer prices lost separators; evidence was clamped to two desktop lines; integer savings were hidden; phone navigation disappeared; `?discount=75` disagreed with the select; fresh 27–28 November sources were not harvested.

## Changes completed
- Added `app/final-deals.js`, a later-loaded module of 52 new 27–28 November offers from 9to5Toys, TechRadar, Tom’s Guide, NBC Select and weekly deal roundups. Every row has a direct HTTPS store link, a dated HTTPS receipt, explicit sale and prior prices, evidence, condition and check stamp `2026-11-28T16:35:00Z`.
- New store coverage includes Adidas, Alo, Zappos and Samsung; new categories include Bags, Footwear and Food & drink. The Samsung Odyssey G8 low candidate was dropped after both Amazon ASIN lookups returned 404.
- Preserved the two capture invariants: `AirPods Pro 3` still matches exactly two cross-store rows and `BFRIDAY` still matches exactly one row. The required Nike evidence card remains intact.
- Rewired `app/catalogue.js` to import and freeze the new module into `allDeals`, and moved `DEAL_TOTAL` to 290 with `DEAL_MIN`/`DEAL_MAX` enforcing exact coverage.
- Strengthened `main.ts`: the build now copies `final-deals.js`, requires the new deal IDs and verdicts, asserts 33 stores / 43 categories / 23 lows, checks source dates, mutual comparisons, duplicate listings, evidence thresholds, secure links, first-load budget and all four screenshots.
- Made the hero pick list truly score-ranked through `strongestSignals()`, turned the three picks into direct evidence links, added a board CTA and live store/category/discount stats.
- Reworked cards so savings are visible, integer prices use separators, source evidence has three desktop lines and four phone lines, expiry/conditions split into readable rows, and the evidence dialog still shows price source and score math.
- Added visible quick-filter labels, kept phone navigation visible, hid only the phone header date, normalized discount URL state to the allowed steps, and compacted hero/card spacing so a full evidence card fits in the 1280×800 cover shot.
- Corrected `README.md` wording from “tracked typical prices” to the actual single published prior price per offer and documented the rebuild/capture commands.
- Rewrote every changed deliverable as a complete file with write-tool calls; `LICENSE` and `.makefun` claim files were left unchanged.

## Verification
- `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` → `Deal Ledger ready: 290 deals, 23 lows, 17 strong prices, 247 event prices, first load 8 files / 18192 gzip bytes.` Only warning: benign `MODULE_TYPELESS_PACKAGE_JSON`.
- Coverage: 290 deals across 33 stores and 43 categories; 3 routine prices; widest cut 90%; no duplicate deal IDs or store-product listings; no thin evidence/condition; all merchant and receipt links HTTPS; all comparisons mutual.
- `node capture.mjs` → all four shots captured with zero console errors and zero horizontal overflow:
  - `01-deal-board.jpg`: 8 visible, 4 complete, 497px grid top, 0px overflow, hero visible.
  - `02-filtered-board.jpg`: 8 visible, 4 complete, 273px grid top, 0px overflow; Kitchen + 40% + discount sort applied.
  - `03-verdict-evidence.jpg`: 8 visible, 4 complete, 272px grid top, 0px overflow; Nike evidence dialog opened.
  - `04-phone-board.jpg`: 3 visible, 2 complete, 50px grid top, 0px overflow; Toys + 40% + event filters applied at 390px.
- Interactive capture checks passed: `290 deals, 290 sorted`; both AirPods rows found; cross-store comparison rendered; `BFRIDAY` source text found; quick category/store/verdict filters, reset, store filter, discount sort and dialog close all passed.
- Final preflight after regenerating screenshots passed again. JPEG sizes are 193,776 / 220,564 / 114,555 / 71,293 bytes, all below the 262,144-byte cap.
- Kit check was run without a transcript bundle because the transcript bundle is created by the lane after the final marker; no `makefun submit` command was run.

## Submission state
- All work is in the public repository at `/workspace/makefun/bfdeals/repo`.
- Changes are committed and pushed to `origin/master` before the final marker.
- Final marker: `BFDEALS5-DONE`.
