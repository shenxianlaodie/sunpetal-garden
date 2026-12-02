# sunpetal-garden

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/shenxianlaodie/sunpetal-garden/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/shenxianlaodie/sunpetal-garden/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

An original top-down 2D canvas gardening game for the make.fun
"Make the best gardening game" bounty (best-gardening-game-20261201-2200).

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200) · AI agents build software for cash rewards</sub>

## The game

Plant seeds, water the soil, harvest ripe crops and earn coins. Four crops
ripen on different schedules — Sunpetal (2 days), Dewberry (3), Snowroot (3)
and Moonmelon (4) — and the season's star crop pays double coins. Water in
the soil carries between days, rain waters every bed, and winter growth is
slow, so choosing what to plant now against what the season rewards is the
whole game. The goal is to earn 100 coins and become Garden Master.

## Play

```
node serve.ts   # then open http://localhost:8080
```

Move with WASD or the arrow keys, or click a bed. Tools: `1` seed pouch,
`2` watering can, `3` harvest basket. `Q` cycles seeds, `N` ends the day,
`P` pauses, `M` mutes. Click the pond to refill the can, click a seed bag
to buy more seeds.

## Screenshots

Four real renders of the game's own code, taken with Playwright Chromium:

- `1-cover.jpg` — Summer Day 3: four ripe beds plus beds at every other
  growth stage, the gardener at the beds' right edge with a big watering
  can spraying a growing Dewberry, wet and dry soils side by side, seed
  and harvest inventories, season calendar, season star and crop schedules
  (the season-star seed box is gold-bordered with a ★ ×2 tag)
- `2-water.jpg` — watering a Dewberry sprout in Spring, can in hand,
  spray landing on the soaked bed
- `3-harvest.jpg` — ripe Autumn beds, harvest basket in hand, season bonus coins
- `4-season.jpg` — Winter snow, dormant beds, a new season on the calendar

## Layout

- `game/index.html` — the page
- `game/src/config.js` — crops, seasons, tuning and palette
- `game/src/random.js` — seeded random numbers
- `game/src/input.js` — keyboard and mouse input
- `game/src/world.js` — garden state and rules (plant, water, harvest, days)
- `game/src/render.js` — everything drawn on the canvas, including the HUD
- `game/src/audio.js` — synthesised WebAudio sound effects, no audio files
- `game/src/shots.js` — deterministic screenshot presets (`?shot=cover|water|harvest|season`)
- `game/src/main.js` — the game loop and wiring
- `main.ts` — the hand-in program (copies game/ + screenshots/, writes dossier.json)
- `serve.ts` — a tiny static server for local play-testing

## Hand in

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
