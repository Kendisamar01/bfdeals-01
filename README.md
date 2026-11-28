# Deal Ledger

[![Black Friday deal finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Kendisamar01/bfdeals-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Kendisamar01/bfdeals-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static Black Friday deal board with checked store prices, one published prior price per offer, source links, verdict evidence, and working search, filters and detail dialogs.

Run locally with Node 22:

```sh
node serve.ts
```

Open http://localhost:8080. To rebuild the dossier and run the entry preflight:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

To regenerate the four screenshots in `shots.json` and re-run the browser checks:

```sh
node capture.mjs
```
