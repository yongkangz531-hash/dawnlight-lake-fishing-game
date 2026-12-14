# Dawnlight Lake — dossier

**One line:** a complete, original, offline fishing game in a single HTML
file — cast, bite, hook, reel against surges, get paid, upgrade, and watch
the day turn from dawn to dusk.

## What the screenshots show

1. **01-cast-at-dawn.png** — charging a cast at dawn: power meter with a
   landing marker on the water, rod bent back, bobber dangling from the line,
   fish visible underwater, HUD with coins and the day's catch counter.
2. **02-reeling-sunset-koi.png** — a Sunset Koi on the end of the line,
   splashing at the surface while surging; reel-progress and line-tension
   meters below.
3. **03-catch-counted.png** — "CATCH #7 COUNTED!" reveal card: Golden Carp,
   5 rarity stars, 3.47 kg, +412 coins, running total for the day.
4. **04-shop-and-catch-log.png** — dock shop (Rod/Bait/Line upgrades) beside
   the catch log: "WHAT TODAY WAS WORTH — 438 coins", recent catches with
   weights/values, and the 8-species collection strip.

Together they cover the brief: water, a fishing line, a fish on the end of
it, a catch that is counted, and a log/shop showing what the day was worth.

## Game design

- **Full loop, no dead ends:** power-meter cast → bobber wait with a circling
  fish → timed bite reaction → tension-based reeling mini-game with fish
  surges → catch reveal → coins → upgrades → next cast. A 4-minute day timer
  with a dawn-to-dusk sky ends in a "what the day was worth" summary and a
  next-day restart that keeps coins and upgrades.
- **Risk/reward:** cast distance, bait, and rod level shift species odds;
  rarer/heavier fish fight harder (higher surge tension), so the line upgrade
  matters exactly when the prize is biggest.
- **8 original species, 5 rarity tiers**, each procedurally drawn with its
  own pattern (stripes/spots/patches/bands/scales/plates/whiskers), weight
  range, and per-kg value; collection log tracks counts and best weights.
- **Readable HUD:** coins, catches today, daylight remaining with phase
  label, contextual control hints, toast messages, power/tension meters.

## Art & sound (all generated in code)

- Layered canvas scene: gradient sky with dawn/dusk stars, sun with glow and
  a shimmering reflection path, drifting clouds, birds, snow-capped
  mountains, pine forest shoreline, cross-section lake with light rays,
  rocks, swaying plants, and ambient fish; wooden dock with bucket, tackle
  box, and lantern; an original fisher character whose rod bends with cast
  power and line tension.
- Particles and ripples for splashes, bites, surges, and catch sparkles;
  screen shake on a snapped line.
- WebAudio-generated sound effects (cast whoosh, splash, bite chime, reel
  clicks, catch jingle scaled by rarity, coin, purchase) with a mute toggle.
  No audio files.

## Technical notes

- Single self-contained `index.html` (~55 KB): no network, no CDN, no
  external fonts or assets; plays offline from `file://` in desktop Chrome.
- 1280×720 logical canvas, scales to window, devicePixelRatio-aware.
- Keyboard + mouse (hold/release) throughout; buttons are canvas-drawn with
  hit-testing, topmost-first.
- Deterministic demo states via `?demo=cast|bite|reel|catch|shop|dayend`
  (seeded RNG, held pose) so screenshots are reproducible; normal play is
  unaffected.
- Verified headlessly: JS syntax check, a simulated playthrough (cast → bite
  → hook → reel → catch → shop purchase → day rollover → reset), and
  draw-path execution in all 8 game modes, plus visual inspection of the
  four screenshots.
