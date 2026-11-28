# Iteration audit and improvement record

The kit's freshness anchor was re-run in this repository before any file was
changed: `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
It reprinted the existing anchor and left the license and owner claim files alone.

## State found before this pass

The tree was clean at `436ebd2` and `origin/master` pointed at the same commit.
That history already sat on top of the cited best build `1017ce2`; there were no
partial edits left to finish. The shipped finder held 110 sourced deals across
33 categories and 20 stores: eight documented lows, 15 strong prices, 84 event
prices and three routine sales. The first load was eight files and about 17.2 KiB
gzipped. The capture checks passed, but the cover showed only three complete
cards, the proof text became tiny in the judge's contact sheet, coverage had
gaps, and five stored Amazon URLs no longer opened the intended products.

## Weak points recorded before changing anything

- The desktop board began too low in a 1280x800 viewport. Two rows of long
  quick-filter labels and a wrapped verification note pushed the first card row
  out of the cover shot.
- Card evidence was small after the contact-sheet shrink: source/check receipts
  and condition lines stopped being readable at a glance.
- Coverage had no phone, home-audio or VR category. Laptops and board games had
  only one sourced row each, while the 28 November source read contained more
  offers in those and other gaps.
- The verification note still said `10:12 UTC` although the later source read
  had new offers and a later check stamp.
- Five Amazon links had been repaired once before, but the stored ASINs pointed
  to the wrong or obsolete products. A dead link or an unfiled module could ship
  silently because the preflight asserted exactly 110 deals and no new module.
- The first-load payload was already lean and had to stay lean: deal data belongs
  in modules fetched after the first paint, not in the first eight files.
- Earlier check times were honest, so each card had to keep its own time rather
  than inherit a newer catalogue stamp.

## Sources re-read for this pass

- The Verge,
  `https://www.theverge.com/gadgets/1039190/best-black-friday-2026-deals-tech-gadgets-gift-ideas`,
  updated 28 November 2026 at 03:28 UTC. Its price cards and own product links
  were read for every added row; no price was inferred from a headline or a
  different model.
- ABC News,
  `https://abcnews.com/GMA/Shop/black-friday-tech-deals-2026/story?id=138323672`,
  dated 27 November 2026, confirms the earlier catalogue's tech rows and warns
  that its prices are dynamic.
- Tom's Guide,
  `https://www.tomsguide.com/audio/headphones/black-friday-headphone-deals-november-27-2026`,
  confirms the already-listed headphone prices and also warns that prices change.

Offers whose source did not print both prices, a direct product link and a
specific reason to believe the sale was worth flagging were rejected instead of
being guessed.

## Changes made

- Added `app/fresh-deals.js` with 28 event-priced offers from the Verge source:
  `sonos-play-amazon`, `anker-laptop-power-bank-amazon`,
  `galaxy-z-fold-8-amazon`, `acer-swift-air-14-bestbuy`,
  `lego-project-hail-mary-amazon`, `ember-mug-3-amazon`,
  `apple-watch-ultra-4-walmart`, `iniu-p55-bank-amazon`,
  `hisense-canvas-55-amazon`, `pixel-buds-2a-amazon`, `dell-xps-13-dell`,
  `soundcore-liberty-5-pro-amazon`, `powerbeats-pro-2-amazon`,
  `airpods-max-2-amazon`, `meta-quest-3s-amazon`, `ghost-of-yotei-bestbuy`,
  `azul-board-game-amazon`, `cmf-buds-2a-amazon`,
  `govee-outdoor-lights-2-amazon`, `ecobee-premium-amazon`,
  `hue-festavia-65-amazon`, `fairphone-6-plus-amazon`,
  `xreal-one-pro-amazon`, `roborock-curv-2-amazon`,
  `dreame-x60-ultra-amazon`, `samsung-frame-50-amazon`, `beats-360-amazon` and
  `govee-uplighter-amazon`. Each row carries its own source date, check time,
  evidence, usual price, sale price and store URL.
