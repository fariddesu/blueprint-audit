# BLUEPRINT AUDIT — Peel 3 Drafting Layers at +5s Cost (4 Buildings, 32 Revisions)

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fariddesu/blueprint-audit/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/fariddesu/blueprint-audit/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

An original offline HTML5 architectural spot-the-difference game built for the [make.fun $100 Spot the Difference Bounty](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

## Systemic Hook

Every architectural cutaway renders across **3 toggleable drafting layers** (`STRUCTURE`, `FIXTURES`, `DETAILS`). Peeling to a single layer turns the other two into translucent cyan blueprint wireframes so remaining revisions leap off the vellum—at a strict **+5s clock penalty per peel**. Live per-layer remaining badges (`STRUCT`, `FIXTURES`, `DETAILS`) let you decide when to rely on raw observation and when to pay the clock cost for surgical isolation.

## Shipped Scope (4 Buildings · 32 Revisions)

1. **Plate 1/4 — Civic Train Hall**: 6 revisions (`2 STR · 2 FIX · 2 DET`)
2. **Plate 2/4 — Courtyard Library**: 8 revisions (`2 STR · 3 FIX · 3 DET`)
3. **Plate 3/4 — Windmill Roastery**: 8 revisions (`3 STR · 2 FIX · 3 DET`)
4. **Plate 4/4 — Botanical Pavilion**: 10 revisions (`3 STR · 3 FIX · 4 DET`)

## Controls

- **Mouse**: Click a revision on either the left (`Master Plan`) or right (`As-Built Revision`) panel.
- **Keyboard**: `Arrow` / `WASD` moves the mirrored reticle (`Shift` for fine precision), `Enter` / `Space` rings a revision, `0` restores all layers, `1`/`2`/`3` peels Structure/Fixtures/Details (`+5s`), `H` triggers a quadrant hint (`+10s`), `R` resets the plate, `[` / `]` switches buildings, `M` toggles synthesized Web Audio SFX.

## Local Play & Dossier Build

```bash
node serve.ts
# Open http://localhost:8080 in Chrome

MAKEFUN_OUTPUT_DIR=out node main.ts
```
