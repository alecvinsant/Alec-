# Larkspur Junction: independent assessment (v3)

*9 December 2026 · Build: the Larkspur branch head (commit 5d26a05) · I made no changes to the game during the assessment. Afterwards, with the owner's approval, the P0 and P1 fixes were made; section 17 lists them and how each was tested. The scores rate the game as assessed.*

## Summary

**Verdict:** a charming, stable, well-written merge-to-restore game with a real identity. **It is not launch-ready.** Release configuration is unfinished and native purchases and ads are untested. Its design weakness is the late game: after level 20, visible progress slows sharply while each level takes longer.

| | |
|---|---|
| **Overall score** | **59 / 100** (weighted; section 12) |
| **Personal enjoyment** | **6 / 10** |
| **Potential after P0 + P1 fixes** | **about 72 / 100** |
| **Classification** | **Beta-quality product.** Launch is blocked by the 5 release-check failures (section 11). |
| **Playthrough** | Fresh save to **level 57** (simulated day 112) by on-screen play only. It ran in three stretches (L1–40, L40–52, L52–57), each resumed from the same save after the owner approved. **Levels 58+ were not played.** |

**Top findings:**

1. **The first two weeks are delightful.** A building, a townsperson or a street almost every level; excellent order cards; strong reveal moments; a unique weekly town crossword.
2. **L20–24 has nothing to build.** After that, levels slow to about **3–5 simulated days each** (L32–57). **Level 56 came on day 107: three and a half months** of daily play.
3. **The economy is lopsided.** Coins pile up while energy is the only limit: 206 of 213 sessions ended on energy, none on coins. The coin-for-energy offer that fixes this exists, but it is hidden behind a 0-energy tap and listed below a paid bundle.
4. **The best story beat arrives too late.** The agent's-report arc ("the railway board wants the agent's report on Larkspur Junction") only starts at L34.
5. **Very stable.** No game errors in 112 simulated days and 421 sessions. One real bug: an arrival scene is lost if the app closes during a reveal.
6. **Launch blockers:** placeholder payment key, sample ad ids, iOS bundle not synced, no store listing, crash reporting off. Native flows are untested.

Each claim is tagged **[OBS]** (observed in play), **[MEASURED]**, **[SRC]** (read from source), **[UNTESTED]**, **[OPINION]** or **[MARKET]**.

### Contents

1. Playthrough and limits
2. Onboarding
3. Core mechanics
4. Level progression
5. Visuals
6. UI/UX
7. Audio
8. Engagement and retention
9. Technical QA
10. Identity and competition
11. App Store and commercial readiness
12. Scores
13. Strengths
14. Recommendations
15. Roadmap
16. Verdict
17. Changes made after the assessment
18. Appendices

---


## 1. How I played, and what I could not test

### Method

| Part | How | Levels |
|---|---|---|
| Hand play, fresh save | Phone-sized touch viewport (390×844), taps and drags only, real waiting | 1–4 in full; feature checks at 10 and 24 |
| **Run A, fresh save** (the main playthrough) | A small player program that sees only what is on screen (cards, yard, buttons, dialogs) and acts only by tapping and dragging, like a person. When energy runs out it "puts the phone down" until the next play session (9:00, 12:30, 17:00, 21:00) by moving the browser clock forward. | 1 → **40** (stopped at simulated day 45) |
| Run B, my hand save | Same player program, continuing my hand save from level 10 | 10 → 24 |
| QA save | Edge cases by hand | — |

**What the player program does and does not do:**

- It does: tap crates, merge toward what the cards ask for, press Build / Load / Give, collect the till, take the daily gift, tasks and wheel, buy workshop crate upgrades with spare coins, and read every dialog before closing it. Every dialog it saw is logged with its text.
- It does not: watch ads, spend real money, edit the save, add energy or coins, or skip levels. From L31 it spends *in-game coins* on energy through the game's own out-of-energy sheet, as a player would.
- It plays a little *more efficiently* than a casual player, because it never idles mid-session. It plays *less fully* than an engaged player: it ignored event stall orders, the crossword, contracts and decorations.

**Waiting is simulated, not skipped.** Energy refills at its normal rate while the clock moves forward. Every real level-up, dialog and reward still happened on screen.

### Limitations, stated plainly

- **Native features were not tested at all**: in-app purchases, rewarded ads, push notifications, iCloud save and haptics. They need a signed build on a device. The release checker shows the purchase and ad keys are still placeholders anyway (section 11).
- **I did not listen to the audio.** I recorded the game's audio output and measured it. Comments on the music come from the measurement and the synthesis code, and are marked as such.
- **Two harness problems affected the runs (not game bugs):**
  1. Killing the browser without a clean close lost the last unsaved second of play twice, rolling a save back by one level. I fixed the harness and replayed those levels.
  2. The player program got stuck once in the Today sheet for about 30 minutes of real time at level 24. No game time passed and it was fixed.
- **Storms and fires:** storms unlocked at L16 and the first one came at L35 (its intro card seen; the program did not fit lightning rods deliberately). Fires unlocked at L20 and never happened by L57. Lightning damaged two buildings in L43–48 (repair cards), and storm debris filled yard cells. Fires remain untested.
- **The playthrough reached level 57.** Run A ran in three stretches because this environment stops background processes after 2 hours. It stopped at L40 (day 45) and at L52 (day 93), and each time I resumed it from the same save with no state edits after the owner approved. It reached **L56 on day 107 and L57 on day 112**, where it stopped by design. **Levels 58+ were not played.**
- **Server stop near the end.** During L56 (about day 109) the local server for the unchanged game also hit the 2-hour limit. The game runs entirely in the already-loaded page, so play continued; an image not yet loaded would have shown the game's emoji fallback.
- **Two player-program gaps in L40–52**, found and fixed from the same save:
  1. **Debris read as empty (L43).** The program read storm debris as empty cells, so with a full yard it tapped crates that could not fire. About 30 real minutes were lost but only one simulated day, so pacing is unaffected.
  2. **Run, Fix and Meet it never pressed (L40–48).** Until L48 the program never pressed **Run** (express route legs), **Fix** (storm repairs) or **Meet it** (the Evening Express). A ready route leg waited from L40 and a repair from L43, and both took order-strip slots. **The L40–48 pace is therefore pessimistic.** From L48 the program used them.
  3. **Spare level-8 parts left in the yard (L53).** The program never used the shed and never sold spare level-8 parts, so in L53 it sold 2,985 freshly made parts to make room. **L53's 7 days are pessimistic.** From L54 it sold spare level-8 copies first, keeping one per line.
  4. **Action cap (L53).** The program's own safety cap of 200,000 actions stopped it once; I raised the cap and resumed from the same save.
- **Three more harness problems** were found and fixed during the run. They distort a few logged numbers, flagged where they appear:
  1. From 10,000 coins (L25–31) the program misread "10.4k" as 10 and stopped spending, so those coin balances are overstated.
  2. Before L31 it never tapped a crate at 0 energy, so it never saw the out-of-energy sheet and its coin-for-energy offer. From L31 it did, and bought 40 energy 129 times.
  3. At L31 it tapped 2-energy crates with 1 energy, inflating that level's tap count.

### Tags used in this report

- **[OBS]**: directly observed in play.
- **[MEASURED]**: an instrument reading (frames, loudness, sizes, counts).
- **[SRC]**: read from the game's source code, not seen in play.
- **[UNTESTED]**: could not be checked.
- **[OPINION]**: a design judgment.
- **[MARKET]**: a market prediction.

### Running log (condensed; the full log is in Appendix A)


### Running log (condensed)

The full, timestamped log with every tag is in `docs/evidence/v3/playthrough-log.md`. Key moments in order:

| When | Level | What happened | How I felt / what it means |
|---|---|---|---|
| 0:00 | 1 | Illustrated title screen, "Tap to play". Hattie: "So you're the agent they sent to close us down." | Strong hook in one line. |
| 0:01 | 1 | Nine "how to play" cards before the first tap | Too much reading; I'd skip. |
| 0:02 | 1 | First merge (two bolts → wrench). The card turns green, READY. | Instantly clear and satisfying. |
| 0:03 | 1→2 | First Build: a scaffold flash, and the tower is still grey. Second Build: full "RESTORED Water Tower" reveal, dog trots by, Gus arrives. | Stage 1 feels like nothing; stage 2 is the best moment of the hour. |
| 0:05 | 2 | Tapped Next once too often after a dialog, and Tidy reshuffled my whole yard (three times in session 1) | Annoyed; it feels like the game's fault. |
| 0:10 | 4 | 13-row menu; "Earn and grow" lists about 15 systems and "still to come…" | Impressed by the care, overwhelmed by the amount. |
| Day 0 | 5→6 | First energy-out, 3.5 h wait | Expected for the genre; fine on day 1. |
| Day 1 | 10 | Weekly crossword: solved CAROUSEL and ORCHARD, and two houses restored on Crossword Row | **Best surprise in the game.** |
| Day 1 | 10 | Wheel won 50 coins while I held 3,628 | Prize felt worthless. |
| Day 2–3 | 13–15 | Orchard Lane done (Tomas: "Trees don't care that the town left"); Harbor Row; Abel finally fixes the misspelled sign | Lovely small payoffs. |
| Day 5 | 17 | The Larkspur Belle under a tarp; the Evening Express plot; the mayor returns | Best writing so far; a real mid-game goal. |
| Day 6 | 20 | "40 of 40 restored": all five streets done | Felt like an ending. |
| Day 6–8 | 20–24 | No new buildings; county orders (111 of 241 claims) and Express cars | Flat stretch; first real urge to stop. |
| Day 8 (hand) | 24 | Winter Lights seasonal event: delivered parts, and lamp 1 lit on Front Street at dusk | A good, visible reward. Event orders are hidden in the Today sheet. |
| Day 9–10 | 24–26 | **Silver Lake**, a second town of 8 buildings. Hattie: "That's two towns the railway can't close now." | Relief: new things to build. |
| Day 12 | 27 | First street chapter: the Front Street streetcar (timed stages) | Nice; the town changes again. |
| Day 15–17 | 30–31 | Coins piled up; the first out-of-energy sheet offers 40 energy for coins (price doubles daily). Crates of level 5+ now cost 2 energy a tap. | The coin sink works but was hidden; 2-energy crates feel like a penalty for upgrading. |
| Day 20 | 32 | Hill Farms chapter (Orchard Lane); crate level 8 | — |
| Day 26 | 34 | **The opening hook returns**: the railway board wants "the agent's report on Larkspur Junction". | Great beat, but 34 levels late. |
| Day 29 | 35 | First storm (announced at L16), the museum | Systems arriving long after being announced. |
| Day 35 | 37 | Abel: "Start with the facts. Forty buildings. Then the people. Then, if you must, the numbers." | Writing is consistently good. |
| Day 45 | **40** | Express nearly done; the Summit cable car chapter starts. **Playthrough stops here** (harness time limit). | By now a level takes 3–4 days; enjoyment is carried by story beats, not play. |


## 2. First impressions and onboarding

**Title screen (observed).** A strong first frame: an illustrated wooden logo wrapped in larkspur flowers, a sunset station scene with a steam train, water tower and clock tower, the line "Merge parts. Rebuild a railway town." and one large "Tap to play" button. It tells you the genre and the fantasy in under two seconds. The one weakness is composition: a large empty peach band sits between the logo and the scene (roughly a quarter of the screen), which makes it feel slightly unfinished on tall phones. *(Note for the record: under browser automation the game skips the title screen because `navigator.webdriver` is true; I hid that flag to see what players see.)*

**First 30 seconds (observed).** Hattie Bell, the stationmaster, opens with "So you're the agent they sent to close us down." It is a good hook: a premise, a relationship and a stake in one line. Three lines later a hands-on, three-step tutorial begins (tap a crate, merge, build), and the first build follows within about a minute. *[Corrected after publication: my first pass said a nine-card carousel came before the first tap. That was wrong. My early test harness pressed Skip on the tutorial coach, and only a player who skips sees all nine rule cards. A player who follows the tutorial gets six rule cards after the first build: exact parts, new crates, earning coins, energy, a full yard and the growing town.]* Those six cards are well written and illustrated, but they still front-load rules the player cannot yet see in play (locked crates, a full yard).

**First five minutes (observed).** Once play starts, the game teaches well through play:
- The first goal is tiny (merge two bolts into a wrench) and the order card turns green with a READY tag and ticks. Very readable.
- The first Build (10 coins) only shows a scaffold flash and the tower stays grey. The first reward for the first action is almost invisible. Stage 2 then gives a real payoff: a full-screen "RESTORED Water Tower" reveal with rays, the tower painted blue with a flag, a dog walking across the street and a new character (Gus) arriving.
- Contextual tips appear when needed: an "Exact parts" reminder popped up the moment I merged a lamp past the level a card wanted, and a guided "STEP 3 OF 3 · press Build" pointer appears in the first minute.
- A "What's next" button gives a ranked best next step. This is an excellent safety net for confused players.
- Level-up cards name the next unlock ("Next unlock: the lucky wheel at level 5"), which creates small, honest anticipation.

**Where a new player stumbles (observed):**
1. **Information volume.** By level 4 the menu has 13 rows and the "Earn and grow" page lists about fifteen systems plus "still to come: crate upgrades, town bank, decorations, the evening express, silver lake, seasonal events". The source unlocks a new system at almost every level from 3 to 50 (about 45 systems). The game is never confusing moment to moment, because each system arrives with a card, but it is *dense*.
2. **The dialogue "Next" button sits exactly over the yard's "Tidy" button.** One extra tap after a conversation tidies the whole board. I did this three times in my first session without meaning to.
3. **"Next train · Arrives in 0:00 · Waiting"** stays frozen at 0:00 during the guided steps (the tutorial holds the train). It reads as a bug.
4. **Shared ticks.** With one level-3 hammer on the board, both the Water Tower card and the Depot card showed a tick on the hammer slot, contradicting the tutorial line "each part fills one card".
5. **Coins appear from nowhere.** Coins rose during merging with no explanation until I found the album rule ("every new part pays its level in coins") much later.

**How quickly it becomes enjoyable.** The merge-to-restore loop is satisfying from the second minute; the first truly delightful moment is the stage-2 Water Tower reveal at about minute two. By minute ten (level 4) I had restored four buildings, met four townsfolk and unlocked daily tasks and upgrades. The game earns goodwill fast; the risk is that it then keeps adding systems faster than the player can value them.

**Verdict on onboarding:** strong in-play teaching, slightly undermined by a six-card rules carousel straight after the first build, and by too many early surfaces. Move those cards to the moments they become relevant, which the game already does well elsewhere.


## 3. Core gameplay and mechanics

### The loop (observed)