- Added `app/new-deals.js` with 29 more dated Verge offers, from
  `disney-hulu-bundle-hulu` through `birdbuddy-pro-solar-amazon`. It widened the
  shelf to 167 deals, 37 categories and 25 stores.
- Repaired the five broken Amazon `linkFixes` in `app/curated-deals.js` to these
  verified product pages: `B0CFPTK5JG` (Kindle Paperwhite),
  `B0C1QWWZR4` (JBL Tune Buds), `B0FHJ7TKZM` (Ring doorbell),
  `B0C2W1KLSS` (Beats Studio Buds Plus) and `B0B1N7LJD3` (Blink Outdoor 4).
- Rewrote `app/catalogue.js` to merge all six data modules, apply the link
  repairs after the merge, take the newest check stamp and say plainly that all
  167 prices were read from dated sources by 28 November 2026 at 11:34 UTC, with
  checkout prices still to be confirmed by the shopper.
- Raised `app/integrity.js` bounds to 150–167 deals, 36 categories and 20 stores.
  Its final report names eight lows, 15 strong prices, 141 event prices, three
  routine sales, a 90% widest cut, $17,326.45 saved across the shelf and no
  issues.
- Hardened `main.ts`: both new modules are required files and later imports, all
  57 added IDs and 11 added verdict assertions are present, ten new categories
  are expected, the site must say `167 checked offers`, the note must name 167
  prices and `11:34 UTC`, and the catalogue stamp must be exactly
  `2026-11-28T11:34:00Z`. First load stays at eight files and 17,327 gzip bytes.
- Compacted `app/index.html`, `app/app.js`, `app/views.js` and `app/style.css`:
  the hero leads with the 167 checked offers and store/category coverage,
  shortcut chips fit one desktop row, quick filters show six categories and
  five stores with counts in tooltips, the desktop grid shows four columns of
  190 px cards, saved-value text moves to the phone view, and the card proof is
  shortened to the source name/date plus a compact check time. The detail
  dialog still shows the full source, check time, condition and peers.
- Regenerated all four screenshots from the same app with `capture.mjs`. The
  capture check types `AirPods Pro 3` and expects `q=AirPods+Pro+3`; JPEG
  quality is 76 so every image stays under the 256 KiB gate.

## Verification

- `auditDeals` reports no issues: 167 deals, eight lows, 15 strong prices,
  141 event prices, three routine sales, 37 categories, 25 stores, 90% widest
  cut and $17,326.45 total savings.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` reports:
  `Deal Ledger ready: 167 deals, 8 lows, 15 strong prices, 141 event prices, first load 8 files / 17327 gzip bytes.`
- All 167 merchant URLs were checked after the link repairs: 145 returned 200,
  10 returned 403 from bot protection and 12 timed out from store throttling.
  No link returned 404, and none of the five repaired product pages was broken.
- `node capture.mjs` reports all four views captured with zero page overflow:
  the cover has 12 visible and eight complete cards with the board at 335 px;
  the filtered view has 10 visible and 10 complete cards at 191 px; the verdict
  view has 16 visible and 12 complete cards at 191 px; the phone view has four
  visible and three complete cards at 44 px. It also reports
  `interactive checks: passed (167 deals, 167 sorted)` and no console errors.
- Screenshot sizes are 246,409, 230,470, 138,407 and 88,059 bytes.
- `git diff --check` is clean. The local kit gate was run with the bundled
  current and prior agent sessions:
  `node /workspace/makefun/bfdeals/kit/cli/makefun.mjs check --kit /workspace/makefun/bfdeals/kit --repo /workspace/makefun/bfdeals/repo --worktree --transcripts out/local-transcripts-final3.tar.gz`.
  No check failed; the site, license, entrypoint, snapshot, transcript presence,
  window, revision, authorship and own-work checks all pass. Repository privacy,
  ownership, creation time, pushed commit and duplicate-snapshot are checked at
  submission.
- The final tree is committed on top of `436ebd2` and pushed to `origin/master`.
  No tracked files outside the repository were changed.
