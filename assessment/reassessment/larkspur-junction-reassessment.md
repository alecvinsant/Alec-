# Larkspur Junction: Reassessment After Fix Batches 1 to 4

This is a re-score of the current build (`larkspur/www`, the branch as of batch 4). It uses the same 24 categories and weights as section 12 of the original assessment (`../larkspur-junction-assessment.md`, 54/100).

**Result: 60 / 100** (was 54). Personal enjoyment: 7/10 (was 6), with the caveat below.

**Who is scoring.** I wrote the fixes I'm scoring here, so treat the higher scores with care. Each change of score below points to a measurement or screenshot rather than to the intent of the fix. Where I couldn't measure something, the score stays where it was.

## What I did this time

| Check | What it covered | Source |
|---|---|---|
| **Run A: a fresh game** | Day 0 to level 21, about 7 game days and 24 sessions, played by the same automated player as the original, on the same simulated device clock | `runA/` logs and screenshots, compared with `../evidence/automated/per-level.csv` |
| **Earlier runs on this build** | Levels 20 to 35 (batch 3 economy, before batch 4) | `../evidence/fix-bot-batch3/` |
| **Run B** | Levels 35 to 36, then stopped: see "Limits" | `runB/` logs |
| **Layout checks** | 375, 390 and 430 px wide, with my level 20 and level 58 saves: overflow, covered labels, ready-card visibility, the main sheets | `hand-checks.js`, `hand-checks.json`, `screens/` |
| **Performance** | Cold load and response times with the CPU slowed 4× | `hand-checks.json` |
| **Feature checks** | The browser checks written for each fix | `../fix-checks/`, as reported in `../fixes-batch-1.md` to `-4.md` |

**Limits.**
- Less hand play than the original assessment. That had about 4 hours of hand play; this pass relies on the bots, screenshots and the targeted checks. Feel-based categories (fun, onboarding, atmosphere) are therefore mostly carried over.
- Run B stalled for a reason in my automated player, not the game (`runB/L37.png`). During Winter Lights the yard filled with seasonal level 5 parts that the fair's stall orders wanted, and the bot never visits the stall. So I used only its level 35 data.
- The late game past level 37 wasn't replayed on this build. The civic projects (level 45+) were checked only by script.
- Audio still wasn't heard, so music stays N/A, as before.

## Key measurements, before and after

| Measure | Original | Now | Source |
|---|---|---|---|
| Days to reach level 20 (4-session-a-day bot) | 7.4 | 6.4 | Run A |
| Parts sold to free space, levels 18-19 | 172 | 0 | Run A. Idle crates go to the shed, so the yard never fills. |
| Free cells at level 15 and 21 (screenshots) | 0-3 from about level 17 | About 20 | Run A screenshots |
| Coins at level 20 | 39,400 | 45,400 | Run A. Still piling up: see N-1 |
| Coins, levels 28-35 | 15k-50k, and 120k-450k by levels 46-50 | 12k-43k, spent on chapters, Express cars and crate upgrades | Batch 3 runs |
| Pay at level 30 / prices at level 30 | 100% / 100% | 51% / 200% | Code (`payMul`, `costMul`) |
| Sessions per level, levels 27-35 | About 2 | About 4 to 6 | Batch 3 runs |
| Weekly festival final prize | Reached midweek at level 20 (6,002 vs 2,000 tickets) | Ticket goals ×1 to ×3 by level. At level 29 the final prize needs 6,000; the bot made about 5,500 merges in 3.5 days | Code and batch 3 runs |
| Visible street change after the town is finished | None until the civic projects (about level 49) | 6 chapters × 3 stages, from level 26 to 44, then the civic projects (level 45+), each with a before/after reveal | Code, `check-chap.js`, `check-reveal2.js` |
| Menu off-screen (top bar) | From about level 17 at 390 px | Never, at 375/390/430 with level 20 and 58 saves | `hand-checks.json` |
| Ready card off-screen | Yes (I-7) | First ready card always visible | `hand-checks.json` |
| Event bar over building names | Yes (I-13) | 0 labels covered | `hand-checks.json` |
| Cold load, 4× CPU | 656 ms | 616 ms | `hand-checks.json` |
| Page errors | 0 | 0 across all runs and checks | All |

## Issue list status

