[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/belski21-growl/makefun-black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/belski21-growl/makefun-black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[View the bounty on make.fun](https://make.fun/bounty/black-friday-deal-finder-01)

# Friday Verdict

A Black Friday deal finder that checks the discount instead of trusting the sticker. It lists 27 deals from six stores, shows each sale price next to its usual price, and gives every deal an honest verdict: REAL DEAL at 50% off or more, GOOD DEAL at 30 to 49%, FAIR DEAL at 20 to 29%, and THIN DEAL under 20%.

## What is inside

The board totals are $6,700.98 saved across the 27 deals, an average discount of 44%, and 10 real deals. Three Amazon deals (Echo Spot, Fire TV Stick 4K Plus, Kindle Paperwhite) had their list price raised earlier in 2026, so each one drops a tier and carries a yellow warning. All 27 prices were checked 27 Nov 2026, 07:30 UTC, against the deal roundups that reported them.

You can search live, filter by category, store, and minimum discount, sort by biggest discount, biggest saving, or lowest price, and share a filtered board through the URL hash (for example `#/?q=airpods&store=Amazon&mincut=50`). Every card links to a detail page with the full facts table and a store link, plus a note that prices move all day and should be re-checked at checkout.

The site is a static page with no network calls at runtime, no webfonts, no images, and no trackers. It uses the system font on a warm paper background, with a red sale price, blue links, and white cards.

## How main.ts works

Run `node main.ts` with Node 22 and no arguments. It copies `app/` and `screenshots/` into the output directory (`/output` by default, or the path in `MAKEFUN_OUTPUT_DIR`), then builds `dossier.json` from the copied tree using `vendor/makefun-frontend.ts`, and prints one log line with the file counts and the dossier size.

## Design

The redesign keeps the newsprint feel (warm paper, ink text, red prices) and sharpens the hierarchy: brand and tagline up top, a short lede, a verdict legend, four stat boxes, a one-line summary, then the controls and the three-column card grid. Badges are pills with white text only on dark backgrounds and dark text on pale ones, so every verdict stays readable. On a phone the header stacks, the stats become two by two, and the controls and cards go full width.
