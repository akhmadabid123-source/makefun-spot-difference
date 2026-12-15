# Pasar Malam Twins — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/akhmadabid123-source/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/akhmadabid123-source/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two twin night-market stalls under the lanterns — find every change before
the lanterns go out.

A complete spot-the-difference game: two near-identical procedural canvas
scenes side by side, gold rings on the differences you find, a big
FOUND/REMAIN counter, and a shrinking timer bar you can feel.

- **6 original scenes** — Night Market, Harbor Dawn, Senja Station,
  Greenhouse, Roti Senja Bakery, Observatory — each redrawn with named
  mutations, so the twins differ only where the hunt says they do.
- **12 campaign levels** (Normal 7 differences, Hard 10 smaller ones),
  level map with stars and locks, progress saved locally.
- **Blitz 60s** chain mode (+8s per find) and **Zen** no-timer mode.
- Fair-but-hidden difference taxonomy: colour swaps, vanished cats, price
  boards, clock hands, extra balloons, flipped flags, missing cherries…
- Quadrant hints that nudge instead of pinpointing, combo scoring,
  wrong-click time penalty, WebAudio synth chimes, pause/mute/restart.
- Mouse on either panel, plus a mirrored keyboard crosshair
  (arrows/WASD + Enter, H hint, P pause, M mute, R restart).

Open `game/index.html` in a desktop browser — no build step, no network.
`main.ts` (Node 22) copies `game/` + `screenshots/` to `/output` and writes
the make.fun dossier.
