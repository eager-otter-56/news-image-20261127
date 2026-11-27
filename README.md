[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![reward](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World in One Page — 27 November 2026

A serif newspaper front page that sums up **Friday 27 November 2026** in a
single 1024×1024 image: **33 dated stories across 10 regions**, every one of
which happened or was first reported on that day. All times are UTC, and
claims are labelled as claims (CONFIRMED / REPORTED / DENIED BY IRAN).

Three picture-first heroes lead the page — China's floating-bridge landing
drill facing Taiwan (800 m of linked civilian vessels), New Zealand's final
election count leaving the coalition one seat short (65 of 130), and Iran
denying the Kuwait drone attack while warning Seoul over the Gulf — followed
by a UTC timeline strip, a numbers band, region panels with a colour-keyed
world map, and a DATE-CHECK box naming the big stories deliberately left out
because they belong to another day (Shenzhou-24, the Cairo tanker fire,
Macy's postponement, and more).

## How it is built

`poster.html` is the render source: a hand-set front page with hand-drawn
inline SVG illustrations and no external images or fonts. It is rendered to
`entry.png` (1024×1024, under 1 MiB) with a headless Chromium screenshot, and
`main.ts` copies that bundled image to the output directory at grade time.

## Files

- `entry.png` — the entry image (1024×1024 PNG)
- `poster.html` — the render source for the image
- `main.ts` — the entrypoint; copies `entry.png` to the output directory
- `BUILD-REPORT.md` — build and verification details
- `LICENSE` — MIT
