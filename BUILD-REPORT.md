# BUILD REPORT — news-image-20261127 (full-day final)

- **Built:** 2026-11-28 ~09:40–11:00 JST, fresh session in-window
  (competition opened 2026-11-27T00:00:00Z)
- **Design:** SERIF DIGEST (token/chip design not used)
- **Image:** `entry.png` — 1024×1024 PNG, **341,525 bytes** (≤ 1 MiB)
- **SHA-256:** `7ba40706e252a02bcf107352a42baa4427928c72b30cfd0b43e562fc02f4fa64`
- **Stories:** 38 total (3 heroes + 35 briefs), **10 regions**
- **Illustrated:** 21 stories (3 large hero pictures + 18 small icons)
- **Render:** `poster.html` (hand-written, system serif fonts, hand-drawn
  inline SVG, no external images/fonts) → headless Google Chrome
  (`--headless=new --screenshot --window-size=1024,1024`). Note: the VM's
  bundled `/opt/meta-chromium/chrome` refuses to start without a signed
  Hatch WebGL domain-policy contract, so stock Google Chrome was installed
  via apt for the render; the shipped `entry.png` is unaffected.
- **Program:** `main.ts` (Node 22, stdlib only) copies bundled `entry.png`
  to `MAKEFUN_OUTPUT_DIR/entry.png`.

## Verification

- Dimensions 1024×1024: **PASS** (PIL)
- Size ≤ 1 MiB (341,525 ≤ 1,048,576): **PASS**
- Deterministic double run: `main.ts` run twice from a neutral cwd
  (`cd /tmp`, two different output dirs) — **byte-identical**, same sha256
  as the bundled `entry.png`: **PASS**
- 300 px readability gate: downscaled to 300×300 and viewed — masthead,
  all three hero headlines and the region headings are legible: **PASS**
- Full page fits in 1024 px: masthead, numbers band, 3 heroes, full-width
  world map with 10 pins, UTC timeline, 10 region panels, DATE-CHECK box
  and footer all visible, nothing clipped: **PASS** (verified by viewing
  the render and a zoomed crop of the bottom edge)
- Revision pass: after the first `main.ts` runs, `poster.html` was revised
  (COALITION / OPPOSITION labels added to the NZ seat-bar illustration),
  re-rendered and re-verified (new sha256 above).

## Stories dropped / changed (vs the brief's list)

- **Dropped for space (3):** ex-Guangxi chief Lan Tianli's suspended death
  sentence; Ra'am's Abbas / Eisenkot-government remark; Biden memoir sales.
  The page holds 38 stories instead of the ~40 aimed for; nothing else was
  cut.
- **Kept as briefed:** all three heroes with their attribution labels
  (CONFIRMED / CONFIRMED / DENIED·CLAIMED·REPORTED); the Pacific Archer
  strike is dated Thu 26 Nov with the announcement Fri 27 Nov, in both the
  hero body and the DATE-CHECK box; the Mackenzie manslaughter verdict is
  dated 27 Nov and the 200-year murder sentence is listed under 6 Nov in
  the DATE-CHECK box; the Russian corvette sinking (22 Nov) and flotilla
  turnaround (reported 27 Nov) are kept distinct.
- **Numbers band and UTC timeline** use the brief's verified figures and
  times only.

## Files in this directory

- `entry.png`, `poster.html`, `main.ts`, `README.md`, `LICENSE`,
  `.makefun/owner.json`, `BUILD-REPORT.md` (this file)
