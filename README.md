# Friday 4 December 2026 — The World, One Day

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/airdropjepe45-svg/news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/airdropjepe45-svg/news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A single 1024×1024 newspaper front page summing up the world news of
**Friday 4 December 2026**: 24 sourced stories across all six continents.

The page leads with three illustrated front-page stories (Kyiv's day of
mourning, the Papua unrest toll, Kim Jong Un's return home), a "day in
numbers" strip, a UTC timeline of the day, ten illustrated news cards,
a world map with numbered pins matching the story numbers, eleven
one-line briefs, and a date-check box listing notable events from other
dates that were deliberately excluded. Every story carries a source
line and a badge: CONFIRMED (2+ outlets), OFFICIAL (authority),
REPORTED (1 outlet), CLAIM (unverified), or TODAY (scheduled later
that day, not yet happened at publication time).

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `entry.png` (the rendered front page) into `out/entry.png`.
The image is deterministic: running `main.ts` twice produces
byte-identical output. All times on the page are UTC, and market
figures are closing numbers, not intraday snapshots.

## Stories on the page

1. Kyiv mourns 13 killed in strikes (OFFICIAL)
2. Papua unrest toll reaches 62 dead (OFFICIAL)
3. Kim Jong Un returns home by train (OFFICIAL)
4. India raises rates to 6.00% (OFFICIAL)
5. KOSPI plunges 5.01% (CONFIRMED)
6. Iran: 3 tankers hit mines (CLAIM)
7. Italy in 24-hour general strike (CONFIRMED)
8. Sydney bakes at 41.1°C (CONFIRMED)
9. Woolworths tickets misled (CONFIRMED)
10. Gambia votes tomorrow (CONFIRMED)
11. US jobs report due 13:30 GMT (TODAY)
12. Bolton sentencing (TODAY)
13. Sara Duterte takes the stand (CONFIRMED)
14–24. One-line briefs: chess Game 9, two Falcon 9 launches, Bitcoin,
Paris shadow-fleet talks, Mercosur summit, India Navy Day, Hanukkah,
Brazil Dosimetry trial, F1 Abu Dhabi FP1, Asian tech slide.
