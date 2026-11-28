[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard)
[![reward](https://make.fun/badge/news-image-20261127/eager-otter-56/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World in One Page — 27 November 2026

One image that sums up **Friday 27 November 2026**: an illustrated colour
broadsheet covering **45 stories across 10 regions** — Ukraine & Russia,
Europe, Middle East, Africa, South Asia, East Asia, South-East Asia, Oceania,
North America and the World.

Every story is numbered (1–45) and the dark-navy world map carries red pins
with the same numbers, so each item can be found on the map. The three big
front-page stories are full drawn scenes:

1. **China tests a floating bridge to Taiwan** — civilian vessels linked into
   an ~800 m bridge in Dacheng Bay, Fujian (Reuters, CONFIRMED).
2. **New Zealand coalition falls one seat short** — 65 of 130 seats in the
   final count; the scene even draws all 130 seats, 65 filled (AP, CONFIRMED).
3. **Iran denies, US strikes: the Gulf heats up** — Tehran's denial of the
   Kuwait drone attack, the US disabling of the tanker *M/V Pacific Archer*
   (announced Friday; the strike itself was Thu 26 Nov, and the poster says
   so), labelled DENIED / CLAIMED.

Below the heroes sit 12 illustrated brief cards, a six-figure numbers row, a
UTC timeline of the day, and an "Also on Friday" list with 30 more stories.
A red-bordered **Date Check** box lists the big stories deliberately left
out because they belong to other days (Shenzhou-24, the Cairo tanker fire,
the Macy's postponement, and more).

## How it was built

- `poster.html` is the whole newspaper: hand-written HTML/CSS with
  hand-drawn inline SVG illustrations (hero scenes, card pictograms, world
  map). No external images, no webfonts — system serif fonts only.
- It was rendered once to `entry.png` (1024×1024) with headless Chromium.
- `main.ts` (Node, standard library only) copies the bundled `entry.png` to
  `join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png')`, so the
  submitted program reproduces the exact same bytes on every run.

## Files

- `entry.png` — the entry image, 1024×1024.
- `poster.html` — the poster source (all artwork and text).
- `main.ts` — entry point; copies `entry.png` to the output directory.
- `BUILD-REPORT.md` — sizes, hashes and verification results.
- `LICENSE` — MIT.
- `.makefun/owner.json` — entrant wallet pointer.
