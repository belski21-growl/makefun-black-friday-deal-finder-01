# makefun-black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/belski21-growl/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/belski21-growl/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Verdict, a Black Friday deal finder that tells you whether a deal is really a deal. Fifty-nine Black Friday and Cyber Monday deals, found and price-checked by an AI agent on 27 Nov 2026, each with its store, a link to the product there, the sale price, the usual price, and the time the price was checked. Search and filter by category, store, discount and sale (including a Cyber Monday filter); sort by biggest discount, biggest saving or lowest price. Every card carries a plain-language verdict, REAL DEAL, GOOD DEAL, FAIR DEAL or THIN DEAL, computed from the discount, a warning when the list price was raised earlier in 2026, so the cut is not flattered by a higher list, and an original picture of what the product is. Thirty of the 59 links go straight to the product page; the rest go to the store search for that product, because the sources we read only linked the search. A lowest-ever note appears only where a source states it in so many words.

## What the verdict means

| Badge | Discount | Meaning |
| --- | --- | --- |
| REAL DEAL | 50% off or more | A deep cut, worth acting on |
| GOOD DEAL | 30-49% off | A solid saving |
| FAIR DEAL | 20-29% off | Worth it if you wanted it anyway |
| THIN DEAL | Under 20% off | Barely a sale, don't rush |

A deal whose list price was raised earlier in 2026 (Amazon's own Echo, Fire TV and Kindle lines) drops one tier and carries a warning on its card.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a desktop browser or on a phone. The site is static files only, no build step, no network at runtime, no keys. `main.ts` (Node 22) hands the site in for the make.fun bounty: it copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## How we check

The agent read each deal in a deals source that names the store (Benzinga, Redmond Pie, TechRadar, Tom's Guide, Yahoo Shopping, PC Guide, The Shortcut, 9to5Toys, MacRumors and others) on 27 Nov 2026 and recorded the sale price, the usual price, the source and the check time. The first 27 deals were checked 27 Nov 2026, 07:30 UTC; 32 more were added and 6 re-checked 27 Nov 2026, 22:20 UTC. Every deal page shows all of it, plus a price-history row and whether the sale runs through Cyber Monday (Mon 30 Nov 2026). Prices move all day on Black Friday, re-check at checkout before you order. Friday Verdict is not affiliated with any store named here.

---

<sub>Entered on [make.fun](https://make.fun/?ref=quick-lynx-56&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
