[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![reward](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World in One Page — 27 November 2026

A high-contrast broadsheet front page that sums up one day — **Friday 27
November 2026** — in a single 1024×1024 image.

**38 stories across 10 regions**: Ukraine & Russia, Europe, Middle East,
South Asia, Africa, South-East Asia, East Asia, North America, Oceania, and
World (science & sport). Three picture-first heroes lead the page:

1. **China tests a floating bridge to Taiwan** — civilian vessels linked into
   an ~800 m makeshift bridge in Dacheng Bay, Fujian (Reuters, CONFIRMED).
2. **New Zealand coalition falls one seat short** — 65 of 130 seats in the
   final count; Luxon needs the Opportunity Party's 7 (AP, CONFIRMED).
3. **Gulf escalation: Iran denies, US strikes** — Tehran denies the Kuwait
   drone attack; the US says it disabled the tanker M/V Pacific Archer
   (strike Thu 26 Nov, announced Fri — labelled as such).

Every brief carries a headline, a line or two of body text, and a date/UTC
tag. Claims are labelled (CONFIRMED / CLAIMED / DENIED). A black numbers
band, a UTC timeline strip, a world map with pins, and a DATE-CHECK box
(which lists the big stories deliberately left out because they belong to
another day) complete the page. The design is stark black on white —
reversed black masthead, black region bars, black numbers strip — so the
page still hits the eye at thumbnail size.

## How it was built

- `poster.html` is a hand-authored front page: system serif fonts only, no
  external images or fonts, all illustrations hand-drawn inline SVG
  (the linked-hull bridge, the 65-of-130 seat chart, the Gulf tanker, the
  world map).
- `poster.html` was rendered once with headless Chromium at exactly
  1024×1024 to produce the bundled `entry.png`.
- `main.ts` (Node, standard library only) copies the bundled `entry.png`
  to `join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png')`,
  byte for byte, so repeated runs are byte-identical.

## Files

- `entry.png` — the entry image (1024×1024, 336,964 bytes)
- `poster.html` — the authored front page the image was rendered from
- `main.ts` — the entrypoint that emits `entry.png`
- `LICENSE` — MIT
- `.makefun/owner.json` — entrant wallet
- `BUILD-REPORT.md` — build and verification notes
