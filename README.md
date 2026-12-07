# Marrowlight Harbor — The Clock That Ate the Dawn

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/geeldorus/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/geeldorus/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the make.fun bounty
[best point-and-click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
New to make.fun? Join with this referral: https://make.fun/r/wrkfr1gn

At 4:44 this morning the Dawn Clock stopped, the tide froze mid-sigh, and
every harbor lantern went out. You are **Wren Hallow**, the lantern keeper's
apprentice. Relight the three harbor lanterns, wind the clock, and decide
what the dawn is worth.

## What's inside

- **9 named rooms** — Lantern Pier, Keeper's Cottage, Fishmarket Arcade,
  Gull Roost Rooftops, Tidepool Observatory, Salt Chapel, Smuggler's
  Boathouse, Clocktower Gear Hall, Dawn Belfry — each painted in code on
  canvas, with a clear focal point and details that answer the story
  (lanterns glow once lit, the clock turns once wound, dawn breaks on cue).
- **6 named souls** (one is a gull, one is a cat): Old Tammas Rook, Madame
  Odile Fenn, Biscuit the Gull, Brother Anselm, Captain Sella Brine and
  Mira Venn — each with a readable mood, dialogue choices, and a memory of
  what you did for them.
- **15+ inventory objects** with interlocking puzzles: an item from one room
  unlocks progress in another, and objects combine in the satchel
  (rope + sailcloth, lens + tide chart, candle + matches).
- **Journal & quest log**, field notes, a contextual **hint system**,
  **12 achievements**, a **harbor map**, **chapter select** replay, saved
  progress in the browser, and **3 endings**.
- Every hotspot answers Look / Talk / Take / Use with authored text.
  All art is code-drawn; all sound is WebAudio-synthesized. No network,
  no libraries, no build step.

## Controls

- **Click** a glowing hotspot to walk to it and use it; pick a verb
  (Look / Talk / Take / Use) or just click.
- **Inventory:** click an object to select it, then click a hotspot to use
  it there, or click a second object to combine. Right-click to examine.
- **Keys:** J journal · H hint · M map · 1–4 verbs · Esc close panels.

## Run it

Serve `game/` with any static HTTP server and open `game/index.html` in a
desktop browser. It plays fully offline.

Hand in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which
copies `game/` and `screenshots/` to the output directory and writes
`dossier.json` via the vendored make.fun library.

## License

MIT — see `LICENSE`.
