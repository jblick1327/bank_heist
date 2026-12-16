# Bank Heist — native web port

Based on `from_zip` at `ff597c32c56991bfa744c6d6a16b94cb7754bcd4`. Original game by Darryn, James and Robert (Moonbeam Games).

## Play

Download `index.html` and open it in a modern browser. It is a standalone offline file: Canvas, CSS, plain JavaScript, Web Audio, and all 45 used original PNGs are embedded. No Playdate SDK, framework, build, or server is necessary. Original Lua source and artwork remain intact.

- Mouse or touch: press the crank and drag around its center. It supports repeated full turns and both directions.
- Q / E: crank counterclockwise / clockwise (keyboard alternative).
- Arrow keys or WASD: D-pad.
- Z, Space or Enter: A. X: B.
- On-screen D-pad and A/B buttons also work with touch.
- Sound starts after a user gesture. Browser storage remembers the best score when available.

## What's included

Original 400 × 240 presentation, credits, animated title, five level-select cards (only level 1 was implemented in the original), story and instruction cards, all five cutscenes, both platforming sections, and all five minigames. Original note-event tables are converted into browser-synthesized music. Playdate-specific synths, filters, typeface and effects are approximated using browser equivalents; this is not a pixel/audio-identical emulator.

## Fixes

- Consistent one-time score accumulation for all minigames, including a new timed rappel score.
- Results stay visible before advancing; best score updates before the final screen.
- Correct success/failure paths, safe timeout handling and direction enforcement.
- Bounded rappel height and a finite countdown, matching the other minigames.
- Stable fixed-step gameplay, pointer capture, signed crank wraparound and focus-loss cleanup.
- Working escape traffic and source-derived collision bounds.
- Music stops on terminal states and restarts on scene changes; procedural sound replaces the missing shatter file.
- Persistent best score with a graceful fallback if browser storage is unavailable.

Browser port balancing changes: the rappel now has a 35-second limit and a score of 5 plus remaining seconds; failed games retain any points they earned before failure. The roof jump was slightly strengthened to make the original roof geometry reliably traversable.

## Test

```sh
node web/test.cjs
```

The tests check deterministic game logic, not a real-browser rendering or audio session.
