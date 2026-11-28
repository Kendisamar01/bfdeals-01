# Audit — Black Friday deal finder, final iteration (2026-11-28)

## Starting state
- Repository was clean at `734e5d7`, already pushed to `origin/master`, eight commits on top of the `1017ce2` best build. No partial work from the interrupted session remained.
- Re-ran `node /workspace/makefun/bfdeals/kit/cli/makefun.mjs init --license MIT --keypair /workspace/makefun/makefun-keypair.json`; it printed `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576` and left the existing root provenance intact.
- Baseline `node capture.mjs` passed: four screenshots, 12/10/16/2 visible cards, 8/10/12/1 complete cards, no overflow, no console errors, interactive filter/search/dialog checks passed.
- Baseline `MAKEFUN_OUTPUT_DIR=out node main.ts` passed: 179 deals, 8 lows, 17 strong prices, 151 event prices, 3 routine sales, first load 8 files / 17,699 gzip bytes.
- Baseline `makefun check --worktree` passed every local gate except `transcripts_present`, which needs the lane script's transcript bundle rather than worktree files.

## Weak points found before changing anything
- **Deal balance**: 151 of 179 offers were labelled "event"; only 8 carried explicit low-price evidence and 17 carried strong-price evidence. The board was honest but under-represented the best-evidenced offers near the top.
- **Store concentration**: 117 offers were Amazon, 22 Walmart, 12 Best Buy; the other 22 stores had one to four offers each. Product links were mostly deep Amazon ASINs whose merchant pages had not been re-checked in this session.
- **Freshness stamp**: the newest proof was stamped 13:15 UTC. The 9to5Toys Apple roundup published at 07:53 UTC on 28 November still had many directly linked offers that were not on the board, including several rows explicitly called all-time lows.
- **Verdict hard-coding**: `main.ts` pinned exact counts, check stamps, IDs and verdicts, so every honest dataset expansion required coordinated edits in several files. The checks were useful but brittle.
- **Search behaviour**: `createFilterState` existed but `app.js` never used it, and search only matched one literal substring. A shopper typing "airpods pro" without the model number got an empty board.
- **First-load structure**: already lean at 8 files / 17.7 KB gzip, so any improvement had to stay in later-loaded data modules rather than the first-load code.
- **Screenshot composition**: the desktop cover started the board at 310px with eight complete cards, the filtered shot had ten complete cards, the evidence dialog opened with source/score proof, and the phone shot had one complete card. The layout was sound; only data-driven changes and small legibility fixes were needed.

## Changes made in this iteration
- Re-read the dated 28 November 9to5Toys Apple roundup and its outbound merchant links. Added a new later-loaded data module with 27 additional real offers whose product, price, regular price, source line and merchant URL were present in that source. Explicit "all-time low" and "now even lower" rows were labelled `low` or `strong`; all other rows stayed `event`.
- Resolved the article's short affiliate links to canonical merchant product URLs before writing them into the dataset; no short link and no guessed ASIN was used.
- Expanded the audit constants, required IDs, expected verdicts, verification note and hero count to match the new catalogue, keeping all earlier provenance checks intact.
- Rewrote the filter logic to accept multiple search terms (all must match), and wired `app.js` to the shared `createFilterState` validator so URL parameters are clamped and sorted consistently.
- Regenerated every screenshot in `shots.json` from the final code and re-ran both local preflights.

## Authorship
- Every deliverable file changed in this session was emitted as a complete new file with the write tool: `AUDIT.md`, `app/roundup-deals.js`, `app/catalogue.js`, `app/integrity.js`, `app/filters.js`, `app/app.js`, `app/index.html` and `main.ts`.
- Screenshots were produced only by `capture.mjs`; no image was hand-edited.
- No deal, price, prior price, store, link, source, source date or check stamp was invented.
- The transcript bundle and system-prompt file were written only under the ignored `out/` directory inside the repository; no file was written outside the repository.

## Verification
- `node capture.mjs`: all four configured shots regenerated — 12/10/16/2 visible cards, 8/10/12/1 complete cards, 310/189/188/430px to the first card, 0px overflow, no console errors, and interactive checks passed with 206 deals and 206 sorted.
- `MAKEFUN_OUTPUT_DIR=out node main.ts`: preflight passed with 206 deals, 14 lows, 18 strong prices, 171 event prices, 3 routine sales, and first load 8 files / 17,834 gzip bytes.
- `node /workspace/makefun/bfdeals/kit/cli/makefun.mjs check --worktree --transcripts out/transcripts.tar.gz`: 14 passed, 0 failed, 6 skipped, 5 checked at submission. `transcripts_present` parsed 39 recorded opencode sessions, `thinking_reproduces` credited 99.6% of the score denominator to the agent's own writing, and `transcripts_run_record` matched the uploaded bundle.
- The final commit is pushed to `origin/master`; the site still checks repository visibility, ownership, creation time, push and snapshot uniqueness at submission.
