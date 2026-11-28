# Deal or Dud? — Black Friday 2026 Truth Check

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fengzhengshi-max/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fengzhengshi-max/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday deal finder for the make.fun bounty
**black-friday-deal-finder-01** ($250, top 20 share). 38 real deals, price-checked
at the store during Black Friday week 2026, each with its product, store, store
link, sale price, usual price, discount and check time — plus a verdict on
whether the deal is really a deal (NEW LOW / STRONG PRICE / DECENT / ROUTINE),
with the evidence for the call.

## Run it

```sh
node serve.ts        # http://localhost:8080
```

No build step, no network requests: `app/` is plain static files and the deals
live in `app/deals.js`.

## Hand it in

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to
the output directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts`.

## How the prices were checked

Every price was read from a deals source that names the store, 18–26 Nov 2026
(see the Sources list at the bottom of the site and in `app/deals.js`). The
“usual” price is the store's own regular price as reported by that source.
Store links go to the store's own search for the exact product. Prices move
fast in Black Friday week — the site tells shoppers to confirm the live price
before buying.

## License

MIT — see `LICENSE`.