Tap a crate (1 energy) → a level-1 part drops into a free cell → drag two identical parts together to make the next level → when a part matches an order card **at the exact level asked**, the card turns green → press Build (coins), Load (a freight train) or Give (a townsperson's request) → coins and XP → level up → a new system or street.

The loop is instantly readable and satisfying in the first hour. Merges are crisp and every order card shows exactly what it wants. The "exact level" rule matters: it forces you to *stop* merging at the right moment, which is the main source of real decisions in the yard.

### Feature-by-feature verdict

The table below covers the systems I met by level 24. "Observed" means I used the system in play or saw it in action. "Unlock card only" means the game announced it but it never came up in my sessions.

| System (level) | What it does | Seen how | Verdict |
|---|---|---|---|
| Crates, 9 part lines × 8 levels (1+) | Energy → parts | Observed | **Core, strong.** Silhouettes are distinct; the 8-step ladder shown on selection is very clear. |
| Order cards: Build / Load / Give (1+) | Goals | Observed | **Core, strong.** The best UI in the game. |
| Freight trains (1+) | Timed order with countdown | Observed | Good. Gives the railway theme a mechanical role. |
| Daily tasks + chest (3) | 3 small goals a day | Observed | Standard; fine. |
| Building upgrades (4) | +coins/hour per building | Observed | **Weak as economy, nice as flavour.** 320 coins buys +2.8 coins/h, roughly a 114-hour payback, and the visual change is tiny. Each purchase does trigger a one-line townsfolk quip, which is charming. |
| Lucky wheel (5) | One free spin a day | Observed | **Redundant.** Prizes are flat (I won 50 coins while holding 3,628). |
| Workshop crate upgrades (6) | Better crate odds | Observed (bought 13) | **Good sink, but hidden.** It is the only coin sink that changes play, yet nothing steers you to it. |
| Rush orders (7) | Short timed orders | Unlock card + bot | Fine. |
| Weekly festival (8) | Passive ticket track | Observed | Low effort, low excitement. Prizes arrive by themselves. |
| Seasonal events (9; Winter Lights live in December) | Stall orders, ribbons, lamps lit in the town | Observed by hand at L24 | **Good.** The reward is visible in the town (lamps on Front Street). Its orders are buried in the Today sheet, not on the order strip. |
| Town bank (10) | Interest-like savings | Unlock card | Not used; with coins plentiful it has little purpose. |
| Town events (11), notices (17) | Weekly modifiers ("Lucky week", "Market week: till +25%") | Observed | Light, pleasant variety. |
| Night shift and golden parts (12) | Bonus parts | Unlock card + bot | Unclear value; not noticeable in play. |
| Contracts (13), bold contracts (22) | Deposit → bigger reward by a deadline | Observed | **Good.** A clear risk/reward choice (Easy/Fair/Bold: deposits 40/210/380 for 160/700/1,090 coins). |
| Salvage crates (14) | Gamble crate with odds shown | Unlock card + bot | Fine; odds shown, which I appreciate. |
| Townsfolk stories (15) | 3-part story per person | Observed (Story 1/3 cards) | **Promising.** Gives requests a narrative point. |
| Storms (16), fires (20) | Yard hazards | **Unlock card only:** no storm or fire occurred in ~9 simulated days of bot play | Cannot judge. |
| Weekly challenges (19) | 5 weekly goals | Unlock card + bot | Overlaps with daily tasks, festival and the crossword. |
| Weekly crossword (from the Today sheet) | 8 town-themed clues; each answer restores a house | Observed (solved 2) | **Standout.** The most original thing in the game. |
| Warehouse (21) | Bigger shed | Unlock card | Useful QoL. |
| Evening Express (cars from L20) | 8 train cars, each with a permanent perk | Observed (Locomotive, Tender) | **Good mid-game goal** with real story weight (the Larkspur Belle). |
| Bigger market (23), Rosa's market (4) | Buy parts and special orders | Observed | Useful, but one more shop surface. |
| Street decorations (24) | Decorate finished streets | Unlock card | Not tried. |
| County orders (from about L20) | Repeatable delivery orders from other towns | Observed (111 of 241 claims in run A) | **Becomes the main activity after L20.** Functional but faceless. |
| Album (4) | Collection of 72 parts | Observed | Good. Silhouettes create gentle curiosity. Every new part pays coins. |
| Clear N / Tidy / What's next | Quality of life | Observed | **Excellent.** Better than most commercial merge games. |

### Assessment by criterion

- **Enjoyment.** High for the first two hours (levels 1–10), when buildings change every few minutes. It falls steadily after that: the core action never changes, and the payoff per action shrinks (see section 4).
- **Depth.** Moderate. Real decisions: when to stop merging (exact levels), which crate to tap with limited energy, when to take a contract. Most other systems add *more rewards*, not more *decisions*.
- **Variety.** Low in the yard, moderate around it. The 30+ systems are mostly reward channels: wheel, gift, tasks, chest, festival, weekly challenges, bank, notices, parcels, golden parts. They feel different on paper and the same in the hand.
- **Player freedom.** Low to moderate. Three cards at a time and an ordered list of streets. You choose the order of the cards on screen, not what to build.
- **Economy (observed).**
  - Coins pile up early: 1,078 at L10 and 6,160 at L24 in run A (which bought upgrades with spare coins), and 6,546 at L24 on my hand save. My hand save showed 3,628 at L10, but an early version of the player program that never spent had advanced it from L4.
  - Energy is the constraint: **206 of 213 play sessions across both runs ended on energy** (7 of those with 1 energy left and only 2-energy crates). The other 7 waited on chapter construction timers ("Crews at work · Ready in 2–8 h"). None ended on a coin shortage.
  - There *is* a strong coin sink: tapping a crate at 0 energy opens an "Out of energy" sheet that sells 40 energy for coins. The price doubles with each buy (100 → 200 → 410 → 820 → 1,650 → 3,300 at L31) and resets daily. Once the player program used it (from L31), 13 buys over three days took coins from about 43k to about 3k.
  - So coins *are* energy, but the game never says so in the yard. The sheet is reached only by tapping a crate with no energy, the $2.99 welcome bundle is listed above the coin option, and flat coin prizes (a 50-coin wheel win) still feel worthless.
  - From L31, upgraded crates (level 5+) cost **2 energy a tap**. That turns the workshop upgrades the game encourages into a hidden cost, announced by a line from Gus, a small "2⚡" badge and a workshop line shown from L25 *(corrected: my first pass missed the workshop line)*.
- **Character progression.** Townsfolk arrive with 2–3 lines each, gain hearts and get a 3-part story from L15. Charming but thin. There is no player avatar, which is normal for the genre.
- **Unlockable content.** A new system almost every level from 3 to 50 (from source: `UNLOCK` table, about 45 entries). That keeps "what's next" curiosity alive, but by L10 the player is juggling more surfaces than they can value.
- **Exploration and discovery.** The town view and album silhouettes give mild discovery. Each street has a theme: fairground, harbor, lake, civic.
- **Effort vs reward (measured).**
  - Taps per level rose from 4 (L1) to 236 (L9), 452 (L14), 640 (L19) and 841 (L23) in run A, roughly ×3.5 between L10 and L23.
  - From source, XP per level goes on rising: 3,715 at L24, 6,630 at L30, 10,920 at L40, 16,250 at L50 and 19,945 at L56.
  - Rewards per level do not scale to match. Level energy gifts taper after L30, by design (source comment: "so energy stays worth buying").
- **Difficulty.** There is no fail state. Challenge means efficiency with energy, plus light timer pressure (trains, rush orders, contracts). This suits the cozy audience. It also means there is no "mastery" curve beyond optimisation.
- **Repetition and grind.** The single biggest issue after L20.
  - The first five streets (40 buildings) were finished by **level 20** in both runs (around simulated day 6).
  - L20–24 has no new buildings, only Express cars, county orders and requests.
  - New content then arrives more slowly: Silver Lake (8 buildings, L24–26), then street chapters, which are 3-stage projects per street: the Front Street streetcar (L27), balloons over the fairground (L29), the Hill Farms (L32+) and the Summit cable car (L40).
  - The yard action is identical throughout; only the numbers grow. Measured pace slows from about one level per half-day (L15) to about one level per three simulated days (L32).
- **Interconnectivity.** Good in places. Every action feeds the festival, new parts pay album coins, and Express cars give permanent perks. Elsewhere it is weak: building upgrades, the bank and the wheel hardly touch the core decisions.

### Features that add complexity without enough purpose

Opinion, based on play: the lucky wheel; the town bank; separate building upgrades plus paint plus decorations (three overlapping cosmetic-economy systems); weekly challenges alongside daily tasks, festival, crossword and seasonal events (five overlapping "goal lists"); golden parts / night shift.

### Missing or underdeveloped

- A clear, in-yard way to turn coins into play (the coin-for-energy offer exists, but it is hidden behind a 0-energy tap and below a paid bundle).
- Something to restore between L20 and L24, and a faster cadence of visible change after L30. County orders are filler.
- Any yard-level variety: special parts with behaviour, board-shape changes, street-themed yards.
- Visible life in the town. The town panel says townsfolk stroll between buildings, but I never saw any walking in the town view.


## 4. Level progression and pacing

Times are simulated play time from a fresh save, for run A (fresh save, 4 sessions a day, every session played until energy ran out). Taps are crate taps per level. Each tap costs one energy.

### Measured pace

| Level reached | Sim day (run A) | Taps that level | Coins on hand | XP needed for next level [SRC] |
|---|---|---|---|---|
| 5 | 0 (first session) | 79 | 206 | 315 |
| 10 | 1 | 236 | 1,078 | 810 |
| 15 | 3 | 452 | 751 | 1,385 |
| 20 | 6 | 640 | 1,611 | 2,340 |
| 24 | 8 | 841 | 6,160 | 3,715 |
| 25 | 9 | 676 | 10.4k* | 4,140 |
| 30 | 15 | 2,264 | 18.5k* | 6,630 |
| 32 | 20 | (17,439†) | 3,173 | 7,405 |
| 35 | 29 | 2,995 | 2,249 | 8,645 |
| 40 | **45 (stop)** | 3,599 | 13.6k | 10,920 |
| 56 | ~125 (projected) | — | — | 19,945 |

\* Inflated: from 10,000 coins the player program misread "10.4k" as 10 and stopped spending until L31 (a harness bug, fixed).
† Inflated by no-op taps on 2-energy crates (another harness issue, fixed at L32).

**Projection, then result.** Between L35 and L40, run A earned about 3,000 XP a simulated day. That was 4 sessions a day played to empty, plus 129 coin-for-energy buys over the run, no ads and no purchases. L40 → L56 needs 238,885 XP [SRC formula], about 80 more days at that rate, which put L56 around day 125. **Measured since (L40–52):** L52 arrived on day 89, at 3–5 days a level until L48 and 2–3 days a level from L48 to L52, once the program used routes and repairs and the late perks (luckier merges, county charters, a richer till, mayor's chests) came in. **Measured to the end: L56 on day 107 and L57 on day 112, about three and a half months** of committed daily play. A player who watches the 5 daily energy ads gets about 100 extra energy a day, roughly 10–15% faster.

### Levels 1–5 (first ~30 minutes)

- **Enjoyment:** high (8/10). Something new every 2–3 minutes: first merge, first build, the Water Tower reveal, Gus, the Depot, a new street.
- **Difficulty:** none. **Speed:** very fast (4–79 taps a level).
- **New content:** crates, merging, Build / Load / Give, trains, daily tasks (L3), building upgrades (L4), the wheel (L5).
- **Rewards:** feel generous and visible; the stage-2 reveals are the high points.
- **Repetitiveness:** none yet. **Motivation:** curiosity about the next building and character. **Accomplishment:** strong.
- **Abandonment risks:** the six rule cards after the first build (nine for players who skip the tutorial); the Next/Tidy mis-tap; the weak stage-1 builds.
- **Opportunities:** R6, R4, R11.

### Levels 6–10 (first day)

- **Enjoyment:** good (7/10).
- **Difficulty:** low. The first energy-out at L5→6 brought a 3.5-hour wait in run A.
- **Speed:** fast, 112–236 taps a level, about 1 day total.
- **New content:** workshop (L6), rush orders (L7), festival (L8), seasonal events (L9), the bank (L10), weekly crossword. The Today sheet opens on relaunch with wheel, crossword, festival and gift.
- **Rewards:** coins start to build up (1,078 at L10 in run A).
- **Repetitiveness:** low. The streets (Front Street → Fairground) keep the town changing.
- **Motivation:** the town; the crossword is a delight.
- **Accomplishment:** good.
- **Abandonment risks:** first long energy wait; feature overload (the menu has 13 rows and the "Earn and grow" page lists ~15 systems by L4–10); a welcome-bundle offer on the first energy-out from L8 [SRC].
- **Opportunities:** R7 (coins), R9 (consolidation).

### Levels 11–20 (days 2–6)

- **Enjoyment:** good but declining (6–7/10).
- **Difficulty:** low. Requirements rise fast: by L10 a single card wants two level-7 parts.
- **Speed:** 253 → 640 taps a level, one level per half-day to a day.
- **New content:** a system every level:
  - town events (L11), night shift and golden parts (L12), contracts (L13), salvage (L14), townsfolk stories (L15), storms (L16), notices (L17), the master workshop (L18), weekly challenges (L19), fires (L20);
  - Orchard Lane and Harbor Row, then Summit Road (L15);
  - the Larkspur Belle story (L17);
  - the first Express car (Locomotive) at L20.
- **Rewards:** the reveals are still strong. Coin and wheel prizes are now meaningless next to the balance.
- **Repetitiveness:** rising. The yard is filling with 10–13 crates.
- **Motivation:** finishing the town; the story.
- **Accomplishment:** high at L20: **"40 of 40 restored"**, all five original streets done (runs A and B both at about day 6). It feels like an ending, though more areas come later.
- **Abandonment risks:**
  - longer waits (overnight between levels from L11);
  - the yard full of crates;
  - systems announced (storms, fires) that never actually happened in my sessions.
- **Opportunities:** R8 (no buildings between L20 and L24), R15 (clutter).

### Levels 21–30 (days 7–15)

- **Enjoyment:** fair (5–6/10).
- **Difficulty:** low. **Speed:** slowing, from 546 to 2,264 taps a level, about 1.5 days a level by L28.
- **New content:**
  - warehouse (L21), bold contracts (L22), bigger market (L23), decorations (L24);
  - Express cars 1–4 (each with a permanent perk);
  - **Silver Lake**, a second town of 8 buildings (L24–26). Hattie: "That's two towns the railway can't close now";
  - street chapters (L26+), with the Front Street streetcar at L27 and balloons over the fairground at L29;
  - golden polish (L27), a fourth daily task (L29), county orders (main card type from L20).
- **Rewards:** Silver Lake and the first chapters are welcome visible payoffs. Express perks are real. Coin rewards are meaningless.
- **Repetitiveness:** high at L20–24, with no buildings at all and county orders dominating. It eases at L24–29.
- **Motivation:** the Express and Silver Lake.
- **Accomplishment:** good at Silver Lake's completion (L26).
- **Abandonment risks:** **the L20–24 gap** is the first big drop-off risk.
- **Opportunities:** R8 (move Silver Lake to L20, county towns), R7.

### Levels 31–40 (days 17–45)

- **Enjoyment:** fair to low (4–5/10).
- **Difficulty:** low. **Speed:** slow, about **3 days a level** (L32–38) and 4 days at L38–39; about 3,000–3,600 taps a level.
- **New content:**
  - 2-energy crates (L31, a hidden cost);
  - crate level 8 (L32), bigger shed (L33);
  - **the agent's report story** (L34, then every three levels);
  - the town museum and **the first storm** (L35);
  - golden buildings (L38), a second contract (L39);
  - Express cars 5–8 (the Express finishes around L39–40);
  - chapters: the Hill Farms (Orchard Lane, from L32) and the Summit cable car (L40).
- **Rewards:** the report scenes are the best writing since L17 ("Start with the facts. Forty buildings. Then the people. Then, if you must, the numbers."). Otherwise rewards are percentages (+20% county pay, +10 tank) that are hard to feel.
- **Repetitiveness:** high. The yard is unchanged since L1.
- **Motivation:** the story and the Express.
- **Accomplishment:** modest. A level is a number that comes every three days.
- **Abandonment risks:** the three-day level pace, and 2-energy crates making the energy wall harder.
- **Opportunities:** flatten the XP curve (R8), bring the story forward (R14), yard variety (R15/R18).

### Levels 41–57 (days 45–112) [OBS]

**Stopping point:** run A reached **level 57 on simulated day 112** and stopped by design. Levels 58+ were not played.

| Level | Reached on day | Days for the level before | Notes |
|---|---|---|---|
| 41 | 49 | 4 | Resumed from the L40 save. All 40 buildings restored; work is county orders, requests, trains and the Copper Hill route |
| 42 | 52 | 3 | Evening Express "Meet it +630" |
| 43 | 56 | 4 | Yard often full: 8 crates (all 2⚡), the shed bin, storm debris |
| 44 | 61 | 5 | Slowest level; a storm-damaged Lake Pavilion waits for repair |
| 45 | 66 | 5 | Silver Lake complete; route leg 1's price rose 20k → 22k with level |
| 46 | 71 | 5 | |
| 47 | 74 | 3 | Coins piled up to 56k with little to spend them on |
| 48 | 78 | 4 | Program fixed to press Run/Fix/Meet (see section 1) |
| 49 | 81 | 3 | Route legs 23k and 44k run; Pike's "Thirty pages, then." |
| 50 | 84 | 3 | **Mayor** |
| 51 | 87 | 3 | Energy buys reach 7,200–14,400 coins by the 8th–9th of a day |
| 52 | 89 | 2 | A new Copper Hill trip at higher prices; about 14 of 42 yard cells hold level-8 parts. Hattie finds the original order (story, below) |
| 53 | 93 | 4 | |
| 54 | 100 | 7 | Level 53 was the slowest, mostly the program's fault (it sold 2,985 fresh parts instead of spare level-8s; see section 1) |
| 55 | 103 | 3 | Mayor's chest adds a level 5 part; Otis and Abel argue about the report's finale |
| **56** | **107** | 4 | **Target reached.** XP for L56: 19,945 |
| 57 | 112 | 5 | Final Copper Hill leg asks 79k |

- **Enjoyment:** low to moderate (4/10), rising at L50. The yard action is the same as at L1. Variety comes from the strip: county orders, requests, trains, the Express meeting, route legs and storm repairs.
- **Difficulty:** none in skill; the challenge is energy and yard space.
- **Speed:** 3–5 days a level (L41–48), 2–3 days (L48–52), 3–5 days (L53–57; L53's 7 days excluded as a program fault).
- **Motivation:** the report story and the mayor. The L50 scene pays off well. Cornelius Pike: "By the authority of the county… I name you Mayor of Larkspur Junction." Hattie: "You came here to close us down. Look at this place now." From L50 every level brings a mayor's chest.
- **Accomplishment:** the mayor is a real milestone. Between L41 and L49 a level is a number every 3–5 days.
- **Clutter:** two new sources. **Storm debris** occupies cells until cleared for 1 energy each, and **level-8 parts** pile up, since they serve only the museum and exhibition. At L52 about a third of the yard was level-8 parts.
- **Coins:** swing between 2.5k and 56k. Energy buys (doubling each day) and **express routes** are the only sinks. Route prices rise with level (leg 1: 20k at L40, 23k at L47; legs 2–3: 44k and 71k). A coin goal that grows as you level feels like it is moving away. The "Saving up" bar works well: pressing Run a few coins short banks the coins, and the till keeps paying in.
- **Not observed:** fires (unlocked at L20) and the grand festival's extra prizes (L42).

- **Story, L52–55 [OBS]:** the report arc peaks at L52. Hattie: "I found it in the depot safe. The order you were sent here with. 'Close Larkspur Junction. Remove the signal. Sell the land.'… I thought you should be the one to decide what to do with it." At L55 Otis and Abel spar over how the report should end. The arc is still open at L57; source beats continue to L61.

### Beyond level 57 [NOT PLAYED: theoretical]

- **Content [SRC]:** report beats at L58 and L61; a mayor's chest every level; no new unlocks after L50.
- **Expectation:** the same loop as L50–57. The story ending is the reason to continue.

### Bottlenecks and imbalances found

1. **L20–24: content drought.** There are no new buildings for four levels.
2. **XP curve after L30.** The multiplier keeps climbing to 2.6 while energy income flattens, giving 3+ days a level.
3. **Coin surplus vs energy scarcity.** The coin-for-energy offer is the fix, but it is hidden.
4. **2-energy crates at L31.** A late, quiet rule change.
5. **Announced-but-absent features.** Storms were announced at L16 and first happened at L35.

**Does reaching higher levels feel meaningful?** Up to L20, yes: each level brings a building, a face and a system. From L30, mostly no. Levels arrive every few days and bring a percentage perk. The exceptions are the Express cars, the chapters and the report scenes, and those are what the late game should be built around.


## 5. Visual design and artistic quality

**Overall direction (observed).** A warm, outlined, flat-shaded storybook Americana: clapboard storefronts, a fairground, a lake district, railway props, townsfolk in period dress. The palette (sky blue, cream UI panels, teal buttons, warm wood, saturated building paints) is coherent and friendly. Typography pairs a Western display face (Rye) for titles with Bitter for body text; both are readable and on-theme.

**Strongest assets.**
- **Buildings.** I made a contact sheet of all 48 restored buildings (`docs/evidence/v3/contact-buildings.png`). They share one line weight, lighting and palette, and several are genuinely charming (carousel, ferris wheel, lighthouse, picture house, windmill, lake pavilion). Every building has a matching grey "ruin" version, so restoration reads as before/after.
- **Characters.** Ten portraits, each with neutral, happy and surprised expressions (`docs/evidence/v3/contact-faces.png`). Consistent, diverse and expressive.
- **Items.** Nine lines of eight parts. Silhouettes are distinct at small size (bolt, wrench, hammer, saw, pickaxe; log, crate, chair, door, ladder...). The level badge plus optional line symbols keep them legible.
- **The reveal.** Rays, scaffold drop and the restored building with a one-line payoff is the best-produced moment in the game.

**Weaknesses (observed).**
- **The first build stage changes almost nothing visually.** Stage 1 of every building is a scaffold flash on a grey ruin. Half of all builds therefore have weak visual feedback.
- **The town view is under-composed.** In the full-screen view the buildings sit at the bottom and roughly 45% of the screen is empty sky; there is no foreground (fences, trees, carts, lamp posts), no parallax and, in my sessions, no visible walking townsfolk even though the panel says they stroll between buildings. *(Corrected in section 18: walkers existed but were sparse, at most 4.)*
- **Upgrades are hard to see.** Flower beds (320 coins) add a thin strip of tiny flowers at the base. A purchase the player paid for should be visible from across the street.
- **Some buildings are interchangeable** (library, infirmary, depot, creamery, chandlery are all two-storey houses with a gable) and scale is inconsistent (the steamboat landing is tiny next to the hotel).
- **The yard board** is a plain brown grid with a few planks in the corners. It is where 90% of play time is spent and is the least characterful screen.
- **Small screens.** At 320 px wide the town labels shrink to unreadable size. On iPad the game is a phone column with wide blank side bars (the iOS target is iPhone-only, so this only matters if iPad is added).

**Does it look commercial?** The illustration quality is at the level of a good mid-tier commercial merge game; the presentation around it (static town, sparse yard, minimal animation between states) is closer to a polished indie. The gap is motion and staging, not drawing.

**Cost-effective visual upgrades (opinion):** (1) make stage 1 of every building visibly different (cleaned, half-painted, new roof); (2) a foreground prop layer and gentle parallax in the town view, and draw the townsfolk walking; (3) make each upgrade a large, readable prop; (4) dress the yard by street (fairground bunting, lake reeds) so it changes as the player progresses; (5) idle animation on the board (crate wobble when ready, sparkle on gold-bordered parts).

## 6. User interface and user experience

**What works (observed).**
- One primary screen: top bar (energy, coins, town progress, gift, menu), XP bar, town strip, three order cards, the 7x6 yard, a footer with context text and Tidy. Everything important is visible without navigation.
- Order cards are excellent: part icon, exact level, tick when ready, green READY state, clear Build/Load/Give button with price.
- Selecting a part shows its full 8-step ladder, Store and Sell. "Clear N" appears when the yard is full, lists only parts nothing wants, and offers undo. "What's next" ranks the best next step. These are better than most commercial merge games.
- Every order part has a descriptive aria-label ("Flashlight, Lights level 2, still needed"); Larger text and Line symbols options exist and work.
- Destructive actions confirm: New game shows a clear warning with "Start over / Keep playing".

**Problems (measured or observed).**
- **Touch targets.** *[Corrected: my first pass measured the visible boxes, not the tap areas.]* The game already enlarges most hit areas with invisible padding: top-bar pills about 46x46, level star 46x48, street arrows 43x44, town button 48x48. Only the part chips on order cards (28–36 px) had no padding. That is low severity.
- **Next/Tidy overlap** after dialogues (see onboarding).
- **Menu is a flat list of 13 identical rows** mixing navigation (Workshop, Market, Album), settings (sound, music, text, symbols), and dangerous actions (New game). Settings and features should be separated.
- **Features are scattered.** The festival and crossword are only reachable from the gift sheet; the workshop only from the menu or a crate's footer; building upgrades only by tapping a building. The gift button reopens whatever sub-page was last open (it reopened the crossword instead of Today), and the Today page ends up with two "Open" buttons.
- **Short of coins.** *[Corrected: Build never opens the coin sheet; it shows a note.]* The "Short of coins" sheet opens from painting (level 10+), the coin-energy offer and the "Get coins" link on a savings bar. In those places it listed coin packs above the free ways, even for small gaps. That is low severity.
- **Copy slips:** "A oil drum rolled into the yard", aria-label "Sell for 1 coins".
- **Notifications stack in the footer** as a single line of text; important events (a train leaving, a rush order expiring) are easy to miss.

**One-handed use.** The yard is in the lower half and comfortable; the gift, menu and level star are at the very top edge and need a stretch, which is acceptable because they are used rarely.

## 7. Audio, music and immersion

**What I could and could not verify.** Headless Chromium cannot play sound to me, so I recorded the game's own Web Audio output during about 50 seconds of play and measured it (`docs/evidence/v3/audio-spectrogram.png`). I did not *listen* to it; judgments about melody and tone below come from the synthesis code and are marked as such.

- **Measured:** music plays continuously from the first touch; effects layer over it. Integrated loudness -24.5 LUFS, peak -3.3 dBFS, loudness range 4.9 LU, no clipping. That is quiet for mobile; most games master around -16 to -18 LUFS, so players will turn the volume up and then be blasted by other apps.
- **From source:** all audio is synthesized at runtime (oscillators, filtered noise, a generated reverb). There are two pieces of music: a day tune and a 32-bar evening waltz in D major (about 55 seconds per pass, with three arrangement variants per loop). About 28 distinct effects (merge, build, deliver, coin, gift, level, train, rush, thunder, crow, splash...) are wired to the right events, and a stereo pan is used for board position. The music pauses when the app is backgrounded.
- **Opinion:** synthesized chiptune-adjacent audio is clever and tiny, but it will sound thinner than recorded instruments, and two short loops will fatigue within a long session. There is no ambient bed (birds, wind, distant train, fairground) that would make the town feel alive.

**Recommendations:** raise the master to around -16 LUFS; add a recorded ambient loop per street; add 3 to 4 more music cues (one per street, a festival cue, a reveal sting with real instruments); vary the merge sound by level so higher merges feel bigger.


## 8. Player engagement, retention and replayability

### What pulls a player back (observed)

- **Short-term goals are excellent.** There are always three cards on screen, each close to done, plus a freight train with a countdown. "One more build" works.
- **Anticipation.** Every level-up card names the next unlock. The level star lists every future unlock with its level. The town strip shows the next ruined building.
- **Emotional investment.** Townsfolk arrive one by one with a line of personality. Their buildings are theirs (Pearl's lunch counter, Otis's picture house). Restoring them feels like helping someone. This is the game's strongest retention asset and it is underused (2–3 lines per character arrival; three-part stories from L15).
- **Daily structure.** A gift calendar, tasks, a wheel, a crossword each week, a seasonal event in December (Winter Lights) and a weekly town notice. Plenty, arguably too much (section 3).
- **Ownership.** You can see your town, upgrade buildings and pick paint colours. In practice the town view is static and the upgrades hard to see, so ownership is weaker than it should be.
- **Long-term structure (observed in run A):** five streets (L1–20) → Silver Lake (L24–26) → street chapters (L26+: the streetcar, balloons, hill farms, the Summit cable car) → the Evening Express, car by car (L20–41+) → the agent's report story (L34+, every three levels) → the museum (L35) → the mayor (L50) [SRC].

### What pushes a player away

- **Energy walls.** 206 of 213 sessions in both runs ended on energy; none ended on coins. From L11, levels need overnight waits; from L30, about three days of four-sessions-a-day play per level.
- **The same action from L1 to L56.** The yard never changes: same board, same merge, same crates. Content changes are new destinations for the parts, not new things to do with them.
- **Shrinking visible change.** In the first hour a building changes every few minutes. By L30, a building changes every day or two.
- **Reward inflation.** Coin prizes of 50–300 against balances of 3,000–12,000.

### Answers

| Question | Answer |
|---|---|
| Would I voluntarily continue after the first session? | **Yes.** The first 30 minutes are genuinely delightful. |
| Would I return tomorrow? | **Yes.** The crossword, the next street and the energy refill are good reasons. |
| Still interested after one week? | **Probably**, around L15–20: the town is nearly done and the Larkspur Belle story starts. |
| After one month? | **Doubtful.** At day 30 run A was at L35. The mid-game (L20–35) is mostly county orders and Express cars at about three days a level, and the story hook only returns at L34. |
| After reaching L56? | **Played to L57.** At L56 the story is mid-cliffhanger (Hattie has handed over the order to close the town at L52), which is the strongest pull of the whole game. Nothing else is new: no unlocks after L50, the same yard, routes and county orders at 3–5 days a level. A player continues for the ending, not the play. [OBS] |
| Would I recommend it? | **Yes, with a caveat**, to someone who likes cozy restoration games and word puzzles: "the first two weeks are lovely". |
| Strongest reason to continue | The townsfolk and the town: seeing a ruin become someone's shop, with a line of dialogue. |
| Strongest reason to stop | Energy waits combined with an unchanging yard. Past L20 you wait longer for less visible change. |
| Most likely abandonment point | **Between L20 and L26** (simulated days 6–10). The five streets are done, nothing new is built for four levels, and county orders take over. Second risk point: **L30–35**, when each level takes about three days. |

### Retention through better play, not pressure

These are the non-manipulative versions (details in section 14):

1. Keep visible change frequent all the way through: fill the L20–24 gap, turn county orders into restoring towns, flatten the XP curve after L30 (R8).
2. Make waiting optional with coins the player already earned: show the coin-for-energy offer in the yard (R7).
3. Pay off the opening hook earlier (R14).
4. Expand the crossword, the one activity that does not use energy (R18).
5. Make the town a place to visit: walking townsfolk, visible upgrades (R10).

Avoid streak penalties: the "missing a day starts the week again" gift rule could become "pick up where you left off".


## 9. Technical performance and quality assurance

**Test coverage.** Hand play on a 390x844 touch phone viewport (levels 1 to 4 fully by hand; feature checks by hand at level 10), two UI-driven player-program runs (only on-screen taps and drags; waiting simulated by advancing the clock; run A from a fresh save to L57), a fresh QA save for edge cases, five screen sizes, frame-time measurement with and without 4x CPU throttling, an audio capture, and the project's release checker. Native-only features (purchases, rewarded ads, notifications, iCloud save, haptics) were **not** tested; they need a device.

**Stability (observed).** No JavaScript errors and no crashes in any session: hand play, run B (L10–24) and run A, which covered 112 simulated days, 421 play sessions, about 186,000 crate clicks and 106,000 merges, and 438 energy purchases. Both page errors and console errors were captured. The only errors logged were the player program's own, at shutdown. Saves reopened correctly after every clean close.

**Performance (measured).** Normal device: p50 16 ms, p95 19 ms, max 35 ms per frame during rapid crate taps. With 4x CPU throttling (a rough stand-in for an older phone): p95 55 ms, p99 83 ms, 15 frames over 50 ms in 5 seconds, so visible hitches during tap bursts. The town view stays smooth (p95 31 ms throttled). JS heap about 4 MB. The page is bundled locally (569 KB HTML, 13 MB of art in 279 files); it was interactive within 1.5 s every time.

**Issue list**

| # | Issue | Where | Steps to reproduce | Expected | Actual | Severity | Fix |
|---|---|---|---|---|---|---|---|
| Q1 | Release configuration incomplete | Project | `npm run check` | All green | RevenueCat key placeholder; AdMob sample unit and sample app ids (iOS and Android); iOS web bundle not synced; store-listing.md missing; Sentry off | **Critical (blocks launch)** | Fill keys, sync, write listing, enable Sentry |
| Q2 | Arrival / street-complete scenes lost if the app closes during a reveal | Any building's final stage | Build a final stage, close or reload before pressing "Wonderful" | Gus's (or any) intro scene plays on next launch | Build and level persist, scene never plays (`told` has no entry; `play('b'+bi)` only runs in the reveal callback, line 1741) | Medium | Mark the scene as pending in the save when the build completes; play pending scenes on launch |
| Q3 | Dialogue Next button overlaps Tidy | After any dialogue | Tap Next one extra time after "Close" | Nothing | Tidy rearranges the whole yard | Medium (UX) | Move Tidy, or ignore taps for 400 ms after a dialogue closes |
| Q4 | Train card frozen at "Arrives in 0:00 · Waiting" | First minutes | Start a new game, follow the guided steps | Card hidden or says "after the tutorial" | Shows 0:00 indefinitely | Low | Hide the train card until the guide ends |
| Q5 | One part ticks two cards | Level 1–2 | Have one level-3 hammer; Water Tower and Depot both want one | Only the first card ticks | Both cards tick | Low | Allocate parts to cards in order when computing ticks |
| Q6 | Short-of-coins sheet leads with packs for small gaps *(corrected: Build shows a note; the sheet opens from painting, the energy offer and "Get coins")* | Paint at L10+ with a small shortfall | Paint a building a few coins short | Message plus free ways first | Coin-pack sheet first | Low (trust) | Lead with free ways; show packs only for larger gaps |
| Q7 | Gift button reopens last sub-page | Today sheet | Open crossword from Today, close, tap gift | Today page | Crossword | Low | Always open Today |
| Q8 | Two "Open" buttons on Today | Today sheet | Start the crossword | Distinct labels | Crossword and Festival both "Open" | Low | "Crossword" / "Festival" labels |
| Q9 | Grammar | Toasts, aria | Restore Lunch Counter; select a level-1 part | "An oil drum", "Sell for 1 coin" | "A oil drum", "Sell for 1 coins" | Trivial | a/an and plural helpers |
| Q10 | Small touch targets *(corrected: most controls already have padded hit areas)* | Order-card part chips only | Measure the hit areas at 390 px | ≥44x44 pt | 28–36 px | Low | Enlarge hit areas (padding, not art) |
| Q11 | Hitching on slow devices | Yard | Rapid crate taps at 4x CPU throttle | <33 ms frames | p95 55 ms | Low/Medium | Update only changed cells instead of re-rendering |
| Q12 | Timers trust the device clock | Trains | Move the clock back | Clamp to a sane maximum | "Next train · 1d 8h" | Low | Clamp nextTrain to now + max interval on load |
| Q13 | Quiet audio master | Everywhere | Measure output | about -16 LUFS | -24.5 LUFS | Low | Raise master gain / limiter |
| Q14 | Taps on a 2-energy crate with 1 energy do nothing but show a note | L31+ | Upgrade a crate to level 5, play down to 1 energy, tap it | Crate greyed out, or the out-of-energy sheet opens | Tap ignored with a footer note; easy to tap repeatedly | Low/Medium | Grey out 2-cost crates below 2 energy; open the energy sheet on tap |
| Q15 | Paid bundle listed above the free coin option when out of energy | Out-of-energy sheet (seen at L31) | Tap a crate at 0 energy during the welcome window | Free/coin options first | "Welcome bundle $2.99" first, coin option second | Low (trust) | Order: backup energy, coins, ad, then paid |
| Q16 | Features announced long before they happen | Storms (L16), fires (L20) | Play from L16 | First storm soon after the unlock card | First storm at L35 in run A; no fire seen by L57 | Low (design) | Trigger the first storm or fire within a level of its unlock |


## 10. Game identity and competitive positioning

**Identity (opinion, supported by play).** Larkspur Junction is a *merge-to-restore* game (the Merge Mansion / Travel Town / Love & Pies family) with a specific and appealing frame: a small American railway town that a reluctant "agent sent to close it down" brings back to life, building by building, with townsfolk returning one at a time. That frame is clear, cohesive and warm. The railway is more than wallpaper: freight trains are a timed order type, the Evening Express is a car-by-car late-game project, county towns send orders.

**What differentiates it:**
- **The weekly crossword**, written about the town ("He fixed the town sign", "Painted horses go round and round"), where every answer restores a house on Crossword Row. I have not seen this in a merge game; it is the most distinctive feature and fits an audience that already plays word games.
- **Honesty and calm**: rewarded ads only (no interstitials, from source), clear rules, an undoable Clear-clutter, "What's next" help, missed festival prizes granted automatically.
- **Accessibility**: line symbols for colour-blind players and a larger-text mode, which many competitors lack.
- **A cohesive illustrated world** with 48 distinct buildings.

**What feels generic or derivative:** energy-gated crate tapping, a 7-day login calendar that resets on a missed day, a lucky wheel, a battle-pass-like festival track, coin packs with "Popular / Best rate" tags, a 24-hour one-time welcome bundle. These are standard and fine, but none is improved on.

**Versus the category leaders (market knowledge, not measured):**
- *Merge Mansion*: wins on mystery-driven story and cinematic presentation; Larkspur has warmer characters, but its central question (the agent's report) is dormant from the first minute until L34.
- *Travel Town*: wins on a very large board, generator variety and frequent events; Larkspur's 7x6 board fills quickly by mid-game.
- *Love & Pies / Gossip Harbor*: win on character drama and voice; Larkspur's dialogue is charming but short (two or three lines per character arrival).
- *Township / Homescapes*-style restoration: win on a living, animated town; Larkspur's town is mostly static.

**Lessons to take without losing identity:** make the town a place (animation, ambient life, visible upgrades); pay off the opening question (the agent's report) in week one, not week four; concentrate the many small systems into a few deep ones.

## 11. App Store and commercial potential

*Everything in this section is market judgment unless marked otherwise. I do not invent download or revenue figures.*

**Release status (verified by running the project's own release check, `npm run check`):** 5 items to fix before upload:
1. RevenueCat iOS key is the placeholder `REPLACE_WITH_REVENUECAT_IOS_KEY` (purchases cannot work; the shop shows as unavailable).
2. The AdMob rewarded ad unit is Google's public sample unit.
3. `GADApplicationIdentifier` in Info.plist is Google's sample app id (same on Android).
4. `ios/App/App/public/index.html` is missing (web build not synced into the iOS project).
5. `store-assets/store-listing.md` is missing.
Plus: crash reporting (Sentry DSN) is off, and no signing team is set. Positives: privacy manifest present, privacy policy and support pages complete, non-personalised ads (no tracking prompt needed), test ads off, iCloud save entitlement present, iPhone-only portrait.

**Target audience:** adult casual players, skewing 30+, who like cozy restoration, decorating and light puzzles; strong overlap with word-game players because of the crossword.

**First-impression appeal:** high. The title art, icon and store screenshots in `store-assets/` present well.

**Retention potential:** good in week one, uncertain in month one (see section 8 and the late-game stages).

**Monetization fit (source plus observed):**

- **Products:** coin packs $0.99 to $9.99, a $1.99 starter, a one-time 24-hour $2.99 welcome bundle, and $3.99 no-ads.
- **Rewarded ads:** for energy (5 a day), a double daily gift and wheel re-spins.
- **The welcome bundle:** in run A it appeared at the top of the first "Out of energy" sheet the player program opened, at L31. That was late only because the program never tapped at 0 energy before then; in the source it can appear from L8.
- **Coins already buy energy** at a doubling daily price, so coin packs are really energy packs.
- **The design is fair** (no interstitials, prices plain). The value case is muddy, though: coin balances build up (6,160 at L24 in run A) and the coin-for-energy option is easy to miss. A non-spender who does not find it feels the energy wall without seeing that their coins are the answer.

**Readiness classification:** **beta-quality product.** Gameplay is complete and stable through the levels I reached, with no crashes; it is held back from release-candidate status by the five configuration blockers above, by missing crash reporting, by under-tested native purchase/ad/notification flows, and by the balance and late-game issues below.

**What must change to compete:** finish the release configuration; fix the onboarding density; make the town feel alive; make the economy tighter so rewards and purchases mean something; give the late game a reason to exist beyond more of the same.


## 12. Scores

Scored against commercial mobile games in the same category (Travel Town, Merge Mansion, Love & Pies, Gossip Harbor), not against other indie projects. A 7 means "competitive with good commercial games"; a 9 or 10 means "category-leading". The weight is each category's share of the overall score.

| Category | Weight | Score | Justification |
|---|---|---|---|
| First impressions | 4 | **8** | The illustrated title, a one-line hook and the stage-2 Water Tower reveal within three minutes. Minus the rules carousel after the first build and the empty band on the title screen. [OBS] |
| Onboarding and tutorials | 4 | **6** | In-play teaching is excellent (contextual tips, What's next, READY cards). Undermined by the rules carousel after the first build *(my first pass wrongly placed it before the first tap; I left the score unchanged because the other faults stand)*, the frozen "0:00" train card, one part ticking two cards and feature overload by L4–10. [OBS] |
| Ease of learning | 3 | **8** | Tap, drag, exact level: anyone gets it in a minute. [OBS] |
| Core gameplay | 8 | **7** | A clean, satisfying merge-to-order loop with real "stop merging now" decisions. Nothing new happens in the yard from L1 to L40. [OBS] |
| Gameplay depth | 4 | **5** | Decisions are mostly energy allocation. Contracts and the exact-level rule add some. Most systems add rewards rather than choices. [OBS] |
| Gameplay variety | 4 | **4** | The yard action never changes. Variety lives in reward wrappers (wheel, festival, tasks, weekly challenges) that feel alike. The crossword is the exception. [OBS] |
| Progression and pacing | 7 | **4** | Superb to L20; a four-level drought at L20–24. Then levels slow to ~3 days (L32–38) and 3–5 days (L39–48), easing to 2–3 days (L48–52) and 3–5 again (L53–57) [MEASURED]. L56 came on day 107 [MEASURED]. |
| Difficulty balancing | 2 | **6** | No fail state, which suits the audience. The challenge is energy, not skill. 2-energy crates at L31 are a quiet difficulty spike. [OBS] |
| Resource and economic balancing | 5 | **4** | Coins pile up early while energy is the only limit (206 of 213 sessions ended on energy; none on coins). The coin-for-energy sink works but is hidden. Building upgrades pay back in ~114 h. [OBS] |
| Visual quality | 5 | **7** | Consistent, charming illustration: 48 buildings, 10 characters × 3 expressions, 72 readable parts. Weak stage-1 builds and a plain yard. [OBS] |
| Artistic direction | 4 | **8** | A cohesive storybook-Americana railway town with on-theme typography. A clear identity. [OBS] |
| Animation quality | 3 | **5** | The reveal is well staged. Elsewhere it is static: the town has no walking people, the yard no idle motion, and combo floaters stack. [OBS] |
| UI/UX design | 5 | **7** | Order cards, the 8-step ladder, Clear N and What's next are excellent. Feature sprawl, a 13-row flat menu, the gift button reopening sub-pages, and the Next/Tidy overlap. [OBS] |
| Mobile usability | 4 | **6** | Portrait, one screen, yard in thumb reach. Most tap areas are padded to 43–48 px; only order-card part chips were 28–36 px [MEASURED; corrected]. Town labels are hard to read at 320 px. |
| Music and sound design | 3 | **5** | All effects wired to events; two synthesized music cues; quiet master (−24.5 LUFS) [MEASURED]. I did not *listen*, so this score rests on measurement and source and carries less weight in my judgment. |
| Atmosphere and immersion | 3 | **6** | Writing and art create warmth. The static town, no ambience and two music loops limit immersion. [OBS + MEASURED] |
| Originality | 4 | **6** | The genre is well worn. The railway-as-mechanics, the weekly town crossword and the agent's-report frame are distinctive. [OBS] |
| Player engagement | 5 | **6** | Strong first week. Engagement after L20 relies on story beats and timers. [OBS] |
| Player retention potential | 6 | **5** | Day-1 and day-7 pull is good. Month-one pull is weak: ~3 days a level, an unchanging yard, and the story hook back only at L34. [OBS + OPINION] |
| Replayability | 1 | **3** | One save, no reason to start over. The weekly crossword and seasonal events give some rhythm. [OBS] |
| Content depth | 3 | **7** | A lot of content: 6 areas (5 streets plus Silver Lake), 8 Express cars, street chapters, a report story to L61, ~45 systems. Depth is not the problem; pacing is. [OBS + SRC] |
| Technical stability | 4 | **8** | Zero game errors over 112 simulated days, 421 sessions and ~186k clicks; saves survive clean restarts. Minus the lost-scene bug and untested native code. [OBS] |
| Professional polish | 3 | **6** | Mostly polished, with copy slips ("A oil drum"), small targets, stacked floaters and the release config unfinished. [OBS] |
| App Store competitiveness | 3 | **5** | Attractive screenshots and art, but launch is blocked by config, and the late game would show in reviews ("gets slow after level 30"). [OBS + MARKET] |
| Commercial potential | 3 | **5** | Fair monetization in a crowded genre. The crossword plus cozy railway angle is a real hook for an adult audience. [MARKET] |
| **Overall (weighted)** | **100** | **59 / 100** | |
| Personal enjoyment (separate, not weighted) | — | **6 / 10** | I enjoyed the first two hours a lot (8), the first week (7), and found L30–40 a chore relieved by good writing (4). |

**Why these weights:**

- The categories that decide whether a mobile game keeps players carry the most weight: core gameplay (8), progression (7), retention (6), plus economy, engagement, visuals and UI at 5 each. That is 46% of the total.
- Presentation (first impressions, art, animation, audio, atmosphere) is 22%.
- Technical and commercial readiness is 13%.
- Replayability is weighted 1 because this genre is played once, long.

No category is N/A. The audio score carries the caveat that I measured rather than listened. Native purchases, ads and notifications are not scored separately: they sit inside "App Store competitiveness" and "Technical stability" as untested items.


## 13. What the game does well (keep these)

1. **Order cards and the exact-level rule** [OBS]. Every card shows the part, its exact level and a tick when ready, then a big Build / Load / Give button. The exact-level rule creates the yard's only real tension ("stop merging now"). Keep both exactly as they are.
2. **The quality-of-life tools** [OBS]. "Clear N", which sells only parts nothing wants and can be undone; "What's next", a ranked next step; the 8-step ladder shown on selection; Store and Sell. They are better than most commercial merge games. Don't trade them for monetization friction.
3. **The weekly crossword** [OBS]. Clues are written about the town and each answer restores a house on Crossword Row. It is the most original feature, fits the audience and is cheap to keep fresh (new clues each week). It deserves more prominence, not less.
4. **The restoration reveal** [OBS]. Rays, scaffold drop, the painted building, a dog trotting past and a new face arriving. It is the emotional core: the game's "pay-off" moment, well staged.
5. **Character writing** [OBS]. Short, warm and specific ("Trees don't care that the town left"; "Between you and me, the hat's mostly cardboard. The heart isn't."). The Evening Express / Larkspur Belle plot from L17 is the best story beat. The voice is distinctive; protect it.
6. **The art** [OBS]. 48 buildings with matching ruins, 10 characters with three expressions each, and 72 legible parts. All share one line weight and palette.
7. **Honest monetization** [SRC]. Rewarded ads only, no interstitials; prices shown plainly; missed festival prizes granted automatically; non-personalised ads with no tracking prompt. This is a real asset with the cozy audience and in reviews.
8. **Accessibility** [OBS]. Line symbols for colour-blind players and larger text both work, and order parts have descriptive screen-reader labels.
9. **Stability** [OBS]. No game errors in any session (hand, two long runs, QA). A tap fired three times in one frame on Build charged once. Saves survived every clean close and reopen.
10. **Railway as mechanics, not wallpaper** [OBS]. Freight trains are timed orders. The Express is a car-by-car project with permanent perks. County orders arrive by rail. The theme is in the systems.

**Highest potential for further development:**

- The crossword: a daily mini version, or street-specific puzzles.
- The Evening Express: routes and destinations as late-game content.
- Townsfolk stories: a through-line mystery.
- The seasonal events: they already change the town visibly.

**Do not change unnecessarily:**

- The merge controls and the 7×6 board size. The size is right for phones; crate count, not board size, is the clutter problem.
- The calm tone and the absence of fail states.
- The rewarded-only ad model.
- The visual style.


## 14. Recommended improvements

Each recommendation is tied to something I saw. IDs (R1…) are used in the roadmap in section 15. Complexity: S = under a day, M = 1–3 days, L = a week or more, for one developer who knows the code.

### R1. Finish the release configuration (blocker)

- **Problem:** the project's own release check fails with five items:
  - the RevenueCat key is a placeholder;
  - the AdMob ad unit is Google's sample unit;
  - the AdMob app id in iOS and Android is Google's sample id;
  - the iOS web bundle has not been synced;
  - the store listing file is missing.
  - Also, crash reporting is off and no signing team is set. [OBS: ran the check]
- **Solution:** create the RevenueCat app and products; create real AdMob app and ad unit ids; run `cap sync`; write the store listing; turn on Sentry with a DSN; set the team.
- **Benefit / integration:** purchases and ads actually work; crashes become visible after launch.
- **Impact:** launch is impossible without it. **Complexity:** S–M (mostly account set-up). **Risk:** a wrong ad id can get an AdMob account flagged; test with test-device ids first.
- **Success:** `npm run check` all green; a test purchase and a test rewarded ad complete on a real device.

### R2. Test every native flow on real devices (blocker)

- **Problem:** purchases, restore, rewarded ads, notifications, iCloud save and haptics are untested [UNTESTED].
- **Solution:** a device test pass on one small iPhone, one large iPhone and one mid-range Android:
  - StoreKit sandbox purchases and restore;
  - AdMob test ads: full view, closed early, no fill;
  - notification permission timing and content;
  - iCloud save across two devices;
  - offline start; airplane mode during an ad.
- **Impact:** avoids 1-star launch reviews for "paid and got nothing". **Complexity:** M. **Success:** a written checklist with every item passing.

### R3. Never lose a story scene (bug)

- **Problem:** if the app closes during a reveal, the build and level are kept but the new character's arrival scene never plays [OBS; SRC line 1741]. On a phone this happens whenever someone takes a call mid-reveal.
- **Solution:** when a stage completes, write `pendingScenes` into the save. Play pending scenes on the next launch (or the next return to the yard), then clear them.
- **Impact:** protects the story, which is the game's main emotional hook. **Complexity:** S. **Risk:** two scenes queued together; play them in order. **Success:** reload during any reveal, and the scene plays on reopen.

### R4. Stop the dialog "Next" button triggering Tidy (bug)

- **Problem:** the dialog button sits over the yard's Tidy button. One extra tap after a conversation rearranges the whole yard. I did it three times in the first session [OBS].
- **Solution:** ignore yard-footer taps for 400 ms after any dialog closes, and give Tidy an undo toast. Tidy is already undoable via Clear, but not via Tidy.
- **Complexity:** S. **Success:** a double tap on Next never tidies.

### R5. Make the short-of-coins sheet fair

- **Problem:** the "Short of coins" sheet (from painting at L10+, the coin-energy offer and "Get coins") lists coin packs above the free ways, even for small gaps [OBS]. *(Corrected: my first pass said Build opens it. Build only shows a note.)* This reads as a paywall to a new player and invites "greedy" reviews.
- **Solution:**
  - Disable Build with a "need 12 more" label when the gap is small.
  - Lead with the free ways (till, trains, sell clutter).
  - Show packs only when the gap is larger than an hour of normal income, and never before level 10.
- **Complexity:** S. **Success:** no paywall sheet in a fresh-save session to level 10; review sentiment.

### R6. Move the rules carousel to first-use moments

- **Problem:** six rule cards straight after the first build, and nine for a player who skips the tutorial [OBS]. *(Corrected: my first pass said nine cards before the first tap.)* The game already teaches these well in context; the up-front copy is redundant and front-loads reading.
- **Solution:**
  - Keep "tap a crate" and "drag two to merge".
  - Show the other seven when they first matter: a first locked part, first full yard, first energy-out. The game already has this mechanism (the CTX cards and the "Exact parts" tip).
  - Also hide the train card during the guided steps, which fixes the frozen "0:00 · Waiting". Make one part tick only one card.
- **Impact:** a faster first fun moment; fewer skip-throughs. **Complexity:** S–M. **Success:** time to first build under 60 s; step-funnel drop-off in analytics.

### R7. Make coins visibly mean energy (economy)

- **Problem:** coins pile up early (6,160 at L24 in run A; 6,546 at L24 on my hand save) while energy is the only constraint. 206 of 213 sessions ended on energy, the rest on chapter construction timers, and none on coins [OBS].
  - The game does sell 40 energy for coins at a doubling daily price, and that sink works well [OBS from L31].
  - But it only appears after tapping a crate at 0 energy, below a $2.99 welcome bundle.
  - Meanwhile flat coin prizes (a 50-coin wheel win) feel worthless.
- **Solution:**
  1. When energy hits 0, show the coin offer **in the yard footer** ("Out of energy: 40 more for 100 coins"), not only in a sheet.
  2. On the sheet, list the coin option first and the paid bundle second.
  3. Scale coin prizes (wheel, gift days, level gifts) to the current coin-for-energy price, so a prize is always worth something.
  4. Point "What's next" at workshop crate upgrades when coins exceed their price.
- **Integration:** all existing surfaces.
- **Impact:** removes the main early frustration (energy-out with a big unused balance) and makes every coin reward feel real. **Complexity:** S–M.
- **Risk:** slightly lower energy IAP demand. Measure conversion before and after.
- **Success:** median coin balance at L24 under ~3,000; more sessions continue past the first energy-out.

### R7b. Be upfront about 2-energy crates

- **Problem:** from L31, crates at level 5+ cost 2 energy a tap [OBS]. The upgrades the game encouraged now drain energy twice as fast, announced by one scene line, a small "2⚡" badge and a workshop line from L25 that is easy to miss. With 1 energy left, taps on those crates silently do nothing except show a note.
- **Solution:**
  - Say it in the workshop *before* purchase ("from level 31, crates at level 5 and above cost 2 energy a tap").
  - Make the badge larger.
  - Let a 2-cost tap with 1 energy fall back to the cheapest crate of the same line, or grey the crate out.
- **Complexity:** S. **Success:** fewer no-op taps; no "upgrades made it worse" reviews.

### R8. Fill the pacing gaps: L20–24 and L33+

- **Problem:**
  - The first five streets (40 buildings) were finished by **L20** in both runs [OBS]. L20–24 then has no buildings at all, only county orders and Express cars. County orders were 111 of 241 claims in run A by L24.
  - After Silver Lake (8 buildings, L24–26), the only new things to build are street chapters: one 3-stage project per street, each taking several days.
  - XP per level keeps rising (7,405 at L32; 19,945 at L56 [SRC]). Measured pace fell to about **3 simulated days per level at L32**.
  - Visible change per hour played drops sharply just as levels get longer.
- **Solution:**
  - Move Silver Lake forward to start at L20, so there is no empty stretch.
  - Turn county orders into **visible restoration of the county towns**: one illustrated stop per county town that changes as you deliver.
  - Flatten the XP curve after L30 (cap the multiplier at about 2.2 instead of 2.6), or add XP to chapters and county deliveries, so a level takes about 1–2 days of normal play rather than 3–6.
- **Integration:** the same building/stage system and a different list of destinations.
- **Impact:** the largest single retention fix after L20 [OPINION]. **Complexity:** S (XP curve) to L (county scenes).
- **Risk:** players reach the mayor (L50) and endgame sooner, so the post-50 loop must be ready.
- **Success:** D7/D30 retention; buildings or visible changes per hour played stay above ~1 through L40.

### R9. Fold overlapping reward systems into fewer, deeper ones

- **Problem:** five goal lists (daily tasks, weekly challenges, festival, seasonal stall, crossword), plus a wheel, a daily gift, a bank and parcels. They compete for attention and mostly add currency [OBS].
- **Solution:**
  - Merge daily tasks, weekly challenges and the festival into one "Town Board" with daily and weekly rows and a single track.
  - Fold the wheel into day 7 of the gift calendar.
  - Retire the bank, or fold it into the till.
  - Put the active seasonal-event orders on the main order strip.
- **Impact:** less to read, clearer goals, more weight per reward. **Complexity:** M–L. **Risk:** removing a system some players liked; migrate rewards rather than delete. **Success:** fewer menu/sheet opens per session; higher completion of what remains.

### R10. Bring the town to life

- **Problem:** in the town view about 45% of the screen is empty sky; there is no foreground, walking townsfolk are sparse, and upgrades are barely visible [OBS]. *(Section 18 corrects the first version of this, which said there were no walkers.)*
- **Solution:**
  - A foreground prop layer (fences, carts, lamp posts, trees) with gentle parallax on pan.
  - Townsfolk sprites walking between their buildings.
  - Upgrades redrawn as large readable props.
  - A day/night tint that follows the real clock. The evening tune already exists.
- **Impact:** a sense of ownership, which is what restoration players come for. **Complexity:** M–L (art). **Risk:** performance on old phones; cap sprites at ~6. **Success:** town-view opens per session; time in town view.

### R11. Make stage 1 of every building visibly change

- **Problem:** half of all builds (stage 1) show only a scaffold flash on the grey ruin [OBS].
- **Solution:** a "cleaned up" intermediate image per building: swept, boarded windows replaced, new roof. Alternatively, a cheap overlay set of scaffolding, fresh boards and paint buckets that stays until stage 2.
- **Complexity:** M (40 overlays) or S (a generic overlay set). **Success:** every Build produces a visible change.

### R12. Touch targets and small-screen fixes

- **Problem:** *(corrected)* most controls already have padded hit areas of 43–48 px; only the part chips on order cards (28–36 px) lacked padding [MEASURED]. Town labels are hard to read at 320 px wide.
- **Solution:** enlarge the hit areas with padding, not art; give the street arrows a 44 pt hit area; set a minimum label size, or hide labels below 360 px.
- **Complexity:** S. **Success:** all interactive targets ≥44 pt in a DOM audit.

### R13. Audio: loudness, ambience and variety

- **Problem:** the master is quiet (−24.5 LUFS [MEASURED]); two music cues; no ambience.
- **Solution:**
  - Raise the master to about −16 LUFS with a limiter.
  - Add one ambient loop per street (birds and wind; harbor gulls; fairground murmur; lake water).
  - Add a reveal sting and pitch merge sounds by part level.
  - Add 2–3 more music cues (street-specific or seasonal).
- **Complexity:** S (loudness) to M (content). **Success:** loudness reading; settings data on music-off rate.

### R14. Bring the story question forward

- **Problem:** the hook ("So you're the agent they sent to close us down") is the best line in the game, but it lies dormant from minute one until **L34**. There, the railway board asks for "the agent's report on Larkspur Junction", which opens an arc of report beats every three levels up to L61 [OBS L34; SRC]. In run A, L34 came after about 26 simulated days of daily play, so most players will never see the payoff of the opening line.
- **Solution:** seed it early and keep it alive:
  - one report beat at L5, L10, L15 and L20 (the agent drafting, then hesitating);
  - make the "Due by the end of the year" deadline visible as a gentle chapter goal;
  - let the townsfolk stories (L15) reference it.
- **Integration:** reuses the existing `rp` scene system. **Complexity:** S–M (writing plus four beats).
- **Success:** day-7 and day-30 retention; chapter scene skip rate.

### R15. Clutter in the yard

- **Problem:** by L20–24 there are 10–13 crates on 42 cells. Combo texts ("Combo ×139", "×140"…) stack on top of each other, and labels overlap the board [OBS]. It gets worse late: from L43 the yard was often full of crates, storm debris (1 energy a tile to clear) and the shed bin, and at L52 about 14 of 42 cells held **level-8 parts**, which only the museum and exhibition use [OBS].
- **Solution:**
  - Let players stack or "dock" crates of the same line into a crate rack once they own more than one.
  - Show combos as one updating counter rather than stacked floaters.
  - Give level-8 parts a home: a one-tap "send to the museum store", or let county orders and routes ask for them more often.
  - Clear storm debris free when the storm ends, or let a lightning rod catch it.
- **Complexity:** M. **Success:** free cells at L24 are at least 50% of the board.

### R16. Small correctness and copy fixes

- "A oil drum" → "An oil drum".
- "Sell for 1 coins" → "Sell for 1 coin".
- The gift button always opens Today.
- Distinct labels instead of two "Open" buttons.
- Clamp train timers after a clock change.
- Separate settings from features in the menu (13 flat rows today).
- **Complexity:** S each.

### R17. Smoother frames on slow phones

- **Problem:** p95 frame time is 55 ms during rapid taps at 4× CPU throttle [MEASURED].
- **Solution:** update only the cells that changed instead of re-rendering the yard.
- **Complexity:** M. **Success:** p95 under 33 ms at 4× throttle.

### R18. Content expansions (after the above)

- **A daily mini crossword** (4–5 words) that pays energy, building on the strongest unique feature.
- **Express routes:** each finished route opens a destination postcard scene and a county town to restore (with R8).
- **Visible decorations:** street decorations (L24) that are actually large and seen in the town.
- **Photo mode / share a postcard** of your street, for organic word of mouth.


## 15. Prioritized development roadmap

Effort is for one developer who knows the codebase. "Art" means it needs new or edited images.

### Priority 0: critical (before any release)

| # | Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R1 | Finish release configuration | Placeholder RevenueCat key; AdMob sample ids; iOS bundle not synced; no store listing; Sentry off; no signing team | Real keys and ids, `cap sync`, listing, Sentry DSN, team | Purchases and ads work; crashes are visible | Low | 1–2 days (plus account set-up) | Apple/Google/RevenueCat/AdMob accounts | `npm run check` all green |
| R2 | Device test pass for native features | IAP, restore, rewarded ads, notifications and iCloud are untested | A scripted checklist on 2 iPhones and 1 Android | No "paid and got nothing" reviews | Medium | 2–3 days | R1 | Every checklist item passes on every device |
| R3 | Persist pending story scenes | Closing during a reveal loses the arrival scene | `pendingScenes` in the save; play on launch | The story is never lost | Low | 0.5 day | — | Reload mid-reveal, and the scene plays on reopen |
| R4 | Next/Tidy guard | One extra tap after dialogs tidies the yard | 400 ms input guard plus undo | No accidental board scrambles | Low | 2 hours | — | Rapid double-tap on Next never tidies |
| R5 | Fair short-of-coins sheet | Coin packs shown for 1-coin gaps (store build) | "Need N more", free ways first; packs only for big gaps, never before L10 | Trust, fewer "greedy" reviews | Low | 0.5 day | — | No pack sheet for gaps under one hour's income |

### Priority 1: high-impact improvements

| # | Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R8 | Re-pace L20+ | No buildings L20–24; ~3–5 days a level from L32 to L48; L56 on day 107 | Silver Lake from L20; cap the XP multiplier at ~2.2; XP from chapters and county deliveries; county towns visibly restore (later) | A visible change at least daily through L40 | Low (curve) to High (county scenes) | 1 day curve; 1–2 weeks with county scenes (art) | Balance sheet | Simulated L30–40 pace ≤1.5 days a level; no level range without a build |
| R7 | Coins visibly mean energy | Big coin balances; coin-for-energy hidden behind a 0-energy tap and below a paid bundle; flat coin prizes | Offer in the yard footer at 0 energy; coin option above the bundle; scale prizes to the energy price; point What's next at crate upgrades | Fewer frustrated energy-outs; coin rewards feel real | Low–Medium | 2–3 days | — | Median L24 balance <3,000; more sessions continue past the first energy-out |
| R6 | Rules at first use | Six rule cards after the first build (nine after Skip); frozen train card; one part ticks two cards | Keep 2 cards, move 7 to first-use moments; hide the train card in the guide; per-card part allocation | Faster first fun | Low–Medium | 1–2 days | — | First build under 60 s; tutorial funnel drop-off reduced |
| R14 | Story hook earlier | The agent's-report arc starts at L34 (day 26) | Report beats at L5/10/15/20; a visible "report due" goal | A reason to keep going in weeks 1–3 | Low–Medium | 2–3 days (writing) | — | D7/D30 retention; scene skip rate |
| R9 | Fewer, deeper reward systems | Five goal lists plus wheel, bank and parcels | One Town Board (daily/weekly/festival); the wheel folded into the gift; bank into till; event orders on the order strip | Less noise; each reward matters | Medium | 1 week | Save migration | Today sheet ≤4 rows; menu opens per session down |
| R7b | Upfront 2-energy crates | Rule change at L31 announced by one line; no-op taps at 1 energy | Workshop warning before purchase; bigger badge; grey out below 2 energy | No "upgrades made it worse" | Low | 0.5 day | — | Zero no-op crate taps in a play test |
| R12 | Touch targets | Order part chips 28–36 px (other controls already padded); unreadable labels at 320 px | Hit-area padding to 44 pt; label minimum | Fewer mis-taps | Low | 1 day | — | DOM audit: all targets ≥44 pt |

### Priority 2: quality and polish

| # | Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R11 | Visible stage 1 | Stage 1 of every build is a scaffold flash | A cleaned-up overlay set (generic first, per-building later) | Every Build feels like progress | Medium | 2–4 days (art) | Art | Every stage changes the building image |
| R10 | Living town | Static town, 45% empty sky, invisible upgrades | Foreground props and parallax; walking townsfolk (≤6); bigger upgrade props; day/night tint | Ownership, delight | Medium–High | 1–2 weeks (art) | Art; perf budget | Town view p95 <33 ms at 4× throttle; walkers visible |
| R13 | Audio | −24.5 LUFS; two cues; no ambience | Master to −16 LUFS; ambience per street; reveal sting; level-pitched merges | Polish, immersion | Low → Medium | 0.5 day loudness; 1 week content | — | Measured −16 ±1 LUFS |
| R15 | Yard clutter | 10–13 crates; stacked combo floaters; late: debris and a third of the yard in level-8 parts | Crate rack/dock; a single combo counter; a store for level-8 parts; free debris clearing | A cleaner board | Medium | 3–5 days | — | ≥50% free cells at L24 in a test save |
| R16 | Copy and small UI fixes | "A oil drum"; "1 coins"; gift button reopens sub-pages; two "Open" buttons; clock-trusting timers; flat menu | Helpers, labels, a timer clamp; split settings from features | Professional feel | Low | 1–2 days | — | Issue list Q4–Q9 and Q12 closed |
| R17 | Frame pacing | p95 55 ms at 4× throttle during tap bursts | Diff-render changed cells only | Smooth on old phones | Medium | 2–3 days | — | p95 <33 ms at 4× throttle |
| Q16 | Announced features arrive | Storms announced at L16, first at L35; fires not seen by L57 | Trigger the first storm or fire within a level of unlock | Promises kept | Low | 0.5 day | — | First storm ≤L17, first fire ≤L21 |

### Priority 3: content expansion

| # | Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R18a | Daily mini crossword | The best feature appears once a week | A 4–5 word daily mini that pays energy | A non-energy daily activity | Medium | 1 week (plus clue writing) | — | Daily mini completion rate |
| R8b | County towns | County orders are faceless (111 of 241 claims by L24) | One illustrated stop per county town that restores as you deliver | A late-game reason to build | High | 2–4 weeks (art) | R8 | Visible change per county delivery chain |
| R18b | Express routes and destinations | The finished Express has routes (source) but little to see | A destination postcard scene per route | A late-game goal with payoff | Medium–High | 1–2 weeks | Express | Route completion rate |
| R18c | Visible decorations | Decorations and upgrades too small to see | Large street props that change the skyline | Customization | Medium | 1 week (art) | R10 | Decoration purchase rate |

### Priority 4: future opportunities

| # | Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| P4a | Postcard sharing | No organic sharing | A "send a postcard of your street" image | Word of mouth | Medium | 1 week | R10 | Share rate |
| P4b | iPad layout | iPhone-only; phone column on iPad | A two-pane layout | A larger audience | Medium | 1–2 weeks | — | iPad screenshots pass review |
| P4c | Localization | English only | Start with Spanish, German, French | A larger audience | Medium | Ongoing | String extraction | Localized store pages |
| P4d | Post-56 endgame | Only percentage perks and chests after L50 [SRC] | A rotating "county season" of new towns and events | Long-term players stay | High | Months | R8b | D90 retention |

### Highest impact for least effort

1. **R4** Next/Tidy guard (2 hours).
2. **R3** pending scenes (half a day).
3. **R5** fair short-of-coins sheet (half a day).
4. **R7b** 2-energy warning (half a day).
5. **R13** loudness to −16 LUFS (half a day).
6. **R8**, XP curve part only (1 day).
7. **R7**, coin offer in the yard footer and on top of the sheet (1–2 days).
8. **R12** touch targets (1 day).
9. **Q16** first storm and fire soon after unlock (half a day).

### The 10 changes that together improve the game most

1. **R1 + R2:** make it launchable and verify native flows. Nothing else matters if purchases or ads break.
2. **R8:** re-pace L20+ (fill L20–24, flatten the XP curve, XP from chapters).
3. **R7:** make coins visibly buy energy.
4. **R14:** bring the agent's-report story forward.
5. **R6:** two-card opening, with the rest taught in context.
6. **R9:** consolidate the overlapping reward systems.
7. **R10:** bring the town to life.
8. **R11:** visible stage-1 builds.
9. **R3 + R4 + R5:** the trust bugs (lost scenes, accidental Tidy, early paywall).
10. **R18a:** daily mini crossword.


## 16. Final verdict

*This verdict covers verified play from a fresh save to **level 57** (simulated day 112).*

1. **Is the game genuinely fun?** Yes, for the first one to two weeks. Merging toward exact-level orders and watching a ruin become someone's shop is satisfying, and the writing is warm and funny. From about L30 the fun thins: the same yard action, three or more days a level, and rewards that are percentages.
2. **Easy to learn, difficult to master?** Easy to learn, yes. Difficult to master, no. There is no skill ceiling beyond energy efficiency. That fits the cozy audience, but it means depth has to come from goals and story, not mechanics.
3. **Enough variety for long-term interest?** Not in the yard; the action at L40 is identical to L1. Around the yard there is a lot (Silver Lake, chapters, the Express, events, the crossword), but much of it is reward wrapping rather than new things to do.
4. **Does progression feel meaningful?** Up to L20, very much: every level brings a building, a face or a street. L20–24 is empty. L24–29 recovers with Silver Lake and chapters. From L30, a level is mostly a number that arrives every few days.
5. **Distinct identity?** Yes. A railway town brought back by the agent sent to close it, with trains as real mechanics, a town-written crossword, and Hattie, Gus, Rosa, Pearl, Otis, Ida, Abel, Tomas and Cornelius. It is clearly its own game within a familiar genre.
6. **Does it look and feel professionally developed?** Mostly. The art and UI are at the level of a good commercial game. The motion and staging are not: a static town, plain yard and weak stage-1 builds. The unfinished release configuration is the main sign it is not yet a shipped product.
7. **Would I download it?** Yes, from the screenshots and the description; the title art and premise sell it.
8. **Would I keep playing voluntarily?** For about two to three weeks. I would most likely drift away between L30 and L35, waiting days for levels, unless the story had already hooked me.
9. **Would I recommend it?** Yes, to cozy-game and word-puzzle players, with the caveat that it slows down a lot after the first couple of weeks.
10. **Would I spend money?** Possibly the $3.99 no-ads, to support a fair game. Not coin packs, because I always had coins. Energy is what I wanted, and coins already buy it.
11. **Ready for App Store release?** **No.** The project's own release check fails five items (payment key, ad ids, iOS sync, store listing), crash reporting is off, and native purchases and ads have never been tested on a device. Once those are fixed, the game itself is a **beta-quality product**, close to a release candidate for the first 20 levels and not for the late game.
12. **What prevents it from being exceptional?** Pacing and presence. The game front-loads its delights and stretches the rest, and the town you build does not feel alive.
13. **Single biggest weakness:** progression after L20. There is a four-level gap with nothing to build, then levels that take three to five days each (L32–48), on an unchanged core action. L56 took 107 days of daily play.
14. **Single biggest strength:** the restoration-plus-townsfolk loop, with its writing. Every building belongs to someone, and each payoff comes with a line worth reading.
15. **What would elevate it from good to outstanding?**
    - Re-pace the late game so something visibly changes every day.
    - Make coins buy the energy players want, visibly.
    - Bring the agent's-report story to the first week.
    - Make the town a living place.
    - Turn the crossword into a daily ritual.
16. **Realistic commercial potential after the recommended improvements [MARKET, no figures]:**
    - A credible, well-reviewed niche title in cozy merge-restoration, with a distinctive word-puzzle hook.
    - Competing head-on with the category leaders needs live-ops cadence (events, new county towns) and marketing spend that this report cannot assess.
    - Its most realistic path is strong store-page appeal plus good word of mouth among adult casual players, supported by an honest monetization model that reviews will reward.

### Ratings

| | Score |
|---|---|
| **Current overall** | **59 / 100** |
| **Personal enjoyment** | **6 / 10** |
| **Potential overall** (after P0 + P1, plus R10 and R11 from P2) | **about 72 / 100** |

**Assumptions behind the potential rating:**

- The release configuration and native flows pass on device (R1, R2).
- The L20+ re-pace brings L30–40 to about 1–1.5 days a level, with a visible change daily.
- The coin-for-energy offer is surfaced, and coin prizes scale.
- The story hook appears in week one.
- The opening is cut to two cards.
- The town gains foreground and walking townsfolk.
- Stage-1 builds change visibly.

The biggest score gains come from progression and pacing (4 → 7), economy (4 → 7), retention (5 → 7), onboarding (6 → 8), polish (6 → 8) and stability (8 → 9).

It does **not** assume new core mechanics. The core gameplay score stays at 7, because the yard action itself would be unchanged. To go beyond about 75, the yard needs variety: special parts, street-themed boards or a second activity.


## 17. Changes made after the assessment

The owner reviewed the roadmap and approved the P0 and P1 work. The changes are on the same branch, in two commits after the report. **The scores in section 12 still rate the game as I played it.** I have not re-scored the changed game, because the new pacing has not been played from a fresh save. The estimate of about 72 after P0 and P1 stays an estimate.

### What changed, and how it was checked

Every check below ran in a browser (Playwright, a 390x844 phone viewport) against the changed build. Tests that set up a state, such as level 12 with 0 energy, use the game's own functions for setup only and then press the real buttons.

| # | Change | Checked by | Result |
|---|---|---|---|
| R3 | A completed building's arrival scene is saved as pending and plays on the next launch if the app closes during the reveal | `tools/tests/p0-fixes.test.js`: complete a building, reload mid-reveal | Pending scene saved; Gus's scene played after the relaunch sheet closed |
| R4 | Tidy ignores taps within 0.5 s of a dialog tap; the Tidy button offers **Undo** until the board changes | Same test | A tap straight after a dialog did not tidy; a later tap did; Undo restored the exact board |
| R5 | Small shortfalls (under level 10, or under an hour of town income) show a note instead of the coin sheet; the free ways now come before the packs | Same test | Small gap: note only. Large gap: sheet with "Free ways to earn coins first" above the packs |
| R8 | Levels 21+ need about 23% less XP (L30 5,100; L40 8,400; L56 15,345); county orders give 5 XP a part (was 3), builds 8 (was 6); the branch line opens at L21 (was 25) | `tools/tests/p1-fixes.test.js` reads the curve | Values as listed. **Not yet played through**, so the effect on days per level is unmeasured |
| R7 | At 0–1 energy with enough coins: a "+40 energy · price" footer button and a "Turn coins into energy" item in What's next. The out-of-energy sheet now lists coins first, then the ad, then the welcome offer | p1-fixes test | Footer bought 40 energy for 55 coins without opening a sheet; the sheet order is as described |
| R7b | The 2-energy tag on crates is bigger; the workshop's next-upgrade line says "From level 31, takes 2 energy a tap"; at 1 energy a 2-energy crate is greyed out and its label says so | `tools/tests/p1-heavy-crate.test.js` | Greyed at 1 energy, normal at 5; a tap at 1 energy explains instead of failing silently; 1-energy crates stay live |
| R6 | The six rule cards after the tutorial are gone for players who finish it. Coins, locked crates, town growth and energy each get their card when they first matter. Players who skip still get the short carousel. During the tutorial the train card reads "First train · Comes after your first build" instead of a frozen 0:00 | p1-fixes (real tutorial taps) and a contextual-card test | Flag set at the first build; "Earn coins" and "Your town grows" appeared at the right moments; train label as described |
| R6 | A part that two cards both count on now shows a dashed amber chip with a ⇄ badge, and its screen-reader label says another card is counting on it. This covers every card in the strip, trains and requests included | `tools/tests/p1-shared-part.test.js` | One marker, dashed border, label read correctly |
| R14 | Four early story beats (L6, L12, L18, L24) carry the railway-report thread before L34 | p1-fixes test plays the L6 beat | The L6 scene played through the normal story timer |
| R12 | Order-card part chips get an invisible hit-area extension | CSS check | Present |
| R16 (part) | "an oil drum"-style article fix for crate names; "Sell for 1 coin"; clearer Today buttons (Play/Continue/View, Claim/Prizes, Jobs) | p1-fixes test | Labels as described |
| R1 (part) | Draft App Store and Play listing (`store-assets/store-listing.md`) and a device test checklist (`docs/DEVICE-TEST-CHECKLIST.md`) | Read-through | Offline play and iCloud sync are marked **unverified** in the listing |

All tests reported zero page errors. The P0 test was run again after the P1 changes and still passed.

### Still open

- **R1, needs the owner's accounts:** the real RevenueCat key, AdMob app and rewarded-unit ids, a Sentry DSN, the signing team, and `npm run sync` on a Mac (the iOS web bundle is not in the repository).
- **R2:** the device checklist has not been run. Purchases, restore, ads, notifications and iCloud remain **[UNTESTED]**.
- **R9 (fewer reward systems):** only the labels were clarified. The full consolidation is a week-scale redesign and needs the owner's decision first.
- **P2 and P3** (R10, R11, R13, R15, R17, Q16, R18): not started.
- **A fresh-save playthrough of the changed build** is needed to measure the new pacing.


## 18. Second round: pacing, new yard actions and town life

The owner asked for fixes to three weaknesses from the verdict: pacing after level 20, a core action that never changes, and a town that feels static. This section records what changed, how it was checked, and two places where my earlier findings were wrong. **The scores in section 12 still rate the game as I played it.** The pacing was first estimated, then measured: the same playthrough program played both builds from a fresh save to level 57 (runs C and D, below).

### Corrections to my earlier findings

- **Walking townsfolk already existed.** Sections 5–7, 12 and R10 say the town had no walking townsfolk. That is wrong. The game had walkers: named townsfolk who are back in town, at most 4 at a time (1 at night), only on a street with at least 2 restored buildings, a new one every 4.5–10 seconds, hidden under reduced motion. They were sparse enough that I saw none in my hand sessions, and 1 in the level 57 town view. The fair finding is "few walkers", not "none".
- **The sky was not empty.** It already had 3 drifting clouds, 3 birds by day, stars and a moon at night, seasonal snow, leaves or fireflies, and a passing train. "About 45% of the screen is sky" stands, but "empty sky" overstated it.
- **The playthrough program never bought building upgrades or decorations.** The level 57 save has none of either. My late-game town screenshots therefore show buildings with no upgrades, which made "upgrades are barely visible" look worse than a real player's town would. The finding still holds for tiers 1 and 3 (flower beds and the plaque are small); tiers 2, 4 and 5 (lamp, vehicle, string lights) were already easy to see.
- **No ambient sound** and **two music tracks** were correct.

### 1. Pacing after level 20

| Change | Detail |
|---|---|
| Flatter XP curve | The XP multiplier stays at 1.8 to level 30, then eases down to 1.4 by level 57. The build I played used up to 2.6, and the P1 change in section 17 capped it at 2.0. XP needed: L30 4,590 (played build 6,630), L40 6,930 (10,920), L50 9,375 (16,250), L56 10,820 (about 20,000). |
| Free decoration every level from 21 | Each level-up from 21 puts one free decoration on a finished street. It rotates streets, prefers decorations the player does not own yet, and adds the usual +5% street income. The level-up card says "The town put up a park bench on Front Street." With 7 spots on each of 6 streets, this runs to level 62. |
| Something to do at 22 | The Workbench (below) unlocks at level 22, in the middle of the gap that had no buildings. |

**First estimate, before the replay.** From level 20 to level 56, the played build needed 363,965 XP. The new curve needs 229,365 XP, which is 37% less. In run A that stretch took 101 days, about 3,600 XP a day. At the same rate, and before counting the Workbench, it would take about 64 days. If Workbench jobs add 300–600 XP a day, it comes to roughly 55–60 days. **Level 56 would arrive at about two months of daily play instead of three and a half, with late levels about 2 days each (range 1.5–3) instead of 3–5.** This is still a long game, which is normal for the genre. A replay with the playthrough program on the new build would turn this into a measurement.

**Measured: runs C and D.** The owner approved a replay. The same program played two fresh saves side by side, using only screen input, four sessions a day, no ads and no purchases. Run C played the build I assessed and run D played the changed build. The program is the run A program with its four fixes from section 1 built in from the start. It also has two additions that only act on the new build: it assembles and delivers Workbench jobs, and it merges coal and stokes crates. Logs, the program and screenshots are in `docs/evidence/v3/paired-runs/`.

| Level | Run C, original build (day) | Run D, changed build (day) |
|---|---|---|
| 10 | 1 | 1 |
| 20 | 6 | 5 |
| 22 | 7 | 7 |
| 25 | 9 | 8 |
| 30 | 14 | 12 |
| 35 | 29 | 19 |
| 40 | 47 | 29 |
| 45 | 63 | 40 |
| 50 | 79 | 47 |
| 53 | 86 | 52 |
| **56** | **98** | **58** |
| 57 | 102 | 60 |

- **Level 56 came 40 days sooner (41%): day 58 instead of day 98.** Run A, on the original build with the earlier version of the program, reached it on day 107. Run C on the same build took day 98, so the program's fixes account for about 9 days. The comparison above uses the same program on both builds.
- **Days per level:** from level 30 to 56 it averaged 1.7–1.8 days in run D and 3.2–3.3 in run C. The longest single level in run D took 3 days (level 42); in run C, several late levels took 4.
- **Levels 20–30** took a similar time in both runs (0.7 against 0.8 days a level). The difference in that stretch is that run D had the Workbench to do from level 22, not that it went faster.
- **Effort per day was the same.** Both runs played 233 sessions by day 58. Run D bought more energy with coins (305 against 254 buys by day 58). To level 57, run D took 237 sessions and run C 405.
- **The new actions were used throughout run D:** 331 Workbench assemblies and 329 deliveries (about 6 a day), 47 coal merges and 277 stoked crates.
- **Zero game errors** in either run. The only logged errors are the program's own, when a 2-hour segment stopped, or when the container restarted once during run C. Both runs resumed from their saves.
- **What this does not separate:** run D's build also has the P1 pacing changes from section 17 (more XP for county orders and builds, the branch line at level 21). The 41% is the combined effect of P1 and this round. The XP curve is the largest single part, since it cuts the XP needed from level 20 to 56 by 37%.
- **Two months is still a long game.** About 1.8 days a level late on is in line with the genre, but it is not short. If the owner wants it faster, the next lever is the 1.4 floor on the multiplier.

### 2. New things to do in the yard

| Mechanic | Unlock | How it plays |
|---|---|---|
| **The Workbench** | Level 22 (Bold contracts moved from 22 to 36) | Gus posts a job for two parts from different lines, such as a level 3 hammer and a level 3 chair for a "Workbench kit". Dragging one part onto the other **assembles** them into a new item; the merge rules cannot do that. The Workbench card then turns into **Deliver**: 8 XP for each part level and coins to match, doubled if either part was golden. The next job comes 8 minutes later, and the part levels rise with the player's level (3–7). An assembly whose job is gone comes apart again with a second tap. There are 36 named assemblies, one for each pair of lines. |
| **Steam** | Level 41 | Coal turns up from county orders (a 30% chance), route legs, Express meets and Workbench jobs, with 2 lumps at the unlock. Two lumps merge into a briquette and two briquettes into coke. Dragging coal onto a crate **stokes** it: its next 3, 7 or 15 taps each make a part one level higher, at no extra energy. A ♨ badge on the crate counts down the taps. |

Both have a guide card the first time they appear, rows in Earn and grow, a "What's next" item when an assembly is ready to make, highlighted drop targets while dragging, and screen-reader labels. Saved games with a broken Workbench job are cleaned up on load.

These change the action itself. You now choose which crate to stoke and when, and you keep two different lines' parts at a set level for the bench instead of merging everything up. Other systems, like the wheel, tasks and festivals, are still reward wrappers. R9 (fewer reward systems) is still open.

### 3. Town life

| Area | Change |
|---|---|
| Walkers | Up to 6 walkers by day (was 4) and 2 at night (was 1), from the first restored building on a street (was 2). A new walker comes every 2.5–6.5 seconds, and the first within about 2 seconds of opening the town. **Six visitors** in new colours walk in from the edges alongside the named townsfolk. Tapping one gets a line ("We came on the morning train."); visitors give no coins, so they cannot be farmed. Still off under reduced motion. |
| Sky | 5 clouds at different sizes (was 3) and 7 birds, including a small flock (was 3). A small blue-and-cream hot-air balloon drifts across in daylight once 8 buildings are restored. It is styled apart from the fair's tethered balloons. |
| Upgrades you can see | Tier 1 flower beds are bigger, with four blooms each. Tier 2 and up adds chimney smoke, except on buildings that would have no chimney, such as the Ferris wheel, carousel, towers, docks and pavilions. Tier 3 adds a pennant waving on the roof in the street's colour, and a bigger plaque. Smoke and the pennant stop under reduced motion. |
| Music | The music bus went from 0.55 to 0.8. **Two new tunes**, both 32 bars and synthesized like the others: a **morning song** (F major, flute over harp) that plays at dawn and after every second play of the town theme by day, and a **fairground march** (C major, steam organ over oom-pah) on Fairground Row by day. That makes four tracks. Offline renders put all four at similar loudness (RMS 0.017–0.024). |
| Ambient sound | Under the music: birdsong by day, crickets at night, and a far-off two-note whistle every 2.5–5 minutes. It follows the music switch and starts only once a building is restored. |

### How it was checked

| Test | What it does | Result |
|---|---|---|
| `tools/tests/p2-mechanics.test.js` | XP curve values; at level 22 a job appears and its guide is queued; no card at level 21; real mouse drag assembles the parts; Deliver pays and starts the cooldown ("Next job in about 8 min"); a level 38 job uses higher parts; the orphan comes apart on a second tap; at level 41, two lumps merge by drag, and dragging the briquette onto a crate stokes it with a "♨ 7" badge; 7 stoked taps averaged level 2.1 against 1.05 for 40 plain taps; level-ups at 30 and 35 place decorations on two different streets and the card says so | All as described, zero page errors |
| `tools/tests/p2-town-life.test.js` (level 57 save from the playthrough) | Walkers over 12 seconds in the town view; greeting a visitor; a street with a single restored building; upgrade art per tier; balloon by day and not at night; song choice for night, dawn, Fairground Row and the day rotation; every event of all four tunes scheduled; ambient sounds by day, by night and the whistle; reduced motion | Up to 4 walkers at once, 3 townsfolk and 2 visitors seen; walkers with one building; the flag and smoke where expected (no smoke on the carousel or Ferris wheel); choices eve / morn / fair / day / morn / day; zero page errors; no walkers under reduced motion |
| P0 and P1 tests rerun | — | All pass with zero page errors. The first rerun caught an error of my own: with walkers allowed from one building, a townsperson had nowhere to walk to. Fixed by sending them to the street's edge, plus a guard in the walker code. |

Screenshots of the town on a phone and a tablet viewport were checked by eye for placement of the smoke, pennants and balloon.

### Still open after this round

- The pacing is measured with the program, not with people. Real players play less evenly; the device checklist and a small beta would show how the change feels.
- The Workbench and steam reward values are first guesses (Workbench XP is about 1% of a late level per job). They need tuning from play data.
- The town has no foreground props or parallax yet (the rest of R10).
- The new tunes and sounds were checked by render and by numbers, not by ear on a phone speaker.


## 19. Third round: economy, clutter, Town Board, polish and content

The owner asked for work on the remaining weaknesses: the lopsided economy, late-game clutter and the three rough edges; the biggest gains (one Town Board for the reward systems, less clutter, late pacing); the polish list; and the post-launch content list. This section records what changed, how it was checked and what is still open. **The scores in section 12 still rate the game as I played it.** None of this round was measured with the playthrough program or with people; every check below is a scripted browser test or an offline measurement.

### Corrections to my earlier findings

- **A crate rack already existed.** R15 asks for one. The game already racks idle crates by itself (when the yard has fewer than 3 free cells and no card wants a crate's line) and has a "Clear clutter" button once five or more spare parts pile up.
- **Level 8 parts already had places to go:** the museum takes one of each line and the Express siding takes level 7 and 8 parts. What was missing was somewhere for the *extra* level 8 parts, which is what the top shelf below adds.
- **Postcards for routes existed** as plain coloured cards in the album. This round gives each one a scene.
- **The loudness figure of −24.5 LUFS in sections 5–7 came from a different method** (a recording of the device output). This round measured both builds the same way: 60 seconds rendered offline through the game's own audio chain, then measured with ffmpeg's EBU R128 filter (`tools/measure-loudness.js`). On that method the build I played measures −18.5 LUFS by day with effects. The two numbers should not be compared with each other.

### 1. Economy

| Change | Before | After |
|---|---|---|
| Coins into energy | Each buy in a day cost **double** the last: 130, 250, 500 … 32,150 | Each buy costs **half again** the last: 130, 190, 280, 420, 640, 950, 1,450, 2,150. Resets daily as before. Texts updated in four places. |
| Express route prices | A base cost times a multiplier that rose with level and with each route run. At the level 57 save: 26,800 / 50,250 / 80,400 coins for the three legs | **24, 40 and 64 hours of town income** for the three legs, with floors of 8,000 / 15,000 / 24,000. At the level 57 save (431 coins an hour): 10,500 / 17,000 / 27,500. Prices now rise only as fast as income. |

Why: in runs C and D, 382 of 404 and 219 of 237 sessions ended on energy, and late coins swung between a few hundred and 42,000–63,000. Doubling made the third or fourth buy pointless, so coins piled up; route legs outran income. The coins-into-energy button was already moved to the energy footer and to "What's next" in section 17 (R7). **Not yet measured:** whether this evens out session endings needs a new run of the program.

### 2. Late-game clutter (R15)

| Change | Detail |
|---|---|
| **Top shelf** in the shed | When the yard has fewer than 4 free cells, level 8 parts that no card wants go up on a free shelf in the shed, one count per line. Golden parts and parts on fire stay put. When a card or the museum asks for one, it comes back down by itself. The shed sheet lists the shelf with a "Take out" button per line. Donating to the museum can take from the shelf. Not counted against shed space. |
| **Free debris** | Clearing storm debris no longer costs energy. |
| **One combo counter** | A single "Combo ×5" counter sits on the top edge of the yard, clear of the order cards, and pulses on each merge, in place of a stack of rising "Combo" labels. It fades after a pause; under reduced motion it does not pulse. |

### 3. The three rough edges

Rechecked on this build with `tools/tests/p0-fixes.test.js`; all pass. An arrival scene that was showing when the app closed is saved and plays after reload. A tap on the yard just after closing a dialog no longer tidies it (Tidy works again a moment later, and Undo restores the board). The coin-shop sheet opens with "Free ways to earn coins first" ahead of the paid packs.

### 4. The Town Board (R9)

The gift button now opens **one Town Board** that lists every goal system: daily gift, daily tasks, weekly challenges, lucky wheel, weekly festival, seasonal fair, contracts, daily and weekly crosswords, county towns, achievements, town till and bank, and parcels. **Anything ready to collect comes first under "Ready now"**, marked with a gold edge, and the red dot on the button follows the board. Each row says where that system stands in one line and has one button to its page. Every page opened from the board, and every page in the "today" family, gets a "‹ Town Board" button back. Old wording ("under the gift button") now says "on the Town Board". "What's next" sends "Collect today's rewards" to the board.

**What this is not.** It does not merge the systems underneath: the wheel, tasks, festivals and contracts still have their own rules and rewards, and saves are unchanged. It gives one place to look and cuts the number of HUD entry points, which is the part of R9 that can ship without a redesign. Cutting systems (for example folding the wheel into the daily gift) is still the owner's call.

### 5. Late-game pacing

- **Something visible every day or two after level 30:** each level from 21 already puts a free decoration on a street (section 18), and run D measured 1.7–1.8 days a level from 30 to 56. This round adds the half-built look below for every build, county towns that restore every few deliveries, and the County Line map.
- **Route prices** now track income (section 1 above).

### 6. Polish

| Item | Change | Check |
|---|---|---|
| **First stage of every building** | At stage 1 of 2, the building's lower part shows **restored in colour** under the scaffolding, with a line of bunting across it, instead of the ruin with thin scaffold lines. | Screenshot of the street; test counts the half-restored layer. |
| **Foreground scenery** | Grass tufts, flowers and fence posts in the gaps between buildings, in front of the townsfolk. They change with the season (snowy in winter, russet in autumn, flowers in spring and summer) and differ per street. | Screenshot; test counts the layer. |
| **Older phones** | **Light graphics.** A short frame check 4 seconds after start and again after a minute: if the median frame is over 22 ms or a fifth of frames are over 34 ms, the soft shadows on yard parts and buildings are turned off and at most 3 townsfolk walk (6 normally). The setting is remembered and is in the menu as "Light graphics" for players to switch. Phones reporting 2 or fewer CPU cores start in it. | Headless Chromium at a 4× CPU slowdown, level 57 save, both builds: median frame 16.7 ms and 95th percentile 16.7–16.8 ms on both, no frames over 50 ms; a full redraw took 3–16 ms (new) and 11–15 ms (old). **Headless rendering does not capture GPU paint cost,** which is where the shadows matter, so this needs checking on a real older phone. |
| **Louder audio** | Master gain 2.4 → 2.75, limiter threshold −10 → −11 dB, music bus 0.95 with per-song trims (evening and fair songs at 0.8). | Same method on both builds, music and effects, 60 s: **day −15.8, evening −15.6, morning −15.1, fair −17.0 LUFS**, true peaks −1.6 to −1.9 dBFS. The build I played: −18.5 (day) and −18.4 (evening). Music alone by day: −17.5 (was −22.6). Town ambience was added in round 2. |
| **Storms and fires on time** | When storms (level 16) or fires (level 20) unlock, the first one is queued and starts after **one minute of active play**, with the usual warning first. Fires make sure a small part exists to catch. After that the normal random gaps apply. | `tools/tests/p3-events.test.js`: the storm started after 70 s of play and the fire after 65 s. In my playthrough no fire had happened by level 57. |

### 7. Content

| Item | What it is |
|---|---|
| **Daily mini crossword** | Five short town words (six letters or fewer) on a grid of at most 7 by 7, new each day from a date seed, from level 8. It has its own streak ("4 days in a row") and a prize for finishing (40 coins and 10 energy, scaled by level). It shares the weekly crossword's screen, keyboard and hints, and the weekly puzzle and its state are untouched. On the Town Board. |
| **County towns that restore** | Each of the eight county towns counts deliveries. At 2, 5, 9, 14 and 20 deliveries one of its five buildings is restored in its picture (coloured, roofed, windows lit, scaffolding on the next one, bunting when complete), with a prize at each stage. A "County towns" page shows all eight; delivery notes say "Millbrook has 3 of 5 buildings restored." |
| **Postcard scenes** | Each of the 12 route towns has its own drawn scene (copper hill with a mine head, bramble creek, Silver Lake with a sailboat, Cedar Falls, pine woods, a river bend, maples and a crossing gate, sunflowers, a harbour lighthouse, Lantern Bay at dusk, a mountain pass with an eagle, a prairie farm). Collected postcards show the scene; the routes page shows "Next stop" with the destination's scene. |
| **Endgame: the County Line** | A county map with Larkspur in the middle. Each fully restored county town gets its railway link drawn in. Linking all eight (160 deliveries) restores Larkspur County, with a one-off grand prize (scaled: 1,500 coins, 80 energy, a golden level 7 part). Levels after 50 already give a chest each. With county orders at a few a day, this is weeks to months of late goals. |

### How it was checked

| Test | Result |
|---|---|
| `tools/tests/p3-economy-clutter.test.js` (level 57 save) | Energy prices 130 → 2,150 over eight buys; route legs 10,500 / 17,000 / 27,500 at 431 coins an hour, the same for later runs; debris cleared at 0 energy; five quick merges by real drag leave **one** counter reading "Combo ×5" and no rising labels; with a tight yard, three level 8 tools went on the shelf and the golden part stayed; when a card wanted one, one came down; the shed showed "Take out an engine, 2 on the shelf" and the button worked. No page errors. |
| `tools/tests/p3-town-board.test.js` | Board lists 10 rows with the 3 ready ones first; the dot shows; each row's button opens its page (contracts, progress, till, today, festival, crossword), each with a way back; the till page's back button returns to the board; stage 1 layer and foreground present; light graphics toggles on and off and removes the part shadows. No page errors. |
| `tools/tests/p3-daily-crossword.test.js` | 14 days of puzzles all have 5 words of 6 letters or fewer on a grid of at most 7 by 7; opened from the board; typed every word with the keyboard; solved, streak 1, prize paid; the weekly state unchanged; the next day gives a fresh puzzle and keeps the streak; a damaged save is cleaned. No page errors. |
| `tools/tests/p3-content.test.js` | A county delivery through `deliverCounty` moves Millbrook to stage 1 with its prize; delivering every town to stage 5 fires the finale exactly once; the page shows 8 towns and 8 drawn links; the board row reads "Larkspur County is whole again"; 12 distinct postcard scenes, shown only once collected; a damaged county save is cleaned. No page errors. |
| `tools/tests/p3-events.test.js` | Above. |
| All earlier tests (P0, P1 ×3, P2 ×2) | All pass with no page errors. |

Screenshots: `docs/evidence/v3/round3/`.

### Still open after this round

- **Nothing in this round was measured with the playthrough program or with players.** The economy change in particular needs a run to show whether sessions still end almost only on energy.
- **Light graphics needs a real older phone.** The headless test shows no frame problem on either build, so the trigger thresholds are untested on hardware.
- **The Town Board is one screen over unchanged systems.** Fewer systems would need a design decision and save migration.
- **New reward values are first guesses:** county stages, the grand prize, the daily mini prize, route hours. They need tuning from play data.
- **Art:** the county towns and postcards are simple vector drawings in the game's palette, not painted art like the buildings. They are placeholders an artist could replace one for one.
- The loudness was measured offline, not by ear on a phone speaker.


## 20. Small fixes after round 3

After the third round, the owner asked what was still open from the assessment, then approved three small fixes. **The scores in section 12 still rate the game as I played it.**

| # | Problem | Change | Check |
|---|---|---|---|
| **Q12** | Timers trusted the device clock. Moving the clock back left the next train a day or more away ("Next train · 1d 8h"). | Each timer is capped at the longest it can really be: next train 90 s, a train at the platform 7.5 min, a rush request 3 min, the Workbench cooldown 8 min, a contract its own 6–18 hours, an event 10 min. A welcome offer or save time in the future is pulled back to now. The cap runs on start, on return to the game and every second, so a clock change mid-game is also caught. Normal timers are untouched. | `tools/tests/p4-small-fixes.test.js` moves a fake clock back 34 hours, both mid-game and across a restart. The train read 1:29 (89 s), the Workbench 8 min and the contract 6 h, and the save time was no longer in the future. A normal 45 s train timer stayed at 45 s. |
| **R16** | The menu was one flat list of 14–20 rows, with settings mixed in with places in the game. | Four groups with headings: **Your town** (workshop, market, decorations, Express, museum, album), **Help** (how to play, earn and grow, about and privacy, ad privacy), **Settings** (sound, music, larger text, light graphics, line symbols, reminders, vibration, crash reports), **Your save** (save now, new game). Settings rows are a little more compact, still at least 44 px tall. Each group is labelled for screen readers. Button ids and behaviour are unchanged. | The same test reads the menu in order with its headings and toggles a setting. Screenshot checked. |
| **R12** | On a 320 px wide phone the whole street is squeezed into a strip about 60 px tall, so building names drew at about 4–5 px. They cannot all be enlarged without running into each other. | When names would draw under 9 px, they hide, **except the building being worked on**, which is drawn at a readable size (13 px measured). A tap on any building still opens its page with its name. The full town view keeps every label. Larger screens are unchanged. | At 320×568: only the ordered building's label shows, at 13 px. At 390×844: all 8 labels show at 15 px with no overlaps. |

All 12 browser tests pass with no page errors.

Seen but not changed: at 320 px the "Ready" tab on an order card touches the top of the card's title, and the 3 px line-box overlap between card titles and subtitles is not visible. Neither needs a change now.

### Still open from the assessment

- **R1** (needs the owner's accounts): the RevenueCat key, AdMob unit and app ids, `npm run sync` on a Mac, and optionally a Sentry key and signing team. `npm run check` lists 4 items to fix and 2 to check.
- **R2:** the real-device checklist.
- **R17:** done in section 21.
- **R9, the rest:** done in section 22.
- **R10 and R13, the rest:** done in section 22.
- **Measurements:** a playthrough-program run on the current build (session endings, free yard cells at level 24) and play data for the new rewards.


## 21. Smoother frames on slow phones (R17)

The owner approved the R17 work after the small fixes. **The scores in section 12 still rate the game as I played it.** Everything here was measured in headless Chromium at a 4× CPU slowdown. That is a rough stand-in for an older phone, and it does not capture GPU paint cost, so a real older phone is still the check that matters.

### What I found first

- **The yard already redrew only the cells that changed.** R17 assumed it redrew all of them. Each cell keeps a signature of what it shows and is skipped when that is unchanged, and the order strip is only swapped in when its content changed. So the recommended fix was already in place, and the cost was elsewhere.
- **The first tap of a session started the sound,** and starting it built a 1.4-second stereo reverb sample by sample inside the tap (about 134,000 `Math.pow` calls). That produced the worst frame of every run, 150–280 ms.
- **Every redraw forced a full page layout** to check whether the top bar overflowed (`fitBar`, 3.5 ms a tap at 4×), and recomputed two red-dot checks that walk every goal system (2.5 ms).
- **The biggest cost was between taps:** 115 animations ran at once (28 twinkling stars, 24 snowflakes, 8 bobbing till coins, 8 upgrade arrows, walkers, clouds and the yard's own). Most are SVG, which the browser repaints on the main thread. The trace showed style, paint and layer updates taking about 13–14 ms of every 16.7 ms frame at 4× even with no input, so any tap pushed a frame over. With every animation switched off, the 95th-percentile frame during taps fell to 16.8 ms.
- **The town additions of rounds 2 and 3 had made this worse** than the build I first assessed (table below, "before this work").

### Changes

| Change | Detail |
|---|---|
| Sound starts without stalling the tap | The reverb is built in two short tasks after the tap, with cheaper maths (a cube times a small correction in place of `Math.pow(x, 3.2)`). The room is silent for those few milliseconds. Loudness re-measured: −15.8 LUFS by day, unchanged. |
| `fitBar` measures only when needed | It runs only when the top bar's text, the screen width or the page's size classes change. |
| Red dots refresh at most every 0.7 s | The "What's next" and Town Board dots are cached for 0.7 s instead of recomputed on every tap. |
| Fewer animations, same look | Stars twinkle in 4 groups of 7 (4 animations instead of 28). Snow falls in 3 layers of 8 flakes, each flake drawn twice one loop apart so the fall is seamless (3 instead of 24). Till coins and upgrade arrows each bob as one group (2 instead of up to 16). Running animations at the level 57 save: **115 → 51**. Reduced motion still hides the snow and stills the rest. |
| Light graphics also checks during play | The automatic check from section 19 now also samples frames during the first three tap bursts of a session, not only while idle, and turns Light graphics on if they run slow. |
| Tried and removed | Pausing the town's animations while the player taps (Light graphics only). Pausing and resuming every animation cost a full style pass of its own: worst frames rose to 116–183 ms. Removed. |

### Measurements

`tools/perf-taps.js`: the level 57 save, 30 taps 120 ms apart, 500 frames, 4× CPU slowdown. The three builds were run interleaved, 6 runs each; medians across runs:

| Build | 95th % frame | 99th % frame | Frames over 50 ms | Worst frame | Script per redraw |
|---|---|---|---|---|---|
| The build I assessed | 33.4 ms | 50 ms | 3 (range 1–5) | 150 ms | 11.5 ms |
| Before this work (after rounds 2 and 3) | 33.4 ms | 50 ms | 3.5 (2–6) | 167 ms | 13.6 ms |
| **Now** | **33.3 ms** | **33.4 ms** | **1.5 (1–3)** | **83 ms** | **9.9 ms** |

An earlier set of 6 interleaved runs, before the coins and arrows were grouped, gave the same picture with more spread: the build before this work at p95 50 ms and 10 frames over 50 ms, against 33.4 ms and 3.5 now.

- **Visible jank roughly halved:** fewer frames over 50 ms, the worst frame about half as long, and the 99th percentile down to two frames (33.4 ms).
- **The 95th percentile did not move.** Frames come in steps of 16.7 ms, and the frame right after a tap still takes two steps at 4×. R17's target of "p95 under 33 ms" is just missed on this measure (33.3 ms).
- **These numbers are not comparable with section 9's p95 of 55 ms.** That was a level 20 save that is no longer kept, on a different day; on the level 57 save the original build measures 33.4 ms. Compare within the table only.
- Runs vary a lot: single runs ranged from 1 to 34 frames over 50 ms on the same build, which is why the table uses medians of interleaved runs.

All 12 browser tests pass with no page errors. The town was checked by screenshot (coins, arrows and snow in place), and a tap on a coin still collects the till.

### Still open

- A real older phone. Headless rendering leaves out GPU paint cost, and the Light graphics thresholds are untested on hardware.
- Getting the frame after a tap into a single 16.7 ms step at 4× would need the rest of the order strip and the info panel built only when their inputs change, or the town's SVG decorations moved to layers the compositor can animate without repainting. Both are larger changes.


## 22. Fourth round: fewer reward systems, a deeper town, street sounds and coins in energy (R9, R10, R13, R7)

The owner asked for the rest of R9, R10, R13 and R7 after section 21. **The scores in section 12 still rate the game as I played it.** Nothing here was measured with players or with the playthrough program.

### 1. Coin prizes measured in energy (R7, point 3)

**What I found first.** Coin prizes already grew with the level (section 17). At level 57 the smallest coin slice on the wheel (190 coins) was already worth more than one 40-energy buy at the day's opening price (170 coins). So the prizes were not flat. What was missing was any sign of what a prize was worth.

| Change | Detail |
|---|---|
| **Coin prizes say what they are worth** | The day's gift, the wheel and the level-up card add "(about N energy)", worked out from today's opening energy price. For example, at level 57 day 7 reads "990 coins (about 305 energy) and a level 7 part". |
| **A floor in energy** | Each gift day's coins and each wheel coin slice is worth at least a set amount of energy. Gift days: 20, 30, 40, 20 and 100 energy on the days with coins. Wheel: one buy for the small slice and three buys for the large one. The floors rarely matter after level 15. Before that they lift the wheel's coin slices, for example from 35 to 50 and from 100 to 150 coins at level 5. |

### 2. Fewer reward systems (R9)

| Before | Now |
|---|---|
| A free spin of the lucky wheel every day from level 5, plus one more for an ad | **One spin with the day 7 gift**, plus one more for an ad that day. The Today page shows the wheel only when a spin is waiting. |
| Daily gifts of 20 coins, 20 energy, 40 coins, a level 3 part, 60 coins and 20 energy, a level 4 part, then 150 coins and a level 5 part (before level scaling) | Days 1–6 are bigger: 30 coins, 25 energy, 50 coins, a level 3 part with 10 energy, 80 coins and 20 energy, a level 4 part with 40 coins. Day 7 stays the same and adds the wheel spin. |
| The town bank (vault and ledgers) as a section of the till page | **Till upgrades**: "Till size" and "Takings". The rules and saves are unchanged. The bank was already part of the till page, so this was mostly a rename. |
| Daily tasks and weekly challenges on a "Tasks" tab; the festival on its own page | **One page, This week.** It shows the festival track and its next prize, today's tasks, this week's challenges and the prize list, plus a "Collect all" button for ready prizes. Every task and challenge now also earns festival tickets: 10 for a task, 25 for a challenge, 50 for the weekly chest (the daily chest already gave 20). The ticket button, the task button and the board all open this page. |
| Seasonal fair stall orders only on the fair's page | **A stall card on the order strip**: one order at a time, with a ready one first. "Give" delivers it without opening a page. Tapping the card's title opens the fair. |
| Daily and weekly crosswords as two rows | One **Crosswords** row, with Daily and Weekly tabs on the puzzle page. |
| Town Board: 12 rows (gift, tasks, week, wheel, festival, fair, contracts, two crosswords, county, achievements, till and bank, parcels) | **7 rows, 8 during a fair**: daily gift, This week, seasonal fair, contracts, crosswords, county towns, achievements, town till. The parcels row only explained parcels; that explanation stays on the help page. |
| Today page: fair, weekly crossword, festival and contracts cards, the notice, the wheel and the gift | **At most 3 sections**: the wheel (only when a spin is waiting), the daily gift and the town notice. |

**Saves.** No system lost its save state. An old save whose daily spin was not used today keeps that spin once. Everything else carries over as it was.

**What this costs the player.** The week now gives fewer free prizes. At level 30, six daily spins were worth roughly 350 coins, 11 energy and a few parts, parcels and helpers. The bigger gift days return about 180 coins and 24 energy. The parts and helpers from those six spins are gone. That is the trade R9 asked for: fewer systems, with more weight in each. But it is a cut, and play data should show whether players miss the daily spin. If they do, the next step is to add a part to day 2 rather than bring the daily spin back.

**The extra tickets.** Tasks and challenges add at most about 450 tickets a week. From level 25 the ten-prize track needs 6,000 tickets, so this is a nudge, not a shortcut.

### 3. A deeper town (R10)

| Change | Detail |
|---|---|
| **Parallax** | The backdrop (hills, sea, sky art) and the foreground (grass, flowers, fences) are now separate layers. Panning the full town view moves the backdrop more slowly than the buildings and the foreground a little faster. At the ends of a street the backdrop sits about 87 px from the middle, and the foreground about 45 px the other way. Moving between streets parts the layers the same way. Off under reduced motion. |
| **Bigger decorations** | Decorations are drawn 1.5 times as large, standing on the ground with a soft shadow. Wide ones stop at 66 units so they do not cover a doorway. At 390 px wide: bench 41×34 → 61×50 px, mailbox 24×41 → 36×61, statue 36×65 → 54×97, wagon 67×41 → 79×48. |
| **Decorations change the skyline** | Each placed decoration also puts a tree behind its gap between buildings, so a decorated street gets a row of treetops above the roofs. The trees follow the season: blossom in spring, deep green in summer, russet in autumn, bare branches with snow in winter. The fountain and statue get a tall poplar. The flagpole flies a large flag above the rooftops in the street's colour. |

**Frame cost.** My first version moved the layers inside the street's SVG. Panning at a 4× CPU slowdown then lost a fifth of its frames: 272–296 frames in 6 s instead of about 355, and the 95th-percentile frame went from 16.8 to 33.4 ms. The final version puts the backdrop and foreground in their own composited layers. On the same test it matches the old build: 346–355 frames, 95th percentile 16.7–16.8 ms. Yard tap bursts (`tools/perf-taps.js`, three interleaved runs each) were unchanged too: 95th percentile 33.3 ms on both builds, and 1–2 frames over 50 ms on the new build against 3–5 on the old.

### 4. Sounds for each street (R13)

All sounds are made live, like the old birdsong, so no audio files were added. They follow the street on screen. A new street's sounds start within 1.5 s of arriving.

| Street | By day | At night |
|---|---|---|
| Front Street | Birds, the station's two-note bell | Crickets |
| Fairground Row | Crowd murmur, the high striker's bell, a calliope toot | Crickets |
| Orchard Lane | Bees, a cowbell across the orchard, birds | Crickets |
| Harbor Row | Gulls, lapping water, a halyard ringing on a mast | Water and a foghorn (also at dusk) |
| Summit Road | Pigeons, hooves on the road, the town clock's four notes, birds | Crickets |
| Silver Lake | Water, oars, birds; a loon at dawn and dusk | A loon, water and crickets |

The far-off train whistle still plays now and then everywhere except the lake.

**Loudness** (`tools/measure-ambience.js`: 60 s of each street's ambience alone, through the game's audio chain). The old ambience was −38.8 LUFS by day and −43.7 at night on every street. The new streets measure −37.7 to −46.3 by day and −40.4 to −44.5 at night, with true peaks of −24 dBFS or lower. That is quieter than any music or effect. The whole mix, measured with `tools/measure-loudness.js` as before, is unchanged: −15.8 LUFS by day and −15.6 in the evening.

### How it was checked

| Test | Result |
|---|---|
| `tools/tests/p5-rewards.test.js` (level 57 save) | An old save keeps today's unused spin, and spinning uses it up. Day 7 brings a spin, says so, and shows the coins' energy worth; day 1 brings none. The Today page has 3 sections, the wheel first. The Town Board has 7 rows, and the folded rows are gone. This week shows Today, This week and Festival prizes, with a way back. A task gave 12 tickets and a challenge 30 (with the balloons chapter's +20%). The festival button and the old task button both open This week. Collect all took 3 prizes. The till page says Till upgrades, Till size and Takings. Crossword tabs switch both ways. A second run, with the clock set to 20 December (Winter Lights), showed the stall card as ready; Give delivered it for 28 ribbons, and the board had 8 rows. No page errors. |
| `tools/tests/p5-town.test.js` | Decoration sizes are as above, with the skyline layer, flag and season changes. Panning gives opposite offsets for the backdrop and foreground, with none in the street strip. The slide animations run on both layers. The six streets' day ambiences are all different, and the harbor and lake nights differ from crickets. A new street's sounds start within 1.5 s. No page errors. |
| All earlier tests (P0 to P4) | All pass with no page errors. The crossword test was pointed at the new Crosswords row. |

Evidence is in `docs/evidence/v3/round4/`:
- screenshots: This week, Today, the Town Board, the till page, the fair stall card, the decorated street and the town view in summer;
- `ambience-per-street.jsonl`;
- `town-pan-frames.txt`;
- `yard-taps-frames.txt`.

### Still open

- **Nothing here was played by real players.** The smaller weekly prize total, the extra tickets and the energy floors are first guesses that need play data.
- **R9 could go further.** Contracts and county towns are still their own systems. Achievements could join the weekly track. Each step needs the owner's decision.
- **Art.** The skyline trees and flags are simple vector shapes in the game's palette, not painted art like the buildings. An artist could replace them one for one.
- **Sound by ear.** The street sounds were measured offline, not heard on a phone speaker. The bees and the foghorn in particular need listening to.
- **R1 and R2** are unchanged from section 20. The bot rerun is done in section 23.


## 23. Bot rerun after the fourth round: current build against the round 2 build

After section 22 the owner asked for the playthrough program (section 18) to be run again, so that the rounds 3 and 4 changes are measured and not just described. **The scores in section 12 still rate the game as I played it.** These are bot runs, not players.

### How the runs were made

- **Two runs from fresh saves to level 57, with the same driver and settings:**
  - **Run E** played the current build (commit 995eb01).
  - **Run F** played the round 2 build (commit 94caccd), which is the build run D played in section 18.
- **Driver changes since run D.** The driver now collects every reward that shows a red dot. On the current build it does this through the Town Board, opening each ready row and pressing its Collect buttons. On the round 2 build it uses the old sheets. Without this, the current build's reward changes would go unmeasured. Run F is the fair comparison for run E. Run D is listed only for reference, because it used the older driver.
- **A driver bug fixed mid-run.** Up to day 10 of run E, the driver clicked "Seasonal fair" rows below the fold by screen position, and those clicks did nothing (159 of run E's 163 fair "collects" are from days 0–10). Real prizes were not taken, so this did not change the game state. The driver now scrolls each button into view and checks that the click changed something. Both runs were resumed from their saved state at the same point. After the fix, the driver logged one click that changed nothing in either run.
- **Run length.** Each run took about 5 hours of real time, in 2-hour pieces resumed from saved state.
- **Errors.** No game errors in either run. The only lines in `errors.jsonl` are the driver being stopped at each 2-hour limit.

Evidence: `docs/evidence/v3/paired-runs-2/` holds both runs' logs, four screenshots each (L22, L41, L50, L57), the driver (`bot/bot.js`), the analysis script (`bot/analyze.py`) and its output (`analysis.json`).

### Pacing: three days faster to level 57

| Level reached on day | 10 | 15 | 20 | 24 | 30 | 35 | 40 | 45 | 50 | 56 | 57 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **E, current build** | 1 | 2 | **4** | 7 | **10** | 18 | **28** | **37** | **45** | **55** | **57** |
| F, round 2 build | 1 | 3 | 5 | 7 | 11 | 19 | 29 | 38 | 47 | 58 | 60 |
| D, round 2 build, old driver | 1 | 3 | 5 | 8 | 12 | 19 | 29 | 40 | 47 | 58 | 60 |

Days per level for E (F in brackets):
- L20–30: 0.6 (0.6)
- L30–40: 1.8 (1.8)
- L40–50: 1.7 (1.8)
- L50–56: 1.67 (1.83)

Run E reached level 57 on day 57, against day 60 for both round 2 runs. Most of the gain came after level 40. **The slowest stretch is still L35–40, at 2 days a level in all three runs.**

### Where the gain came from: cheaper repeat energy buys

| | E, current | F, round 2 |
|---|---|---|
| 40-energy buys | **334** | 258 |
| Median price, L20–39 | **185** | 245 |
| Median price, L40–57 | **405** | 515 |
| Coins spent on energy, whole run | 218k | 211k |

Round 3 changed the daily price rise for energy from double to half again per buy (section 19). The driver buys while a batch costs under a third of its coins, up to six batches each time it runs out. For about the same coins it bought **76 more batches, about 3,000 more energy**, and that energy accounts for the three days.

### Session endings, coins and board space

| | E, current | F, round 2 |
|---|---|---|
| Sessions ending on energy, L1–19 | 100% | 100% |
| Sessions ending on energy, L20–39 | **88%** | 81% |
| Sessions ending on energy, L40–57 | 98% | 98% |
| Median coins at session end, L20–39 | 5.3k | 5.3k |
| Median coins at session end, L40–57 | 15.1k | 14.8k |
| Free cells at level 24 | **17** | 10 |
| Median free cells at session end, L40–57 | **11** | 8 |
| Items sold to make room | **4** | 55 |
| Waits with no useful move | **100** | 165 |
| Upgrades bought | 117 | 134 |

What this shows:

- **Energy, not timers, ends more sessions in L20–39.** Fewer sessions stall waiting for a timer or for coins. That was the aim of the round 2 and round 3 pacing work.
- **The board is less cluttered late.** The late-game clutter work (R15) shows here. The driver had to sell items to make room only 4 times, against 55. It also waited with nothing useful to do 100 times, against 165.
- **Coins still pile up late in both builds.** A median 15k coins at the end of a late session is 30 or more opening energy buys. The driver stops buying because of its price rule, not because it runs out of coins. A real player who buys less often will see even larger balances.
- **Fewer upgrades.** The current build bought 17 fewer upgrades. Its coins went into energy instead.

### Rewards collected (current build only)

Over 57 days the driver collected from these Town Board rows:
- **Daily gift:** 67
- **This week** (tasks, challenges and festival prizes): 530
- **Town till:** 228
- **Seasonal fair:** 4 real prizes after the click fix

The round 2 build's sheets do not label their prizes the same way, so the two runs can't be compared row by row.

### What this suggests

These need the owner's judgement and data from real players. I have not changed the game for them.

1. **L35–40 is the slowest stretch, at 2 days a level in every run.** If launch data shows players leaving there, lower the XP needed for L35–40 by about 10%, or add one more yard action that unlocks around L35.
2. **Late coins are still worth less than they could be.** Done in section 24, which also corrects this finding: the driver never used the existing coin sinks, so part of the pile came from the driver.
3. **Energy remains the late-game gate:** 98% of L40–57 sessions end on it. That is normal for the genre and is where the shop earns its money. The cheaper repeat price already gives a steady player about 5% faster progress without an extra purchase.


## 24. A late-game coin sink: gold leaf for decorations

After section 23 the owner asked for two things:
- give late-game coins somewhere to go, for example decorations costing 5,000–20,000 coins;
- keep energy as the late-game limit.

**The scores in section 12 still rate the game as I played it.**

### What I found first

- **Decorations already cost that much, but they stopped being a sink.** Their prices grew with the level: about 3,400–20,400 coins at level 24 and 6,700–40,200 at level 57. But from level 21, every level-up puts a free decoration on a finished street, cheapest kinds first. By the late game, the 42 spots (7 on each of 6 streets) fill up without the player paying anything. Buying a pricier one gives the same +5%, so nothing asked for coins.
- **The bot overstated the pile of coins.** Section 23 said late coins pile up in both builds. The driver never opens the Decorate page and never gilds a building or fills a museum exhibit; it only upgrades crates and buys energy. Part of that pile is the driver, not the game. A real player has more places to spend.
- **Nothing pointed a player at decorations.** The What's next list suggests a crate upgrade once coins reach three times its price, but no decoration.

### What changed

| Change | Detail |
|---|---|
| **Gold leaf for decorations** | From level 38 (with golden buildings), any decoration that stands, bought or free, can be gilded for its own price: 5,000 coins for a park bench up to 20,000 for the lantern statue, 15,000 for a fair prize. A gilded decoration glows gold in the town and counts twice for its street: +10% instead of +5%. The gold belongs to the spot: swapping the decoration keeps it, and clearing the spot keeps it for the next one. |
| **Decoration prices stop rising at level 40** | The list was re-priced so that from level 40 it runs 5,000, 6,000, 7,000, 8,000, 9,000, 10,500, 12,000, 14,000, 17,000 and 20,000 coins, and stays there. Before level 40 prices are lower, as before: 3,400–13,600 at level 24. |
| **What's next suggests it** | Once a decoration or gold leaf costs at most half the coins in hand, the list adds "Decorate Fairground Row: a horse and wagon for 17,000 coins …" (an empty spot first, the best item that fits) or "Gild the park bench on Front Street: for 5,000 coins …". It never adds a red dot. Go opens that spot. |
| **Texts** | The Decorate page shows how many spots are gilded and the street's total bonus. The town view's summary counts gilded spots. The golden-buildings unlock card and the Earn page mention gold leaf. `START-HERE.md` gives the new prices. |

**How much it can take.** Gilding every one of the 42 spots costs about 350,000 to 450,000 coins, depending on the mix of kinds (the free decorations lean to the cheaper ones). That is about twice what the bot spent on energy from level 40 to level 57 (192,000 coins). Swapping a free bench for a statue costs up to 20,000 coins more.

**What it gives back.** Mostly looks. At the level 57 test save, Front Street earns 42 coins an hour, so +5% is about 2 coins an hour. With upgraded and gilded buildings a street earns more, but gold leaf never pays for itself quickly. That is intended: it turns spare coins into a visibly richer town without turning them into progress.

### Energy stays the limit

Nothing in this change gives or costs energy, XP or parts. The energy price still rises by half with each buy in a day (130, 190, 280 and 420 coins for the first four buys at level 57 in the test save), and a test checks that buying and gilding decorations leaves energy and the energy price unchanged.

### Checks

| Check | Result |
|---|---|
| New test `tools/tests/p5-decor.test.js` | Passes: prices at levels 24, 40 and 57; a bench and its gold leaf at 5,000 each; a gilded decoration counts twice; the town draws it; swapping and clearing keep the gold; a won fair decoration is still placed free; no gold leaf before level 38; What's next picks an empty spot first, then gold leaf, and never more than half the coins; Go opens the spot; the energy price is unchanged; gold leaf survives a reload; old saves get an empty record; no page errors. |
| All 14 earlier tests | Pass, with no page errors. |
| Town view panned for 6 s at a 4× CPU slowdown, 7 decorations | With the final, lighter gold filter, 298–348 frames without gold and 315–346 with all seven gilded (6 interleaved pairs each). No measurable cost. A first, heavier filter was replaced after two slow runs. |

Evidence: `docs/evidence/v3/v3/round5/` (the Decorate page with gold leaf, a gilded flagpole in the town, and the frame counts).

### Still open

- **Real players.** Whether players want gold leaf, and whether 5,000–20,000 coins feels right next to golden buildings, needs TestFlight data.
- **Golden-building prices in `START-HERE.md`:** corrected after this section. The guide quoted 20,000 to 52,000 coins each, the base price before level scaling; it now gives measured prices at levels 40 and 57 for golden buildings, museum exhibits, route legs, liveries, Express stages, decorations and till upgrades, and the till's daily takings for a fully upgraded town (about 30,000 coins, 48,000 with every building gilded). The prices themselves are unchanged.
- **Store images:** retaken from the current build after this section, and the Google Play feature graphic (1024 × 500) added at `store-assets/google-play-feature-graphic.png`. Two one-time intro cards (the Workbench tip and the first street chapter) were turned off in the capture tool's starting town, and a dotted title underline that touched the line below it on Express, route and chapter cards was given 2 px more room.


## Appendix A: evidence and how to reproduce

All under `docs/evidence/v3/`:

| File | What it is |
|---|---|
| `playthrough-log.md` | The full running log with [OBS]/[SRC]/[MEASURED] tags, including the corrections I made as I learned more |
| `hand/01…27-*.jpg` | Hand-play screenshots: title, first screen, tutorial, first merge, weak stage 1, Water Tower reveal, Tidy under Next, menu, market, album, What's next, gift, wheel (50 of 3,628), crossword, building upgrades, town view, symbols and big text, Clear N, 320 px, iPad, Today at L24, Winter Lights, lamp lit, L24 yard, workshop |
| `run-a/levels/L02…L57.jpg` | Run A (fresh save): the screen at each level-up |
| `run-a/levels.jsonl` | Per level: sim day, clock, coins, energy, taps, merges, wait minutes, builds |
| `run-a/sessions.jsonl` | Every play session and why it ended (213 across both runs) |
| `run-a/overlays.jsonl` | The text of every dialog, scene, reveal and sheet seen |
| `run-a/claims.jsonl`, `spend.jsonl` | Every Build/Load/Give/Deliver, and every coin spend (upgrades, 40-energy buys) |
| `run-a/errors.jsonl` | Captured page and console errors. There are none from the game; the entries are the player program's own, at shutdown |
| `run-b/*` | The same, for my hand save from L10 to L24 |
| `audio-spectrogram.png` | The recorded game audio with loudness measurement |
| `contact-buildings.png`, `contact-faces.png` | All restored buildings and all character portraits |
| `tools/bot.js` | The player program: reads only what is on screen, acts only by taps and drags |
| `tools/server.js`, `tools/audiohook.js` | The hand-play control harness and the audio recorder |

**To reproduce run A:**

1. Serve `larkspur/www` locally.
2. Run:
   ```
   PROFILE=<empty dir> OUT=<out dir> TARGET=56 node tools/bot.js
   ```
   with Playwright installed.

The program saves its simulated clock to `OUT/state.json` and resumes from it.

## Appendix B: what was not tested

- **Levels 58 and beyond.** The run stopped by design at L57 (day 112).
- **Native features:** in-app purchases, restore, rewarded ads, notifications, iCloud save, haptics.
- **Listening to the audio.** It was measured, not heard.
- **Not played by the program:**
  - fires (never triggered by L57);
  - lightning rods (no rods fitted on purpose);
  - seasonal stall orders (played only by hand, briefly, at L24);
  - contracts (Easy/Fair/Bold read by hand, none taken);
  - decorations, the museum and golden buildings.
- **Device performance.** Frames were measured in desktop Chromium with CPU throttling, not on phones.


