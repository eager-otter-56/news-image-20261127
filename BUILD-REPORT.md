# Build Report — news-image-20261127, v4 "Illustrated Colour Broadsheet"

## Deliverable

- `entry.png`: **1024×1024** PNG, **342,791 bytes** (limit 1 MiB = 1,048,576).
- SHA-256: `084ae62e2050a2b0b1176903b74501e2ef0c6dbcdaac448c7acb0c606469d318`

## Content

- **45 stories**, numbered 1–45, all dated Friday 27 November 2026:
  3 hero stories + 12 illustrated brief cards + 30 "Also on Friday" list items.
- **10 regions**: Ukraine & Russia 6, Europe 6, Middle East 3, Africa 5,
  South Asia 6, East Asia 6, South-East Asia 2, Oceania 3, North America 6,
  World 2 (counts also shown in the coloured region strip on the poster).
- **Illustrations: 15** (3 large hero scenes + 12 card pictograms), plus a
  hand-drawn world map with 21 numbered pins matching the story numbers.
- Hero 2's scene draws the full 130-seat chart with exactly 65 seats filled.
- Also on the page: six-figure numbers row, UTC timeline (01:56–15:22),
  Date Check box (other days' stories deliberately excluded), sources and
  certainty footer. Claims are stamped CONFIRMED / DENIED / CLAIMED.

## Verification

- Rendered from `poster.html` with headless Chromium at exactly 1024×1024.
- `main.ts` run twice from a neutral cwd (`/tmp`) into two different output
  directories: both outputs are **byte-identical** to the bundled
  `entry.png` (same SHA-256, `cmp` clean).
- 300×300 downscale inspected: navy masthead, the date headline, red numbers
  row, region strip, all three hero scenes and hero headlines read instantly;
  card grid and pin map remain legible as pictures.
- Three render iterations were needed to fit the full page (heroes, cards,
  map, 30-item list, Date Check, footer) inside the square with nothing
  clipped; the final render shows every section complete.
- No external images or fonts anywhere; system serif fonts only.

## Dropped

- Nothing from the assigned story set was dropped: all 3 heroes, all 12
  chosen illustrated cards and all 30 list stories are on the page.
  Four card candidates (Duterte ICC, Nigeria crash-family compensation,
  Tokyo inflation, China stocks) were placed in the numbered text list as
  stories 42, 43, 44 and 45 instead of as illustrated cards, to keep the
  page balanced.

## Revision — coloured list numbers (user feedback, 2026-11-28)

- In the "ALSO ON FRIDAY — 30 MORE STORIES" list (stories 16–45), each
  story's number and region label now render bold in that story's region
  colour, reusing the exact palette of the coloured region strip
  (Ukraine & Russia #44586e, Europe #177e70, Middle East #b3231a,
  Africa #3e7d3a, South Asia #d2691e, East Asia #b85c14, S-E Asia #e08a3c,
  Oceania #6a4a9e, North America #c8912a, World #555555). Nothing else
  changed — same stories, words and layout.
- Re-rendered `entry.png`: **1024×1024**, **347,503 bytes** (≤ 1 MiB).
- New SHA-256: `a492476faa9eeba0828d0c17f3e8438dc86c6008db704c82f28710b62ef98237`
- `main.ts` double-run from `/tmp` re-verified byte-identical; 300×300
  downscale inspected — the list now reads as coloured numbers/labels and
  masthead, heroes, map and Date Check are all still inside the frame.
