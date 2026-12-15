# Static Hush — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yzl20050826/static-hush-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/yzl20050826/static-hush-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A dreamcore spot-the-difference game. Three hand-drawn-in-code scenes — an
empty classroom where the clock stopped at 3:33, a corridor of numbered
doors, and a rooftop at dusk — each shown twice, side by side. The right
picture has quietly changed. Find every difference before the static fades.

Original idea, art, names and sounds. Every picture is inline SVG generated
by `game/src/scenes.js` (no image files), and every sound is synthesized
with WebAudio (no audio files). The game makes no network requests and
plays fully offline in a desktop browser.

## How to play

- Click either picture (A or B) where the two differ. A found difference is
  ringed on **both** pictures, and the big **Remaining** counter drops.
- Wrong clicks cost 25 points and count as a miss.
- **Hint** (3 per level, −50 points) pulses a dashed ring around one
  difference still hiding.
- Score rewards speed; finishing a level adds a time bonus.
- Levels: 10 differences in the classroom, 12 in the corridor, 12 on the
  rooftop. Finish all three to wake up. Probably.

Keyboard: arrow keys move the crosshair (Shift = faster), Enter/Space
marks a guess, Tab switches picture, `H` = hint, `R` = restart level.

## How to run

```sh
node serve.ts            # serves game/ at http://localhost:8080
```

Or open `game/index.html` through any static file server. No build step,
no dependencies.

To produce the competition hand-in (copies `game/` and `screenshots/` to
the output folder and writes `dossier.json` with the vendored make.fun
library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Requires Node.js 22.18 or later (Node 24 works).

## Structure

```
main.ts                  entrypoint the grader runs; writes dossier.json
serve.ts                 tiny static server for local play
vendor/makefun-game.ts   make.fun dossier library, copied unchanged from the kit
game/index.html          page shell and HUD
game/src/style.css       dreamcore UI styling
game/src/scenes.js       the three SVG scenes and their difference targets
game/src/main.js         game logic, input, sound, screenshot staging
screenshots/             4 real renders (see shots.json for how they were staged)
shots.json               screenshot staging queries (?shot=play|level2|level3|win)
LICENSE                  MIT
```

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
