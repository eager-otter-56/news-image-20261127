# Build Report — news-image-20261127, v3 "High-Contrast Broadsheet"

## Deliverable

- `entry.png`: **336,964 bytes** (limit 1 MiB = 1,048,576), **1024×1024**
- sha256: `9b442a0a626c483ec78036a193f5bda70e88e11d52b8c0498510729e6bbb9695`

## Content

- **38 stories** (3 heroes + 35 briefs) across **10 regions**: Ukraine &
  Russia (6), Europe (5), Middle East (1 + Hero 3), South Asia (6),
  Africa (4), South-East Asia (2), East Asia (5 + Hero 1), North America (3),
  Oceania (1 + Hero 2), World — science & sport (2).
- Every story happened or was first reported on Friday 27 November 2026.
  The DATE-CHECK box lists six big stories excluded as other days' news
  (Shenzhou-24, Cairo tanker fire, Macy's postponement, Guinea-Bissau delay,
  ECB/De Cos) plus the Pacific Archer strike (Thu 26 Nov), which appears in
  Hero 3 explicitly labelled, since the US announcement came on Friday.
- UTC timeline uses only verified wire times: 01:56, 02:14, 04:05, 04:44,
  05:12, 15:22 UTC.

## Verification

- Dimensions checked with PIL: (1024, 1024). Size 336,964 bytes ≤ 1 MiB. ✓
- Determinism: `main.ts` run twice from a neutral cwd (`/tmp`) with
  different `MAKEFUN_OUTPUT_DIR`s; both outputs sha256-identical to the
  bundled `entry.png` (`9b442a0a…`). Byte-identical. ✓
- 300×300 downscale viewed: the reversed black masthead ("THE WORLD IN ONE
  PAGE"), the "FRIDAY 27 NOVEMBER 2026" date line, all three hero headlines,
  the black numbers band and every black region bar are immediately legible;
  the page reads as a bold black-and-white broadsheet, not a pale digest. ✓
- Layout iterated over four renders: early renders overflowed the 1024px
  frame (bottom sections clipped); type, illustration heights and spacing
  were tightened until the full page — heroes, 35 briefs, map, timeline,
  DATE-CHECK box and footer — fit inside the frame with nothing cut off. ✓

## Contrast design note

This edition is a deliberate step-change in cover strength. Where a serif
digest leans on pale tints and hairline rules, this page is stark black on
white: a heavy reversed masthead band, the date in extra-bold black under a
5px rule, region headings as reversed black bars, a black numbers strip with
huge white numerals, a black UTC timeline strip, and hero art drawn as thick
black silhouettes with a single red accent (bridge deck, DENIED stamp, map
pins). No grey body text anywhere (darkest copy is #000–#161616). The goal:
at 300px the page's skeleton — masthead, date, heroes, bars, numbers — hits
the eye before a single word of body text is read.

## Dropped for space

From the verified candidate list, eight briefs were dropped to keep the
page clean at this density: Zaporizhzhia factory fire, Serbia presidency
proposal, Kurds protest in Baghdad, Mashaba mayoral run, Nepal M5.4 quake,
Mexico cartel hotline, LA schools AI block, Quebec symbols ban. The count
above reflects what is actually on the page.