| # | Issue | Status |
|---|---|---|
| 1 | Title screen | Retracted in the original (harness artefact) |
| 2 | Release keys are placeholders | **Open.** Needs your store accounts |
| 3 | Web build grants test purchases | Fixed: test shop only from a file, localhost or `?testshop` |
| 4 | Reveal scaffold frame | Not reproduced |
| 5, 21 | Top bar overflow | Fixed, except a new narrow case at 430 px (N-2) |
| 6 | iPad overlap | Retracted (the app is iPhone-only) |
| 7 | Ready cards off-screen | Fixed |
| 8 | No path from a full yard to the shed | Fixed (tip, Clear clutter, auto-rack) |
| 9 | Lucky merge overshoots | Fixed |
| 10 | Needed parts merged away | Fixed: asks once (no undo) |
| 11 | Festival overshoot | Fixed (goals scale with level) |
| 12 | Coin glut | **Partly fixed.** Fixed from about level 25. Levels 10-20 still pile up (N-1) |
| 13 | Event bar over names | Fixed (event chip) |
| 14 | 430 px town view overlap | Fixed |
| 15 | Touch targets | Retracted for controls; 41 px cells at 375 remain |
| 16 | Go misroute | Not reproduced |
| 17, 18, 19 | Workshop reorder, "Lucky hour", wheel prize | Fixed |
| 20 | Express and civic builds have no reveal | Fixed (street before/after reveal; the Express already had one) |
| 22 | Three discard verbs | Fixed (Sell stays beside Exhibit) |
| 23 | All crates racked with a full yard | Fixed (message, Clear, auto-return) |
| 24 | Can't choose which card gets a part | Fixed (both cards show ready; the one tapped gets it) |

**New findings in this pass**

| # | Issue | Where | Severity | Suggested fix |
|---|---|---|---|---|
| N-1 | Coins still pile up at levels 10-20: 45k by level 20, slightly more than the original. The pay dial starts only at level 13 and prices grow from level 10, but there's little to spend on in this band. Removing the stalls also raised income. | Run A, levels 12-21 | Medium (balance) | Start the pay dial earlier (from level 8). Or give this band a sink: chapter-style projects for the first streets, or level-scaled repairs and decor |
| N-2 | With very large numbers (energy "208/208 +208", coins "516.9k", shed "117/125") the shed count is clipped at 430 px. The compact bar only switches on below that width. | Level 58 save, 430 px | Low | Measure for overflow at every width, not just narrow ones |
| N-3 | Seasonal parts can fill the yard. Clear clutter won't touch them because a stall order wants them, so the only fix is to visit the stall. | Run B, Winter Lights, level 36 | Low | A "Deliver to the stall" button on the full-yard message during a fair |
| N-4 | Levels after 30 now take about 4-6 sessions each (1-1.5 days for a 4-session player), against about 2 before. This was requested and is intentional, but it's the main risk to month-1 retention. | Batch 3 runs | Risk, not a bug | Watch level 25-40 drop-off in analytics. The XP curve cap (2.6×) is the dial |

## Re-score

Scale and weights as in the original section 12. Only the categories that changed have a new justification.

