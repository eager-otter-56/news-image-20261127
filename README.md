[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/c/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/rank.svg)](https://make.fun/c/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/reward.svg)](https://make.fun/c/news-image-20261127)

# The World in One Page — 27 November 2026

A serif newspaper front page summing up the complete UTC day of Friday
27 November 2026 — 38 stories across 10 regions, all times UTC.

## What's on the page

- **Three picture-first heroes:** China's ~800 m floating bridge of civilian
  vessels off Taiwan (CONFIRMED by satellite imagery); New Zealand's final
  election count leaving the ruling coalition one seat short at 65 of 130
  (CONFIRMED); and the Gulf on edge — Tehran denies any role in the Kuwait
  drone attack, the US says it disabled the blockade-runner M/V Pacific
  Archer (struck Thu 26 Nov, announced Fri), and Pakistan and Turkey pledge
  support to Saudi Arabia (DENIED / CLAIMED / REPORTED).
- **A numbers band** (800 m · 65 of 130 · 2,262 · $97.30 · ¥56.3 trillion ·
  AQI 500+ · 123 · 15th ship disabled · €45bn), a full-width world map with
  pins keyed to the ten regions, and a UTC timeline of the day's verified
  wire times.
- **35 briefs in 10 regions** — East Asia, South Asia, Southeast Asia,
  Oceania, Middle East, Europe, Africa, North America, Latin America, and
  Global & Science — each a headline with one or two lines of body text and
  a UTC time or source tag. Twenty-one stories carry an illustration —
  three large hero pictures and eighteen small ones.
- **A DATE-CHECK box** listing big news from other days deliberately left
  out (Shenzhou-24 on 25 Nov, the Kuwait drone attack on 26 Nov, the
  Pacific Archer strike on 26 Nov, and more), so nothing in the image is
  dated to the wrong day.

## How it was built

`poster.html` is a single hand-written page: system serif fonts only,
hand-drawn inline SVG illustrations, no external images or fonts. It was
rendered to `entry.png` (1024×1024) with headless Google Chrome and checked
for legibility at 300 px. `main.ts` (Node 22, standard library only) copies
the bundled `entry.png` to `MAKEFUN_OUTPUT_DIR/entry.png`; both runs write
identical bytes.

## Files

- `entry.png` — the entry image, 1024×1024 PNG
- `poster.html` — the hand-written page the image was rendered from
- `main.ts` — the entry program (copies `entry.png` to the output directory)
- `README.md` — this file
- `LICENSE` — MIT
- `.makefun/owner.json` — claim file naming the payout wallet
- `BUILD-REPORT.md` — build and verification record
