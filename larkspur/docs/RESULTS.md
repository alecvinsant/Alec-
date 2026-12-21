# Larkspur Junction: implementation results and reassessment

Companion to `docs/IMPLEMENTATION-PLAN.md` (the plan) and `docs/ASSESSMENT-original.md` (the original assessment: **55/100, enjoyment 6/10**).

**Bottom line.** The rescored game is **62/100** (up from 55) with **enjoyment of about 6.5/10** (up from 6).
- **Critical bugs:** all of them are fixed and covered by automated tests.
- **What changed most:** the experience between levels 20 and 35, where the original went quiet. Restored buildings now reopen as businesses, the Express starts the moment the town is finished, and coins matter again.
- **Release:** it is **not yet at commercial-release quality**. It is ready for a closed beta or TestFlight. The remaining gaps are mostly art, audio, store assets and a still-thin late game, and none of them can be closed with code alone.

## 1. How this was verified

| Method | What it is | Where |
|---|---|---|
| Automated fresh-save playthrough | A bot plays the real game in Chromium. It acts only through taps and drags on the game's own UI, on a virtual clock (1.2 s per action, sleeps 23:00–07:00, puts the phone down when out of energy). It reached L58 on both the original build and the final build, using the same seed and schedule. | `tools/play.js`, `tools/bot.js` |
| Regression suite | **20 tests.** They reproduce the assessment's bugs (B1–B7) and check save round-trips. They load saves made by the *original* build at L8/20/30/50/56 and play them on the new build. The suite also tests each new feature through the UI. | `tools/qa.js` → `docs/evidence/qa-final.json` |
| Visual checks | Screenshots of every new screen at 390×844 @2x | `docs/evidence/*.png` |
| Comparison | Per-level metrics from all runs | `tools/compare.py` → `docs/evidence/run-comparison.md` |

Limitations:
- The bot is not a person. Its pace matches the original assessment's own run (all 40 buildings restored by about day 4), but its spending is greedier than a human's: it never saves up for a goal.
- Judgments about *enjoyment* are reasoned from the runs and screenshots, not felt in a long hand-played session.
- Native iOS/Android, audio and real devices were not tested.

## 2. Final test results

**QA: 20/20 pass** on the final build, and it passed on repeated runs (`docs/evidence/qa-final.json`).

| Test | Original build | Final build |
|---|---|---|
| B7 first order not pre-completed | FAIL | PASS |
| B1 tutorial completes without "Got it" | FAIL | PASS |
| B3 never two overlays at once | pass* | PASS |
| B2 building tap opens the building | FAIL | PASS |
| B5 all tap targets ≥44×44 at 375×667 | FAIL (19×20, 20×20…) | PASS (min 44×44) |
| B4 no level-up modal during a tap streak | FAIL | PASS |
| R10 Express starts at town completion | n/a | PASS |
| EXP next car opens 2 levels after the previous one | n/a | PASS |
| R15 Express siding holds 8 top parts free | n/a | PASS |
| R9 opening request opens a business and shows a sign | n/a | PASS |
| R12 crows, fires and storms each give something back | n/a | PASS |
| R17 larger text and line symbols toggle and persist | n/a | PASS |
| R0 local event log | n/a | PASS |
| CIVIC a county order always stays; ≤3 order cards | n/a | PASS |
| SAVE save/load is exact | PASS | PASS |
| MIG ×5: original-build saves at L8, 20, 30, 50, 56 load and play | n/a | PASS (0 errors) |

\*B3 did not reproduce in the tested order on the original build. The fix was still applied, because the mechanism existed in the code.

**Stability:** the final fresh-save run had **0 JS errors in 95,977 inputs** (to L58). The other runs on intermediate builds also had 0 errors in total, across about 387,000 further inputs.

## 3. What was implemented, and whether it worked

