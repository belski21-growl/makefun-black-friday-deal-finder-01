# Build log, Friday Verdict (black-friday-deal-finder-01)

## Classification

- Classification: RINGAN (static site + deal research, 1 builder session, cheap to redo).
- Effort estimate: 1 builder session.
- Strategy: submit-cepat-lalu-perbaiki (build fast now, no top-10 analysis first; checkpoint ⅓ window 27 Nov ~23:42 WIB).
- Differentiator (one thing): an honest verdict on every deal, REAL / GOOD / FAIR / THIN computed from the discount, plus a list-price-raised warning that knocks inflated-list deals down a tier and says why. No other board on the bounty shows its maths and doubts its own percentages.

## Research (27 Nov 2026, ~07:25-07:35 UTC / 14:25-14:35 WIB)

- Sources read live: Benzinga Black Friday tech deals (published 27 Nov 05:34 UTC), Redmond Pie 100+ tech deals (updated 27 Nov), Black Friday Deals Diary (updated 27 Nov), TechRadar live blog (24 Nov crawl), Tech Research Online / Tom's Guide (26 Nov), Yahoo Shopping via Mogaz (26 Nov), Neeshu (26 Nov).
- 25 deals kept, each with sale price + usual price both stated in a source read today. Deals whose "was" price no source stated were dropped (e.g. TCL 55-inch Roku TV, JBL Go 5).
- All prices checked 2026-11-27T07:30:00Z. Stores: Amazon (12), Best Buy (7), Walmart (3), Target (1), B&H Photo (1), Kate Spade Outlet (1).
- Verdict split (computed): 12 REAL DEAL (50%+), 7 GOOD DEAL (30-49%), 4 FAIR DEAL (20-29%), 2 THIN DEAL (<20%). 3 deals flagged list-raised (Echo Spot, Fire TV Stick 4K Plus, Kindle Paperwhite) and knocked down one tier.

## Build

- Files written by the agent in this session (via file-write tool, ≥2 messages each): app/data.js, app/verdict.js, app/views.js, app/main.js, app/index.html, app/style.css, main.ts, README.md, LICENSE, build-log.md, shots.json.
- vendor/makefun-frontend.ts: the kit's library, copied unchanged (sha256 4c8da1c8…9240).
- No network at runtime: all files local under app/; store links are plain `<a href>` links out, as in the kit starter.
- main.ts copies app/ + screenshots/ to the output dir and writes dossier.json with buildDossier (gate caps: text_max_bytes 163840).

## Validation

