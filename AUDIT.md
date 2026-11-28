# Audit — Black Friday Deal Finder (2026-11-28)

## Baseline
- Repo clean at `436ebd2` on `master`, pushed to origin. No partial uncommitted work.
- Freshness anchor re-run: `makefun anchor 5ff2a738ef6ca2a670972818930754ce0b3a6269 round 34340576`.
- Existing build: 167 deals, 37 categories, 25 stores; 8 low / 15 strong / 141 event / 3 routine. First load 8 files / 17327 gzip bytes. `node main.ts` passes.

## Weak points before changes
1. **Card proof density on desktop** - source/check/condition lines are compressed and easy to miss in screenshots; "why it matters" is present but not visually prioritized as the buying reason.
2. **Trust signal hierarchy** - hero states counts, but the board can better surface verification standard (dated source, check time, direct store link) per card and in summary.
3. **Filter feedback** - active scope is described, but result bar/chips can be clearer and more actionable on mobile; reset/empty state can be stronger.
4. **Mobile card readability** - at 390px cards are dense; CTA hierarchy and spacing can be improved for tap targets and scanability.
5. **Data presentation** - savings amount is hidden on desktop cards; expiry/condition can be surfaced more consistently. Verdict meaning is available but card-level "why good" can be sharper.
6. **Accessibility/UX polish** - focus styles, button labels, dialog semantics, and live-region clarity can be tightened.
7. **Verification risk** - dataset is static and dated; I must not invent deals. Improvements must preserve sourced prices/links/evidence and keep integrity checks aligned.
8. **Capture robustness** - screenshots must be regenerated and checked for console errors; cover/phone shots must clearly show complete deal cards and proof.

## Planned improvements
- Sharpen hero and proof strip; keep fast static first load.
- Improve deal cards: clearer "why it's good", visible savings/discount/price, readable receipt/check/condition, strong store CTA.
- Improve filters/search UX: clearer chips, counts/context, empty state, keyboard/focus polish.
- Keep dataset sourced and intact; only adjust presentation/data wiring where safe and fully owned.
- Regenerate screenshots with capture.mjs, verify no console errors, run main.ts preflight.
