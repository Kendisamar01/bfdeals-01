# Round-3 audit — before edits

Recorded in `/workspace/makefun/bfdeals/repo` after reading `main.ts`, `serve.ts`,
`capture.mjs`, `shots.json`, all files in `app/`, the kit rules and the four
configured screenshots. No source file was changed before this audit.

## What the round-2 entry did
- The board carried 40 listings across 17 categories and 16 stores. Search, category, store and discount filters worked through `app/app.js` and `app/filters.js`; sorting had five modes. The dialog in `app/views.js` opened and closed correctly. Keep this structure.
- `app/data.js` was 709 lines of literal deal objects with a named source URL, publication date, per-deal check time, condition and expiry for many entries. It already improved on the round-1 "one aggregator" problem, but it still mixed source dates from 19–28 November with check times from 01:34–01:42 UTC.
- `main.ts` was only 28 lines of copy/dossier plumbing. It ran no preflight checks, silently copied every file in `screenshots/`, and contained no agent-authored validation logic. The transcript gate rejected the previous submission because this entrypoint had zero authored lines.
- `score.js` rewarded raw discount at 0.75 weight and added only small fixed bonuses for evidence, freshness and expiry. A routine 70%-off item could outrank a documented new low, and the card did not explain the score.
- `views.js` showed a score, verdict tag, savings line, clamp of two lines of evidence, source link, store link and abbreviated check time, but the check time used only day and hour:minute, and the source link was named only "source".
- `index.html` used a dark hero and a side "top score" card, then a filter bar. At the cover viewport the cards started low; the phone screenshot scrolled to the grid, but the card meta text was small when the contact sheet was shrunk.
- `capture.mjs` checked that cards rendered, that result count matched, that a card contained "Checked", "% off", "source" and "store", that Kitchen/40%/discount filters applied, that the evidence dialog opened, and that "AirPods" search returned exactly one card. Keep those checks; they make the screenshots prove the site works.

## Problems found
- The previous source set leaned heavily on DealNews and Gizmodo for the strongest evidence and on ABC roundups for event prices. Many cards were labelled only "Event price", so the board did not clearly distinguish documented lows from ordinary Black Friday cuts.
- Several Amazon links were canonical `/dp/` URLs from earlier checks, but a few ABC links used `link.amazon/<code>` or `goto.target.com/<code>` redirects. Those opened the right product, but the store link did not visibly name the product page. Where a redirect was used in this audit, the final product URL was resolved and checked again.
- Some displayed discounts were truncated by the source rather than computed from the two prices: `$99` from `$299` was labelled 66% off, and `$379` from `$449` was labelled 15% off. Exact arithmetic gives 67% and 16%. The board should compute the percentage from the prices it shows.
- The top `score` was opaque and discount-heavy. A more honest score should cap the discount contribution and give the published evidence claim more weight.
- `AUDIT.md` itself was stale from round 2: it described a 15-listing DealForecast board even though the repository already held 40 sourced listings. It had to be replaced before new source work.

## Sources re-read in this session
- ABC Walmart roundup (`id=138083288`, published 27 November 2026, event through 29 November): exact prices and encoded store links for Beats Studio Pro, JLab Go Air Pop, AirPods Pro 3, Lenovo 100E Chromebook, iPad A16, Switch 2 bundle, Beautiful slow cookers, glass containers, Astercook boards, Keurig K-Express, Christmas tree, dog bed, Shark FlexStyle and Pokémon Elite Trainer Box.
- ABC 40%-off roundup (`id=138384458`, published 27 November 2026): FeatherFree jacket, ELEMIS cleansing balm and Hisense 65-inch S7 Canvas TV.
- ABC under-$100 roundup (`id=138320454`, published 27 November 2026): Lenovo 100E Chromebook, Insignia 32-inch Fire TV.
- ABC home roundup (`id=138290792`, published 27 November 2026): Cuisinart cutlery set, Macy's Hotel Collection robe and Jadence washable rug.
- ABC fashion roundup (`id=138116529`, published 27 November 2026): Old Navy wool-blend turtleneck and Lands' End Max 600 coat.
- ABC beauty roundup (`id=138216373`, published 27 November 2026): Youth To The People moisturizer and Kiehl's Ultra Facial Cleanser.
- ABC toy roundup (`id=138216392`, published 27 November 2026): Melissa & Doug grill, SpongeBob air hockey table and Toy Story RV Friends set.
- DealNews, Gizmodo and store pages already checked in this entry for Apple Watch Series 12, MacBook Air M5, Fire TV soundbar, Hisense 98-inch QD5, Ninja AF181, Martha Stewart mixer, Cuisinart TOA-55, LEGO Volvo L120, Hogwarts bundles, Final Fantasy VII Remake and the Target Toy Story set.

## Changes planned
1. Replace `app/data.js` with exactly 40 deals drawn from the sources above, using computed discounts, canonical product URLs, per-deal check times, source publication dates, published expiry and verdicts that match the evidence.
2. Replace `app/score.js` with a score that caps raw discount at 70%, weights evidence more heavily and explains the verdict levels.
3. Replace `app/views.js`, `app/app.js`, `app/index.html` and `app/style.css` with clearer cards, a compact first viewport, larger meta text, visible source names and a readable phone layout.
4. Fully rewrite `main.ts` with authored deterministic validation of data, screenshots and output limits before writing the byte-compatible dossier.
5. Regenerate all four screenshots in `shots.json`, rerun `capture.mjs`, run `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, commit, and hand off to the lane script for the server-side check.