| # | Change | Verified by | Worked? | Notes |
|---|---|---|---|---|
| B7 | Wrench no longer pre-placed | QA | ✅ | |
| R1/B1 | Tutorial ends on the first build; 17 systems no longer silently off | QA | ✅ | Old saves stuck at `tut` 3–8 are migrated |
| R2/B2 | Building tap opens the building; the till is collected from its chip | QA | ✅ | |
| B3 | Launch gift waits for the guide and level card | QA | ✅ | |
| R3/B5 | Every target ≥44 pt (invisible hit padding; visuals unchanged) | QA (elementFromPoint probes) | ✅ | |
| Guide | 5-card post-tutorial deck → single contextual cards (yard full, out of energy) | Play | ✅ | Removes the stacked-overlay problem at its source |
| R4/B4 | Level card waits 1.5 s after input; minor levels use a non-blocking banner; 350 ms tap guard | QA, screenshot | ✅ | About 60% of level-ups no longer interrupt |
| R10 | Locomotive starts at town completion (L19–20, was L25) | QA, runs | ✅ | First car: L26 → **L20** |
| Express pacing | Each car opens ≤2 levels after the previous one is finished | QA, runs | ✅ with a caveat | Middle cars arrive earlier (4 cars: L36 → L30). The gate is now coins rather than levels (§5) |
| R6 | Full-screen restoration reveal (ruin → restored wipe, the townsperson returns); long version for the first 4 and for street/town completion; skippable | Screenshot, runs (80 reveals, 0 errors) | ✅ | `docs/evidence/reveal.png` |
| R15 | Express siding: 8 free slots for level 7–8 parts | QA | ✅ | The bot never needed forced sells on either build, so "forced sells −50%" cannot be measured |
| R5 | Coins matter: street-scaled building costs (×1 → ×2.7), dearer upgrades, special orders priced by level | Runs, tuned twice | ✅ after tuning | See §5 |
| R9 | **Open for business**: each restored building gets a written opening request from its townsperson, an OPEN sign, +20% till, and an achievement. The 40th opening plays a scene | QA, runs, screenshot | ✅ | **All 40 open at L34 / day 9.1**. Levels 20–34 now have something new nearly every level |
| R12 | Upside in every hazard: crows pay a feather, fires pay the fire crew, a battened storm leaves salvage, a rod strike charges the till ×1.5 for 24 h | QA, runs (114 hazards) | ✅ | |
| R17 | Larger-text setting; shape symbols on every part (colour-blind safe) | QA, screenshot | ✅ | `docs/evidence/symbols-bigtext.png` |
| R14/R20 | **Civic projects**: 8 two-stage projects after the Express (gas lamps, fairground lights, orchard, pennants, statue, flower boxes, fireworks, banner), each visibly dressing a street | QA, runs, screenshots | ✅ after a fix | Started at L55 in the final run; see §6 |
| R0 | Local event log (session, level, build, ad, purchase), forwarded to `NATIVE.track` when the shell provides it | QA | ✅ (local only) | A backend and dashboard are still needed |

**Not implemented: they need assets or people, not code.** R7 (fuller street art), R8 (recorded audio), R16 (store assets), R18 (iPad layout), R13 (story chapters), R11 (single reward ledger), R19 (cosmetic monetization), and the R0 backend.

## 4. Before and after: the same seed, schedule and bot

| Milestone | Original | Final |
|---|---|---|
| All 40 buildings restored | L19 · day 3.0 | L19 · day 4.0 |
| First Express car | L26 · day 5.0 | **L20 · day 4.0** |
| 4 Express cars | L36 · day 7.1 | **L30** · day 7.5 |
| Evening Express complete | L49 · day 13.0 | **L47** · day 15.0 |
| All 40 businesses open | (no such feature) | L34 · day 9.1 |
| First civic project | (no such feature) | L55 · day 19.4 |
| Level 56 | day 16.6 · 85 sessions | day 20.0 · 103 sessions |
| Levels 21–56 with a new car, opening or civic project | **8 of 36** | **19 of 36** |
| Quiet levels 21–30 | 8 of 10 | **1 of 10** |
| Coins at L20 / L40 / L56 | 5,069 / 5,621 / 27,813 | 1,017 / 8,530 / 7,232 |
| Peak idle coins (L58) | 37,368 | 13,812 |
| JS errors | 0 | 0 |

Pacing by band (days elapsed):

| Band | L5–10 | L10–20 | L20–30 | L30–40 | L40–50 | L50–56 |
|---|---|---|---|---|---|---|
| Original | 0.3 | 3.0 | 2.7 | 2.5 | 5.0 | 3.0 |
| Final | 1.0 | 3.0 | 3.5 | 4.4 | 5.0 | 3.0 |

**Reading.** The town is still restored by about day 4, as in the original assessment, but it is no longer the end of the story:
- From day 4 to day 9, the businesses reopen one by one and the Express is under way.
- Levels 20–40 take about 2.7 days longer, because the player now has more to do and coins to earn for it.
- Levels 40–56 run at the same pace as before.

## 5. Balance: what changed, including two regressions caught and corrected

