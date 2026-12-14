# Dawnlight Lake — a tiny fishing game

A complete, original fishing game in a single self-contained HTML file.
No network requests, no external assets, fonts, or libraries: every pixel is
drawn on a `<canvas>` and every sound is generated with WebAudio.

## How to play

Open `index.html` in a desktop browser (double-click works — it plays
offline from `file://`). The game scales to fit the window at a 1280×720
logical resolution.

| Input | Action |
|---|---|
| Hold mouse / `SPACE` | Charge your cast (power meter + landing marker) |
| Release | Throw the bobber — farther casts find rarer fish |
| Click / `SPACE` on the bite (`!`) | Hook the fish before it slips away |
| Hold mouse / `SPACE` while reeling | Reel in — but watch the line-tension meter |
| Release during a surge | Ease off so the line doesn't snap |
| `S` / `L` or the Shop / Log buttons | Open the dock shop + catch log |
| `M` or the Sound button | Toggle sound |
| `ESC` | Close the shop/log |

## The loop

1. **Cast** with a timing-based power meter; a marker shows where the bobber
   will land.
2. **Wait** while a curious fish circles the bobber, then react to the bite
   indicator inside a short window.
3. **Reel** against a fish that periodically surges: holding gains line but
   builds tension, releasing bleeds tension but lets the fish pull away.
   Exceed the line's tension limit and it snaps.
4. **Catch counted**: a reveal card shows species, rarity stars, weight, and
   coin value; the HUD catch counter and coin total update immediately.
5. **Shop & log**: spend coins on Rod / Bait / Line upgrades (3 levels each),
   and check the catch log — what today was worth, recent catches with
   weights and values, best catch, and the 8-species collection.
6. **Day cycle**: each day lasts 4 minutes of daylight. The sky, sun, water,
   and reflections progress dawn → morning → afternoon → dusk, ending with a
   summary of what the day was worth. Upgrades and coins carry to the next day.

## Fish

Eight original species across five rarity tiers — Dawn Minnow, Speckled
Trout, River Bass, Whisker Catfish, Sunset Koi, Crystal Eel, Golden Carp,
and Elder Sturgeon — each with its own procedural art (stripes, spots,
patches, bands, scales, plates, whiskers), weight range, and coin value.
Cast distance, bait, and rod level shift the odds toward rarer fish.

## Screenshot / demo states

Deterministic scenes for screenshots (seeded, pose held):

- `index.html?demo=cast` — charging a cast at dawn
- `index.html?demo=bite` — the bite moment
- `index.html?demo=reel` — reeling a surging Sunset Koi, tension meter
- `index.html?demo=catch` — legendary catch card, catch counted
- `index.html?demo=shop` — dock shop + catch log with the day's worth
- `index.html?demo=dayend` — end-of-day summary

## Files

- `index.html` — the whole game (HTML/CSS/JS, ~55 KB)
- `01-cast-at-dawn.png` … `04-shop-and-catch-log.png` — 1280×720 captures of the demo states
- `DOSSIER.md` — design notes for judges
