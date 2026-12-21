# Larkspur Junction: implementation plan

This plan turns the original assessment (`docs/ASSESSMENT-original.md`: 55/100, enjoyment 6/10, bugs B1–B8, recommendations R0–R20) into phased, tested work. It preserves the game's identity: a cozy, honest, offline merge game about bringing a railway town and its people back.

Results, test evidence and the final rescore are in `docs/RESULTS.md`.

## 1. Codebase inspection

| Item | Finding | Consequence for the plan |
|---|---|---|
| Structure | One self-contained file, `www/index.html` (~450 KB, about 3,700 lines of HTML, CSS and JS). There is no build step, module system or test suite. Capacitor wraps it, with `native-bridge.js` adding purchases, ads, iCloud and notifications. | Changes go in as small, reviewable patches with exact-match asserts (`tools/patches/*.py`). Every phase is verified in a real browser. |
| State | A single global `G`, saved as JSON to `localStorage['larkspur-save']`. `norm()` migrates old saves on load. | Every new field has a default in `norm()` or is read defensively, so saves from the shipped build load unchanged. QA loads real saves from the original build. |
| Core loop | `spawn` → `act` (merge) → `deliver` (build) / order cards → `addXP` → `showLevel`. | Pacing changes touch `bCost`, spruce prices, `ordCost` and the unlock tables. Nothing in the merge loop itself changes. |
| Unlocks | The `UNLOCK` table (one feature per level), `CTX` (features that open when first needed) and the `CARS` level gates. | Moving a level gate shifts the whole table, so the Express change (R10) unlocks the locomotive by state, not by level. |
| Overlays | `uiBusy()` lists every modal. Overlays are opened independently. | B3/B4 are fixed centrally in `showLevel`, `guideOnce` and `launchGift`, which all wait on `uiBusy()`. |
| Rendering | The town is one SVG per street, redrawn by `drawTown`. The yard is DOM cells. | New town visuals (open signs, civic projects, reveal) are SVG strings added to the existing draw, with no new render loop and no per-frame cost. |

### Dependencies and conflicts found

- **R5 economy vs. R9 depth vs. R10 Express timing.** All three move "when does the player run out of things to do". They were tuned together using the simulator, not one at a time.
- **R10 vs. the unlock table.** Starting the locomotive at town completion would leave the level-25 `xp0` card announcing a car that is already running. The card is therefore filtered once the Express is on.
- **R15 siding vs. the shed's capacity checks.** The siding is subtracted inside `shedUsed()`, the single capacity function, rather than adding a second store.
- **R4 deferred level-ups vs. scenes and the reveal.** A deferred card must never land on top of a scene or the reveal. It waits on `uiBusy()`, and `#reveal` was added to that list.
- **R17 settings vs. New Game.** Accessibility preferences persist across New Game.
- **Monetization.** No change touches purchases, ads or prices. Coin packs gain value only indirectly through R5.

## 2. Baseline

Built before any change (Phase 0, `tools/`):

- **`tools/play.js` + `tools/bot.js`: automated fresh-save player.** It runs in a real Chromium on a virtual clock with seeded randomness. It acts only through DOM pointer events and button taps, as a player would. Each action takes 1.2 s of game time; the player sleeps 23:00–07:00 and puts the phone down when out of energy (up to 3 h). It logs per-level stats, economy, saves and screenshots, and resumes from checkpoints.
- **`tools/qa.js`: regression suite.** It reproduces B1–B7 and checks save/reload. It also loads saves produced by the *original* build at levels 8 and 20 and plays them on the new build (migration).

Baseline on the original build: QA fails B7, B1, B2, B4 and B5, reproducing the assessment. B3 did not reproduce in the tested order. The bot restores all 40 buildings at **L20, day 3.25**, consistent with the assessment's L20/day 4. Coins at L20 are 5,069, inflating to 14k by L27.

## 3. Consolidation

Overlapping recommendations were merged:

| Merged item | Covers | Rationale |
|---|---|---|
| **Overlay discipline** | B3, B4, R4 | One rule: nothing modal opens during a tap streak or over another overlay. Minor levels use a banner. |
| **Tutorial ends on its goal** | B1, B7, R1, plus the 5-card guide | The guide becomes one-card contextual tips shown when the situation arises (yard full, out of energy), not a deck after the tutorial. |
| **Post-town content** | R9, R10, R14, R20 | One arc: restore (L1–20) → **open each business** (from L6, 40 written requests) → the Express from town completion → **civic projects** once the Express is done. Each layer is visible on the street. |
| **Coins that matter** | B8, R5, R19 | Street-scaled building costs, dearer upgrades and special orders priced by level. This is the precondition for R19, which is left for later. |
| **Events with upside** | R12 | Every hazard now has a positive outcome. |
| **Accessibility** | B5, R3, R17 | Hit areas plus text-size and colour-blind settings. |

## 4. Complexity to remove or avoid (identified)

- **The 5-card post-tutorial guide.** Replaced by single contextual cards; the full guide remains under "How to play".
- **Level-up modals for levels with nothing new.** Replaced by a non-blocking banner, which removes about 60% of level-up interruptions.
- **The redundant level-25 Express card** once the Express is already running.
- **Not built, on purpose:** a fifth reward track and new currencies. R11 (one reward ledger) is recommended rather than adding to the four existing tracks; it was **not implemented here** because merging four save-bearing systems is high-risk without live analytics. Salvage crates (a loot box with an age-rating flag) are flagged for removal in a store build; that is left to the owner because it is a product decision.

## 5. Phases

| Phase | Scope | Risk control |
|---|---|---|
| 0 | Harness, baseline runs, QA suite | None to the game |
| 1, critical (P0) | B7, R1/B1, R2/B2, B3, R3/B5, contextual guide | QA repro tests flip from FAIL to PASS; L12 pacing check against the baseline |
| 2, high impact (P1) | R4/B4, R10, R6, R15, R5 | QA, plus two seeds simulated to L30 against the baseline economy |
| 3, depth and accessibility (P2–P4) | R9 (open for business), R12, R17, R14/R20 (civic projects), R0 (local event log) | QA, a full sim to L58, and visual checks of every new screen |
| 4, verification | Fresh-save playthrough to L56+ on the final build; rescore | Same bot, seed and schedule as the baseline |

Out of scope here (they need assets or people, not code), documented as remaining work: R7 (art), R8 (recorded audio), R16 (store assets), R18 (iPad layout), R13 (story writing), R11 (reward ledger), R19 (monetization), and an analytics backend for R0.