1. **R5, first pass (too steep).** With street multipliers up to ×5.5, a fully-assembled build was unaffordable on **21–30%** of steps by L20 (the original: 0%), and the town took 5 days. That is a frustrating "I have the parts, but not the coins" feeling. The multipliers were cut to ×1/1.35/1.75/2.2/2.7. After the cut it was 4–9% in a check run, and 10% for L10–20 in the final run, against 0% on the original build. The early pace now matches the original from L10 onward.
2. **Civic projects starving county work (my bug).** The first final runs showed county orders dropping to **zero** from L51. The route card and the civic card had taken both slots. With no county orders, XP stalled, the yard clogged (more than 5,000 forced sells) and L50–56 took 7.4 days instead of 3. The fix: civic projects share the Express/route slot, so one county order always remains, and stage costs were halved. Re-runs from the L50 saves: 0–2 sells, L50–56 in 2.4–3.2 days. A QA test now guards this.
3. **Opening requests silently disabled (my bug).** A new helper reused an existing function name, which disabled opening requests and opened the Next sheet on every request. The new R9 test caught it before the long runs.

**Remaining balance risk: coin-gated goals.** After L20, the Express cars, route legs and civic projects are now things you save for; before, they were level-locked. The bot spends greedily (302k coins on building upgrades over the run, against 188k on the original) and never saves. So a large goal card sat grey ("Build 24k") on 39% of steps at L20–30, 65% at L30–40 and 93% at L47–56. On the original build the figure was 10% at L20–30, where those goals were simply locked.

Overall pace is unchanged, and the player keeps doing county and town work throughout. Still, a persistent grey card is a real UX risk with human players. The recommended next step is a "saving toward" progress bar on the card (no balance change). Alternatively, scale `expCost` and the civic `cost` down by about 25%. Either needs a human playtest to judge.

## 6. Reassessment with the original criteria

Same 24 weighted categories as the original. Music is not scored, so the weights total 106.

| Category | Weight | Before | After | Why it moved (or did not) |
|---|---|---|---|---|
| First impressions | 5 | 7 | 7 | Title, hook and art are unchanged. The first order is now earned. |
| Onboarding and tutorials | 5 | 6 | **8** | B1, B3 and B7 fixed. Contextual one-card tips replace the 5-card deck. Systems no longer silently off. |
| Ease of learning | 3 | 7 | 7 | The loop is unchanged. The terminology sprawl (till, bank, ledgers, parcels…) is still there. |
| Core gameplay | 10 | 7 | 7 | The merge loop is deliberately unchanged. |
| Gameplay depth | 6 | 5 | **6** | Coins constrain choices again, opening requests add a second goal per building, and storms reward preparation. |
| Gameplay variety | 5 | 5 | **6** | 40 written opening requests, civic projects and positive events. Still mostly "deliver parts". |
| Progression and pacing | 7 | 5 | **6** | The L20–25 gap is closed (1 quiet level in L21–30, was 8), and the Express starts at town completion. L36–54 is still mostly quiet, and civic projects start late (L55). |
| Difficulty balancing | 3 | 4 | **5** | Coins are now a second constraint beside energy. There is still no real challenge curve. |
| Resource and economic balancing | 5 | 3 | **5** | Surplus gone (L56: 7k, was 28k; peak 14k, was 37k), and coin packs now have a purpose. Offset by the coin-gated goal risk (§5). |
| Visual quality | 5 | 6 | 6 | OPEN signs, civic street dressing and the reveal help, but the play-screen art gap (R7) is untouched. |
| Artistic direction | 3 | 7 | 7 | Unchanged. |
| Animation quality | 2 | 5 | **6** | Restoration and town completion now have staging (reveal, scaffold drop, light rays). The Express and mayor beats are still small. |
| UI/UX design | 5 | 6 | **7** | B2 and B4 fixed, level banners, no stacked overlays, and an order row of at most 3 cards. Reward sheets are still cluttered (R11 not done). |
| Mobile usability | 4 | 5 | **6** | Every target ≥44 pt, plus a larger-text option. iPad is still a phone column. |
| Atmosphere and immersion | 3 | 6 | 6 | Visual-only gains. Audio not assessed. |
| Originality | 4 | 6 | 6 | "Reopen each business with its owner" fits the premise, but the structure is still genre-standard. |
| Player engagement | 5 | 6 | **7** | L20–35 now has news nearly every level. Unchanged after about L40. |
| Player retention potential | 6 | 5 | **6** | The predicted L20–24 drop-off point is addressed, and an engaged player now has about 20 days of content. The L40–55 lull remains the next drop-off risk. |
| Replayability | 2 | 3 | 3 | Unchanged. |
| Content depth | 5 | 4 | **5** | 40 openings with written lines, 8 civic projects and an extra scene. Story chapters (R13) not done. |
| Technical stability | 4 | 8 | 8 | 0 errors in about 480,000 automated inputs on the improved builds, old saves migrate, and a 20-test regression suite now exists. Still capped at 8 (no native or device testing). |
| Professional polish | 3 | 5 | **6** | Bugs fixed, staging and accessibility. Art and audio still read as indie. |
| App Store competitiveness | 3 | 4 | 4 | Store assets unchanged (R16). |
| Commercial potential | 3 | 4 | 4 | Coins now matter, which helps coin packs. No cosmetics (R19) and no acquisition plan. |
| **Weighted total** | 106 | **583 → 55.0** | **654 → 61.7** | |