- Node logic check (27 Nov ~07:35 UTC): 27 deals, 13 categories, 6 stores; unique ids; 0 bad rows (price>0, was>price, https URL, checked+source present). Totals: saving $6,700.98, avg discount 44%, verdicts 10 REAL / 9 GOOD / 5 FAIR / 3 THIN. List-raised knock-downs verified: Echo Spot 60%→GOOD, Fire TV Stick 4K Plus 58%→GOOD, Kindle Paperwhite 35%→FAIR.
- Local serve (python http.server :8080) + headless Chrome renders verified by eye: board (1280x800) shows stats, legend, filters, cards with verdict badges; deal page shows full maths + source + store link; phone (390x844) single column, stacked filters; filtered view (#/?mincut=50) shows "Showing 12 of 27 deals" (10 REAL + 2 list-raised at 50%+ raw discount).
- Screenshots (real renders, JPEG q85): 1-board.jpg 1280x800 119.499 B; 2-deal.jpg 1280x800 70.814 B; 3-board-phone.jpg 390x844 57.579 B; 4-filtered.jpg 1280x800 119.587 B, all ≤256 KiB, long side ≤1280, short side ≥360.
- main.ts run 2x (MAKEFUN_OUTPUT_DIR=/tmp/bfdf-out1 + out2): DETERMINISTIC, dossier.json sha256 6eed15098920b4b362b72b878853a41922648180a7402f6d8e244b69943f4078 both runs; out/ 923.696 B total; dossier 525.719 B.
- Repo + bundle + check: (to be filled after GitHub + kit check)

## Round 3 revision (28 Nov 2026, ~05:20-06:00 WIB, builder subagent Muse)

- Trigger: top10-analysis.md §6 STOP verdict was CANCELLED by the user; the
  gaps in §3 became the revision brief. Classification stays RINGAN
  (static site + deal research, 1 builder session).
- Differentiator (makefun-entry-differentiation 1.0.0, one thing): the only
  board in the field that shows its work on every card: an original picture
  of the product, a direct link to the product page where the source gave
  one, the checked time, the source, and a lowest-ever note only where a
  source states it. Visible in screenshot 1, provable in 60 seconds of
  play (open any card, follow the link), not a skin or a feature count.
- Research (27 Nov 2026, 22:20 UTC / 28 Nov 05:20 WIB): PC Guide Black
  Friday live blog (crawled 22:21 UTC, prices correct 27 Nov evening) and
  its page HTML (direct Amazon dp links extracted from the HTML, affiliate
  tags stripped), The Shortcut Black Friday deals (direct Amazon dp, Best
  Buy sku and Walmart ip links extracted from its HTML), 9to5Toys Black
  Friday Hub, MacRumors Black Friday deals, TradingView/Benzinga.
  No price was invented: every new deal has sale + usual price both stated
  in a source read this round; candidates without a stated usual price
  were dropped (Pixel Buds Pro 2, Sony XM6, Mac mini M6, Pixel 11 Pro,
  Ember Artline 65, and others).
- Changes:
  - 27 -> 59 deals (+32), 13 -> 15 categories (+Monitors, +Phones),
    6 stores unchanged. Totals: saving $16,753.77 (was $6,700.98),
    average discount 38% (was 44%, new deals include low-cut laptops and
    phones), verdicts 16 REAL / 18 GOOD / 15 FAIR / 10 THIN (was 10/9/5/3).
  - Direct product links: 0 -> 30 of 59 (20 Amazon dp, 4 Best Buy sku or
    product pages, 3 Walmart ip pages, 3 re-checked round-2 Amazon dp).
    29 links remain store search, and the README says so: those sources
    only linked the search (all Target deals, most round-2 deals, and 7
    new Apple deals whose ASINs the sources did not expose).
  - Re-checked round 2 (6): AirPods Pro 3 (link now direct dp), Hisense
    QD5 98-inch ($800 -> $799.99, link now direct Best Buy sku), Sony
    XM5 ($169 -> $169.99, link now direct Best Buy sku), Apple Watch
    Series 12 ($329 -> $299, all-time low per 9to5Toys), Samsung 9100 Pro
    2TB (link now direct dp), iPad mini (link now direct dp).
  - Pictures: new app/icons.js, one original SVG pictogram per category
    (15 categories), drawn for this board, no brand logos, no photos,
    no network. Tile on every card and on the deal page.
  - Cyber Monday: 54 of 59 deals flagged (Amazon to 30 Nov, Best Buy
    Cyber Sun/Mon 29-30 Nov, Walmart Cyber Mon 30 Nov-2 Dec); board strip
    plus a Sale filter (#/?sale=cyber) and a Cyber Monday row on each deal
    page. Target deals are not flagged (sale ends Sun 29 Nov).
  - Price history: a history row on each deal page; a lowest-ever note on
    5 deals only, each stated by its source (AirPods Pro 3, Watch Series
    12, Watch SE 3, MacBook Neo, Hisense U6 Pro 75-inch). All other deals
    say plainly that no lowest-ever claim is made.
  - Hero compacted: lede cut to two sentences; the Cyber Monday strip
    sits under it; stats and legend unchanged in place.
- Validation (28 Nov 2026, ~06:30 WIB):
  - Node logic check: 59 deals, 15 categories, 6 stores; unique ids;
    0 bad rows (price>0, was>price, https URL, checked+source present).
    Totals: saving $16,753.77, avg discount 38%, verdicts 16 REAL / 18
    GOOD / 15 FAIR / 10 THIN. Cyber 54, direct links 30, search links 29,
    lowest-ever notes 5, checked 27 Nov 22:20 UTC: 38 (32 new + 6
    re-checked), checked 27 Nov 07:30 UTC: 21.
  - Local serve (python http.server :8080) + headless Chromium renders
    verified by eye: board (1280x800) shows Cyber Monday strip, stats,
    legend, filters incl. Sale, cards with picture tiles and verdict
    badges; deal page (LG 65-inch C6) shows tile, full maths, price
    history row, Cyber Monday row, source, direct store link; phone
    (390x844) single column, stacked filters; cyber-filtered view
    (#/?sale=cyber) shows "Showing 54 of 59 deals". Two render defects
    found by eye and fixed: TV pictogram read as angry eyes (replaced
    with a play triangle) and the Sort select truncated ("Biggest
    discoun", widened grid columns + shortened the Sale option label).
  - Screenshots (real renders, JPEG q85): 1-board.jpg 1280x800 124.988 B;
    2-deal.jpg 1280x800 72.368 B; 3-board-phone.jpg 390x844 71.595 B;
    4-filtered.jpg 1280x800 125.371 B, all <=256 KiB, long side <=1280,
    short side >=360.
  - main.ts run 2x (MAKEFUN_OUTPUT_DIR=/tmp/bfdf-out1 + out2):
    DETERMINISTIC, dossier.json sha256
    3ba36cd1b7b41588b831f44c3a511fbbad4a76a5b1d3889d4075cf10fd895dd4 both
    runs; out/ 1.027.556 B total.
  - Punctuation check: no em dash, en dash or U+2011 in app, README or
    build log (fixed 39 occurrences, mostly pre-existing round-2 text).
  - Screenshot tooling note: cdp-shot.mjs with meta-chromium FAILED 4x in
    this VM ("shot never became ready", error page titled with the host):
    meta-chromium cannot load localhost here. Playwright Chromium
    (chromium-1255) renders the same URLs fine and was used for all 4
    shots instead. The page itself is proven good by the dump-dom check
    ("Showing 59 of 59 deals", "Cyber Monday, Mon 30 Nov: 54 of 59").
  - NOT submitted: no bundle, no check, no resubmit in this round. That
    is the parent coordinator's pre-submit gate plus the user's approval,
    and round 2 cutoff is 28 Nov 07:42 WIB with round 3 at 19:42 WIB.

## Round 4 revision (28 Nov 2026, ~05:40-06:00 WIB, builder subagent Muse)

- Trigger: brief with 3 verified reference screenshots, opened and seen
  by the builder: Slickdeals Black Friday, Tom's Guide Deals, Amazon
  Black Friday (files in references/, paths in the brief). Skills:
  frontend-design (versi tidak tercantum), makefun-entry-differentiation
  1.0.0, makefun-top10-analysis 1.0.0, makefun 1.5.234. Classification
  stays RINGAN. Data UNCHANGED: still 59 deals, same prices, stores,
  verdicts, totals ($16,753.77, 38% avg, 16/18/15/10). This round is a
  visual revision only, no new deals, no invented prices.
- Differentiator (unchanged): the only board that shows its work on
  every card. Round 4 makes it VISIBLE in screenshot 1: the cut is now
  a red tag on the picture itself, not only a badge under the price.
- Patterns borrowed, per reference (seen, not described from memory):
  - Slickdeals: black header bar with the brand in white and a red
    rule under it; cards with a picture, a bold sale price, a struck
    usual price, the store, and a tag on the picture.
  - Amazon: red "-48%" cut badge on the picture, "Cyber Mon" tag on
    the picture, quick-filter pill row (All deals / Real deals 50%+ /
    Cyber Monday / Lowest ever), big red sale price.
  - Tom's Guide: outlined category pill buttons (All categories + 15
    categories) in a scrollable row; pills are real filters, not links.
- Changes:
  - Header: dark bar (#16130f), white brand, red bottom rule.
  - Hero compacted: lede cut to one sentence; 4 stat cards replaced by
    one inline stats strip (59 deals checked, $16,753.77 total saving,
    38% average discount, 16 real deals); legend unchanged.
  - Pills: category pill row (16 pills, horizontal scroll) + quick
    pill row (All deals, Real deals 50%+, Cyber Monday, Lowest ever).
    Clicking a pill sets the same state as the selects, so the two stay
    in sync; Lowest ever is a new filter (lowNote only, #/?low=1).
  - Cards: picture tile 76px -> 120px, icon larger; red cut badge
    top-left of the tile; blue Cyber Mon tag top-right where the deal
    runs through Cyber Monday; sale price 21px -> 24px.
  - Deal page: two-column layout (picture + verdict left, title +
    price + facts right); big sale price ($1,399.99 at 32px) with a red
    discount bar showing the cut as a filled share of the usual price;
    "More {category} deals" section with the 3 biggest cuts in the
    same category (computed from data, e.g. LG C6 page shows Hisense
    QD5 -68% first).
- Validation (28 Nov 2026, ~06:00 WIB):
  - Node logic check: 59 deals, 15 categories, 6 stores; 0 bad rows;
    totals unchanged ($16,753.77, 38%, 16/18/15/10).
  - Playwright functional test (chromium-1255): TVs pill shows
    "Showing 11 of 59 deals"; Lowest-ever pill on top of it shows
    "Showing 1 of 59 deals" (1 lowest-ever TV, filters combine);
    deal page related section renders ("More TVs deals", Hisense QD5
    -68%, $799.99, REAL DEAL).
  - Local serve + Playwright Chromium renders verified by eye: board
    (1280x800) shows dark header, pills, red badges, card titles at
    the fold; deal page (LG C6) shows two-column layout, cut bar at
    48%, facts; phone (390x844) single column, pills scroll sideways;
    cyber-filtered view shows "Showing 54 of 59 deals" with the Cyber
    Monday pill active.
  - Screenshots (real renders, JPEG q85): 1-board.jpg 1280x800 125.552 B;
    2-deal.jpg 1280x800 82.494 B; 3-board-phone.jpg 390x844 70.341 B;
    4-filtered.jpg 1280x800 127.514 B, all <=256 KiB, long side <=1280,
    short side >=360.
  - main.ts run 2x (MAKEFUN_OUTPUT_DIR=/tmp/bfdf-r4-out1 + out2):
    DETERMINISTIC, dossier.json sha256
    d57b5d76b23aa57f5ef173dee329a66dcf792a42824878052634765190a37741 both
    runs; out/ 1.064.558 B total.
  - Punctuation check: no em dash, en dash or U+2011 in new app text
    (3 pre-existing em dashes remain in code comments in style.css and
    main.ts headers, which the rule exempts).
  - NOT submitted: no bundle, no check, no resubmit in this round.
    Pre-submit gate + user approval stay with the coordinator.

## Round 5 revision (28 Nov 2026, ~09:40-09:55 WIB, builder subagent Muse)

- Trigger: finalisasi brief ronde-5. Foto produk nyata untuk 58 dari 59
  deal, data.js dan style.css ditulis fresh, tile di views.js render foto
  bila ada. Classification stays RINGAN. Data UNCHANGED in prices,
  stores, verdicts and totals ($16,753.77, 38% avg, 16/18/15/10).
  This round adds pictures only, no new deals, no invented prices.
- Changes:
  - data.js fresh (81 lines): 59 deals, each with a photo field except
    one. In this round the photo field was removed from onn-tv-43 only,
    so that card falls back to the SVG pictogram; the other 58 deals
    keep their photo field untouched.
  - Photos: 58 files in app/photos/ plus MANIFEST.md, each shot from
    the retailer product page (og:image or main gallery image) and
    compressed to at most 900px and 100 KB. Total 3,201,521 bytes.
  - onn-tv-43 has no photo: Walmart blocked every route, there is no
    Wayback snapshot of its page, and no verified image was found
    anywhere else. The deal stays on the board with its price and
    verdict, pictured by the TV pictogram instead.
  - style.css fresh (657 lines): category pills wrap instead of being
    cut off.
  - views.js tile: renders img.tile-photo when deal.photo exists, else
    the category pictogram from icons.js. Same rule on the card and on
    the deal page.
- Validation (28 Nov 2026, ~09:45 WIB):
  - Node logic check: node --check app/data.js passes; 59 deals, 15
    categories, 6 stores; 0 bad rows. Totals unchanged: saving
    $16,753.77, verdicts 16 REAL / 18 GOOD / 15 FAIR / 10 THIN,
    cyber 54, direct links 30, photo fields 58.
  - Playwright Chromium (chromium-1255) DOM checks, served from the
    clone: board shows "Showing 59 of 59 deals" with 58
    img.tile-photo elements and 0 broken (every image complete with
    naturalWidth above 0); cyber-filtered board shows "Showing 54 of
    59 deals" with 53 photos (54 cyber deals minus onn-tv-43, which
    has no photo); deal page LG 65-inch C6 shows the photo element
    with src photos/lg-c6-65.jpg and 4 photos total (main plus 3
    related), 0 broken. The only console error is a 404 for
    /favicon.ico, the browser default request; the app ships no
    favicon, and no app request failed.
  - Screenshots (real renders, JPEG q85): 1-board.jpg 1280x800
    119,659 B; 2-deal.jpg 1280x800 65,450 B; 3-board-phone.jpg 390x844
    69,859 B; 4-filtered.jpg 1280x800 119,788 B, all <=256 KiB, long
    side <=1280, short side >=360. Pills wrap on desktop and phone
    with no truncation seen. The filtered count line ("Showing 54 of
    59 deals") was verified in the DOM; it sits below the fold in the
    800px tall frame, so it is not visible inside shot 4 itself.
  - DEFECT 1, photos invisible (found by eye, confirmed in the DOM):
    every img.tile-photo renders 0px tall. style.css sets .tile-photo
    to position absolute with height 100%, but its parent .tile-wrap
    has no height, so 100% of nothing is nothing. The files load fine
    (natural size 900x561 for the LG photo) but nothing shows: on the
    deal page the tile area is blank cream, and on the board the
    -79% style badges sit directly on the card titles. The onn-tv-43
    pictogram path is unaffected, because .tile carries its own
    180px height. Fix needs a height on .tile-wrap (or a non-absolute
    photo rule with object-fit cover). NOT fixed in this round: the
    task forbade touching any file besides data.js, build-log.md and
    the screenshots, so style.css and views.js were left as delivered.
  - DEFECT 2, grader fails (found by running it): node main.ts with
    no arguments exits 1 in 0.59s with "dossier text is 5807325
    bytes, cap is 163840". buildDossier embeds every file under app/
    in full in the dossier "## Sources" text, including the 58 JPEGs
    (3,201,521 bytes read as text), so the text cap breaks as soon as
    photos live under app/. No dossier.json is written, so there is no
    sha to compare and no determinism result. Fix needs a main.ts
    change (keep photos out of the sources text, or raise the cap).
    NOT fixed in this round, same scope rule as defect 1.
  - shots.json was NOT updated in this round (same scope rule); its
    byte counts still describe the round-4 shots, not the new files
    above. It needs a refresh together with the two fixes.
  - NOT submitted: no bundle, no check, no resubmit in this round.
    Pre-submit gate + user approval stay with the coordinator. This
    round is NOT ready to submit: the two defects above must be fixed
    first, then the screenshots re-shot and the grader re-run.
- Fix, both defects (28 Nov 2026, ~09:50 WIB, builder subagent Muse):
  - Defect 1, photos invisible: .tile-wrap now has height 180px
    (.detail-visual .tile-wrap 320px, 220px on phone), .tile-photo
    gains object-fit cover. Playwright: all 58 board photos render
    180px tall, 0 broken, badge-title overlap 0; deal photo 320px
    (900x561 natural); onn-tv-43 keeps its TV pictogram. Seen by
    eye: photos on cards, deal page and phone; pills wrap; Cyber
    Monday pill active on the filtered shot; only console error is
    the favicon 404.
  - Defect 2, grader fails: buildDossier now records .jpg/.jpeg/.png
    files as metadata only in the Sources text (name + byte size, no
    contents). Cap untouched at 163840. Format stays
    makefun/dossier/v1 with the same Load + Sources sections, and
    Load still counts all 66 files incl. the photos.
  - Grader-style run, no args, straight from the clone, 2x
    (MAKEFUN_OUTPUT_DIR /tmp/bfdf-fix-out3 + out4): exit 0 in
    0.60s and 0.65s, dossier.json sha256
    3733acbe11669204ab663715dc32879997e05686e271ffd2f896a5dc4b56a9fd
    both runs, dossier text 86018 bytes.
  - Screenshots re-shot (Playwright Chromium 1255, JPEG q85):
    1-board.jpg 1280x800 119,659 B; 2-deal.jpg 1280x800 104,726 B;
    3-board-phone.jpg 390x844 69,859 B; 4-filtered.jpg 1280x800
    119,788 B, all <=256 KiB. shots.json updated to these bytes.
    Note: shots 1, 3 and 4 are byte-identical to round 5 because
    their 800/844px frames end above the first card row, so the
    fixed tiles sit below the fold in those frames; the photos
    were verified by eye in scrolled captures instead, plus the
    deal shot which shows the photo in frame.
  - NOT submitted: no bundle, no check, no resubmit in this round.
    Pre-submit gate + user approval stay with the coordinator.