| Category | Weight | Was | Now | Why it changed (or didn't) |
|---|---|---|---|---|
| First impressions | 4 | 7 | 7 | No change to the first minutes |
| Onboarding and tutorials | 4 | 7 | 7 | Unchanged. The new merge guard stops the worst exact-level loss, but the tutorial still doesn't teach exact levels |
| Ease of learning | 3 | 7 | 7 | One discard verb set now, but chapters, Clear and the coin offers add new things to learn |
| Core gameplay | 9 | 6 | 7 | The two "the game cheated me" moments are gone: lucky overshoot capped, and the needed pair guarded. The mid-game sorting chore is gone too: 0 forced sells at levels 18-19 (172 before), and about 20 free cells. Still a genre-standard merge loop |
| Gameplay depth | 5 | 4 | 5 | Coins are a real choice from about level 25 (crate upgrades at 22k, chapter stages, Express cars, energy). The shared-part choice (I-24) adds a small decision. Energy still isn't scarce late |
| Gameplay variety | 4 | 5 | 6 | A new card type (chapters) with crew waits, six new street scenes, and Gold rush that helps. The seasonal fairs are still one template |
| Progression and pacing | 6 | 5 | 6 | The level 28-49 drought now has a visible street change every 3-4 levels (each chapter's 3 stages over a day or two), then the civic projects. Pacing past level 30 is deliberately slower: a risk for impatient players (N-4) |
| Difficulty balancing | 3 | 6 | 6 | Mid and late game no longer trivially rich, but energy late is unchanged |
| Resource and economic balancing | 5 | 3 | 5 | Fixed from about level 25: prices ×2 and pay ×0.5 at level 30, festival scaled, packs worth more. Not fixed at levels 10-20 (N-1), and energy is still plentiful late |
| Visual quality | 4 | 6 | 6 | Names no longer covered. The chapter art matches the house style, but the 90 px coin bubbles still crowd the late street |
| Artistic direction | 3 | 7 | 7 | — |
| Animation quality | 3 | 4 | 5 | The restore now plays in the street (grey to colour, dust). Street before/after reveals. Moving streetcar, balloons, cable cars and boats. Still no squash-and-stretch or construction sequence |
| UI/UX design | 4 | 5 | 6 | HUD fits at all tested widths with level 20 and 58 saves. Ready cards first. Event chip. Clear clutter with preview and undo. Waiting-card states. One new minor clip at 430 px (N-2) |
| Mobile usability | 4 | 6 | 6 | Unchanged (41 px cells at 375) |
| Music and sound design | — | N/A | N/A | Not heard |
| Atmosphere and immersion | 3 | 7 | 7 | The living street now changes after restoration, but the icons over the art remain |
| Originality | 3 | 5 | 5 | The chapters are on-theme but conventional |
| Player engagement | 5 | 6 | 6 | Chapters give a reason to return after day 14. Scarcer coins and slower levels cut both ways |
| Player retention potential | 7 | 5 | 6 | Prediction. The month-1 hole (nothing to see from level 28 to 49) is filled. Held to 6 by the slower late pace (N-4) and no live-ops |
| Replayability | 2 | 2 | 2 | — |
| Content depth | 5 | 5 | 6 | Plus 6 chapters with 18 stages, each with art and perks. Visible content now runs to about level 44, then the civic projects |
| Technical stability | 4 | 8 | 8 | 0 page errors across all runs and checks. One crash path (in Clear clutter) was found and fixed |
| Professional polish | 4 | 5 | 6 | Most small bugs are fixed and payoffs now exist. Placeholder release keys keep it below 7 |
| App Store competitiveness | 3 | 4 | 4 | Store assets unchanged |
| Commercial potential | 3 | 4 | 5 | Prediction. There's now monetisable scarcity (coins from level 25) and purchase prompts at the moment of need: the first buy doubled, and "Short of coins" offers. IAP is still untested on devices |
| **Personal enjoyment** | separate | 6 | 7 | The first two weeks are unchanged. The yard stays playable, and the street keeps changing after day 14 |

**Calculation.**

| Category | Weight | Score | Weight × score |
|---|---|---|---|
| First impressions | 4 | 7 | 28 |
| Onboarding and tutorials | 4 | 7 | 28 |
| Ease of learning | 3 | 7 | 21 |
| Core gameplay | 9 | 7 | 63 |
| Gameplay depth | 5 | 5 | 25 |
| Gameplay variety | 4 | 6 | 24 |
| Progression and pacing | 6 | 6 | 36 |
| Difficulty balancing | 3 | 6 | 18 |
| Resource and economic balancing | 5 | 5 | 25 |
| Visual quality | 4 | 6 | 24 |
| Artistic direction | 3 | 7 | 21 |
| Animation quality | 3 | 5 | 15 |
| UI/UX design | 4 | 6 | 24 |
| Mobile usability | 4 | 6 | 24 |
| Music and sound design | — | N/A | — |
| Atmosphere and immersion | 3 | 7 | 21 |
| Originality | 3 | 5 | 15 |
| Player engagement | 5 | 6 | 30 |
| Player retention potential | 7 | 6 | 42 |
| Replayability | 2 | 2 | 4 |
| Content depth | 5 | 6 | 30 |
| Technical stability | 4 | 8 | 32 |
| Professional polish | 4 | 6 | 24 |
| App Store competitiveness | 3 | 4 | 12 |
| Commercial potential | 3 | 5 | 15 |
| **Total** | **100** | | **601** |

**Overall = 601 / 10 = 60.1, reported as 60 / 100** (was 54).

The original assessment projected about 62 if all P0 and P1 items were done. The gap to 62 is the items still open:
- store video and screenshots (App Store competitiveness);
- style choices for buildings (originality and animation);
- release keys and the device test pass (polish);
- the level 10-20 coin pile-up (economy).

## Verdict, updated

- **Is it fun?** Yes, and now past the first two weeks: the yard no longer becomes a sorting chore, and the street keeps changing after the town is restored.
- **Biggest remaining weakness:** production rather than design. Store assets, unheard audio, no live events, placeholder release keys. In design terms, the early coin pile-up (N-1) and the risk that the slower late pace (N-4) loses players.
- **Biggest strength:** unchanged. The living before/after street, which now has a second act.
- **Ready for the App Store?** Not yet. The P0 items that need you (release keys, device test pass) are still open. On game quality alone it's now closer to "a good, distinctive genre title".

## Next steps that would move the score most

1. **Store video and screenshots** that open on a merge and a restore. App Store competitiveness +1, and maybe commercial potential.
2. **Building style choices** (palette variants). Originality +1, and adds ownership.
3. **Early coin sink, or start the pay dial at level 8** (N-1). Economy +1.
4. **Release keys and the device test pass.** Polish +1, and unblocks release.
5. **One new mechanic per seasonal fair**, plus a stall shortcut when the yard is full (N-3). Variety +1.

Together that's about 63-64 on these weights. Beyond that needs production scale (audio, live events, animation), as the original assessment said.


## Addendum: after batch 5

Batch 5 (`../fixes-batch-5.md`) targeted N-1, N-2, N-3 and the gaps named in the table above. I re-scored only the categories where a listed reason for the old score was addressed and measured.

| Category | Weight | Was | Now | Why |
|---|---|---|---|---|
| Onboarding and tutorials | 4 | 7 | 8 | Exact levels and one part per card are now taught: a guide page shown the first time the merge guard fires, and in the full guide |
| Gameplay depth | 5 | 5 | 6 | Coins become a choice at level 10 (paint), not 25. Friendship hearts now change play (energy perks) |
| Resource and economic balancing | 5 | 5 | 6 | N-1 measured: 37.1k coins at level 20, down from 45.4k (original 39.4k), with a coin sink alongside. Energy late is still plentiful, and the perks add a little more |
| Visual quality | 4 | 6 | 7 | The street's coin bubbles and arrows, which crowded the late street, are about a third smaller and sit above the roofs |
| Animation quality | 3 | 5 | 6 | A construction stage (scaffolding) in the in-street restore. Squash and stretch on merges was already there |
| UI/UX design | 4 | 6 | 7 | N-2 fixed (12.3M, "3h 5m"). Stall shortcut for N-3. Nothing overflows from 320 to 768 px with 12 million coins |
| App Store competitiveness | 3 | 4 | 5 | New store screenshots and preview video from the current game, now in the repository |

**New total: 601 + 4 + 5 + 5 + 4 + 3 + 4 + 3 = 629, so 62.9, reported as 63 / 100** (was 60).

**Why not 70.** The remaining gap is in heavy-weight categories that I can't move from here:
- Player retention (weight 7) and engagement (5) are predictions, and without real-player data I won't raise them further.
- Professional polish (4) is held by the placeholder release keys and the missing device test pass.
- Music and sound weren't heard.
- Replayability (2) and originality (3) would need new mechanics, such as a distinct twist for each seasonal fair.

Reaching about 70 realistically needs:
- release keys and a device test pass (polish +1, commercial +1);
- a soft launch with real retention numbers (retention and engagement, up to +1 each if they hold);
- a new mechanic for each fair (variety and originality +1);
- hand-painted building variants instead of colour filters (originality, visual).


## Addendum: after batch 6

Batch 6 (`../fixes-batch-6.md`) added a twist for each seasonal fair, the weekly crossword challenge, repainted building art for Paint, and a late-game energy taper.

| Category | Weight | Was | Now | Why |
|---|---|---|---|---|
| Gameplay variety | 4 | 6 | 7 | The four fairs are no longer one template: beds that grow, a timed race, a daily table, lamps that light the street. Plus a weekly word puzzle |
| Originality | 3 | 5 | 6 | A railway-town crossword that restores a street, inside a merge game, is unusual for the genre. The fair twists tie each season to the town |
| Replayability | 2 | 2 | 3 | A fresh puzzle every week, the same for everyone, with a streak. Still no new-game or alternate-town mode |

Not raised:
- **Difficulty and economy:** the energy taper made no measurable difference in the late-game bot run.
- **Visual quality:** the repaints are good, but they're still variants of the same drawings.

**New total: 629 + 4 + 3 + 2 = 638, so 63.8, reported as 64 / 100** (was 63).

The rest of the path to 70 is unchanged:
- release keys and a device test pass;
- soft-launch retention data;
- a decision on making energy truly scarce late in the game, which would slow progress.


### Batch 6 follow-up: 2-energy taps after level 31

The 3-day late-game bot run now ends 9 of 10 sessions out of energy (0 before). It makes 27% fewer parts and fills 29% fewer orders.

| Category | Weight | Was | Now | Why |
|---|---|---|---|---|
| Difficulty balancing | 3 | 6 | 7 | Late energy, the reason this was held, is now a real limit (measured) |
| Resource and economic balancing | 5 | 6 | 7 | Coins (batch 5) and energy (now) are both scarce, and both have something to buy them for |

Retention and engagement are not lowered, but the risk in N-4 is now larger: the slower late game is now slower still for players who don't pay.

**New total: 638 + 3 + 5 = 646, so 64.6, reported as 65 / 100.**