**Overall: 55 → 62 / 100.**

**Personal enjoyment: 6 → about 6.5 / 10, by band:**

| Levels | Before | After | What changed |
|---|---|---|---|
| L1–20 | 8 | 8 | Cleaner: no silent tutorial trap, no modal under the finger, and a proper payoff for each restoration |
| L20–35 | 5 | about 7 | The most improved stretch: businesses reopening with their owners' lines, the Express rolling from day 4 |
| L36–55 | 4–5 | 4–5 | Not yet meaningfully better |

The original estimate for "after P0–P2 + deeper restoration arc" was 68–70. The gap to that is the work that needs assets (R7 art, R8 audio, R16 store), the iPad layout, and a stronger L36–55 band.

## 7. Remaining weaknesses, by priority

1. **The L36–55 band is still thin** (17 quiet levels of 36). The original's second abandonment point (after the Express and mayor beats) is softened, not solved. Civic projects began only at L55 in the final run, because they wait for the weekly route leg and cost coins. Next step: civic projects at Express completion (rank them above route legs, or move routes into the Express sheet), plus the R13 story chapters.
2. **Coin-gated goal cards** (§5). Add a "saving toward" progress bar, playtest with humans, and tune `expCost` and the civic `cost` if needed.
3. **Art gap between key art and the play screen** (R7), and **synth-only audio** (R8). These are the largest remaining polish and competitiveness items, and they need an artist and a composer.
4. **Store presence** (R16): the icon, slides and preview video still undersell the game.
5. **iPad layout** (R18).
6. **Analytics backend** (R0). The client logs locally; nothing is collected yet, so D1/D7/D30 cannot be measured. The privacy label must be updated before enabling any collection.
7. **Reward-track clutter** (R11): four overlapping daily and weekly tracks.
8. **Salvage crates** (a loot box). Consider removing them for the age rating; this is a product decision.
9. **Minor issues:**
   - The level-up "next unlocks" list still shows each Express car at its old fixed level, even when it opens earlier.
   - The level banner covers the coin and shop pills for 4 s (tapping it opens Progress).

## 8. Is it commercial-release quality?

**Not yet: it is ready for a closed beta, not a public launch.**

- **Ready.**
  - Core loop, stability (0 errors in about 480,000 inputs), save integrity and migration from the shipped build.
  - Accessibility basics (44 pt targets, text size, colour-blind symbols), onboarding and the critical bugs.
  - A coherent restoration arc that now carries an engaged player through about day 9 before going quiet.
- **Not ready.**
  - In-game art and audio below the key-art standard, and store assets that undersell the game.
  - No analytics backend to measure retention.
  - A late game that still thins out after about L40, and coin-goal balance never tested with real players.
  - Untested on native devices and iPad.

**Recommended path.**
1. TestFlight/closed beta now, with the local event log wired to a backend, to measure D1/D7 and the coin-goal experience with humans.
2. In parallel: R7/R8 asset work, R16 store refresh, R18 iPad layout, and the civic-at-Express-completion change.
3. Public launch once D7 retention and the L36–55 band hold up in beta.

## 9. Change log (git)

| Commit | Content |
|---|---|
| `83c6ca8` | Test harness: automated player, QA suite, patch scripts |
| `03dd18d` | Phases 1–3: bug fixes, pacing, reveal, opening requests, civic projects, accessibility |
| `b30cea9` | Fix opening-request name clash; R0 local event log; Phase 3 QA |
| `fa12b46` | Express cars two levels apart; deterministic QA |
| `d9a1e88` | Softened street cost multipliers after the build-wait measurement |
| `0b0c433` | Civic projects share the Express/route slot; one county order always stays |
| later | QA additions, comparison tooling, evidence, documents |
