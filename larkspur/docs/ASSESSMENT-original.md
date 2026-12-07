# Larkspur Junction: playthrough, quality assessment and improvement strategy

*An independent evaluation of the build in `larkspur-1-game-and-docs.zip` (web build `www/index.html`), together with the store assets in zips 2 to 5. The game was not modified at any point.*

## Summary

- **The verdict.** Larkspur Junction is a technically solid, warm and honest merge-2 restoration game. Its first two hours are excellent. After that, the game runs short on reasons to keep playing well before its level cap.
- **The town finishes too early.** In my playthrough all 40 buildings were restored by **level 20, on in-game day 4**. The Evening Express then carried the game to **level 47 (day 13)**, and the mayor title arrived at **level 50 (day 14.4)**. Levels 51 to 58 were county orders, freight trains and a "mayor's chest" holding one level 5 part per level. There was no new story, building or unlock.
- **Coins are irrelevant.** The player held 14k coins at level 20 and peaked at about 89k at level 57, while building stages cost 25 to 255 coins.
- **Bugs.** I found one silent but high-severity onboarding bug (B1). Not tapping "Got it" at the end of the tutorial leaves 17 systems switched off. There was also a building-tap bug (B2) and a set of undersized touch targets (B5).
- **Stability.** There were zero JavaScript errors in 94,646 real inputs.
- **Overall score: 55 / 100** (weighted; music not scored). **Personal enjoyment: 6 / 10.** **Potential after the P0 to P2 roadmap plus a deeper restoration arc: about 68 to 70 / 100.**
- **Release stage: beta.** It is stable and complete enough to ship. In presentation, audio, economy and content depth it is not yet competitive with the category leaders.

## How to read this report

Every finding is tagged with its source:

| Tag | Meaning |
|---|---|
| **[Observed]** | Seen directly while playing in a real browser, through real taps and drags on the game's own UI |
| **[Verified]** | A specific test I ran to confirm or reproduce something (QA tests, save/reload, bug repro) |
| **[Code]** | Found by reading the source; not seen in play |
| **[Assumption]** | Untested and inferred; it may be wrong |
| **[Opinion]** | Subjective design judgement |
| **[Market]** | A market or category prediction, not data |

The report follows the 16 requested sections. Evidence screenshots are in [`evidence/`](evidence/), and run data is in [`data/`](data/).

## Method and limitations

**What I actually did [Observed].**
1. I loaded the shipped web build (`www/index.html`) in Chromium at **390×844** (iPhone 14-class) with touch and mobile emulation.
2. I played the opening by hand: the title, intro, tutorial, guide and first gifts. I also toured every menu at level 12 and at levels 39 and 56.
3. For the long playthrough I wrote an **automated player** that started from a **fresh save** and **only acted through the game's own input**. It tapped and dragged yard cells with pointer events and clicked the real on-screen buttons: Build, Deliver, Load, Collect, Sell, Spin, Claim, Next and the menu items. It read the game state to *decide* what to do, the way a player reads the screen, but it never wrote to it.
   - No developer shortcuts, cheats, debug flags, save edits, purchases or ads.
   - It spent coins the way a player would: workshop upgrades, a few spruce-ups, the museum and coin-bought energy when the tank ran dry.
4. **Time was simulated with a virtual clock.** Each action took 1.2 s of game time, roughly a brisk human pace.
   - When energy ran out, the player "put the phone down" until the tank refilled (at most 3 hours).
   - It never played between 23:00 and 07:00.
   - The game saw real elapsed time throughout: energy regeneration, the till, timers, daily resets, the weekly festival and the Winter Lights season (which starts December 18; the run started on December 7 at 08:00).
5. In parallel I ran targeted QA tests on saved states: reproductions, save/reload, sell/undo, viewport sizes and tap-target measurements.

**Coverage.** The run went from a fresh save to **level 58** (see the running log). That covered every level unlock up to "mayor of Larkspur" at level 50, all 8 Express cars, one weekly Express route and most of the Winter Lights seasonal fair (6 of 8 prizes).

**Limitations (please weigh these).**
- **An automated player is not a person.** It doesn't get bored, misread a card, or stop because the music grates. The engagement, retention and enjoyment sections combine **what happened in the run** with **my own judgement** from the hand-played sessions and the screenshots. They are marked [Opinion].
- **Its play was efficient but not optimal.** It is probably faster than a casual player and slower than an expert. Treat its timings as an **engaged, daily, roughly 1.5-hours-a-day player**: 90,000 actions at 1.2 s is about 30 hours over 20 in-game days. A casual player would take longer in calendar time [Assumption].
- **Yard behaviour after level 50.** From level 50 the automated player spent many taps spawning parts it then sold, because the yard was packed with level 8 parts held for county orders (3,045 sells in levels 51 to 56). Some of that is the player's heuristic, not the game. I flag it as a signal of late-game yard congestion, not as evidence of how people play.
- **Not tested:**
  - Real iOS and Android devices.
  - Native-only features: purchases (RevenueCat), ads (AdMob), notifications, iCloud and Android backup, haptics and Sentry.
  - **Listening to the audio.** I confirmed the audio engine starts and plays the day song, but I could not hear it, so music and sound are assessed from the code only.
  - Storms with damage. Only one storm occurred in 20 in-game days, the gentle first one.
  - Christmas and New Year beyond December 27.
  - The second and later weekly Express routes.
- **Spruce-ups were under-tested by the run.** The automated player put its coins into workshop upgrades and bought only 2 spruce-ups. I looked at the spruce track by hand at level 12, not over a whole playthrough.
- **Store assets** (screenshots, icons, video and website) were reviewed as files.

## 1. Running playthrough log

Times are in-game. "Day" means days since the first launch (December 7 at 08:00). Act counts are cumulative real inputs.

| When | Level | Log entry |
|---|---|---|
| 0:00 | 1 | **[Observed, by hand]** The title screen: a painted sunset junction, "Tap to play". The art is lovely and looks like a commercial game. |
| 0:05 | 1 | Hattie Bell, three lines: "So you're the agent they sent to close us down…". A strong hook. |
| 0:10 | 1 | The tutorial has three steps with a pointing hand: tap the tool cabinet, merge two bolts, Build the Water Tower. It took about 4 s of input. The Water Tower's wrench was **already on the board**, so its order was complete before I had done anything (B7). |
| 0:15 | 1 | "Well done… Got it" footer card. Tapping it opened a **5-card picture guide on top of a daily-gift sheet** that had already opened (B3). **[Verified]** Without tapping Got it, the tutorial never finishes: 30 merges later there was still no Next button, no Tidy and no lucky merges (B1). |
| 0:24 | 2 | First restoration. The scaffolding comes down and confetti plays; the Water Tower is done. |
| 1:18 | 3 | Daily tasks unlocked. The Depot was restored and Gus arrived with a short scene. Each restoration brings back a townsperson. |
| 2:54 | 4 | Building upgrades ("spruce") unlocked. |
| 5:54 | 5 | Lucky wheel. Five buildings were restored in the first 6 minutes. **This is the best stretch of the game** [Opinion]. |
| ~10 min | 6 | Workshop (crate upgrades). |
| ~12 min | 6 | **Out of energy, so the first session ended.** It lasted about 12 minutes, reached level 6 and restored 6 buildings. A natural, satisfying stopping point. |
| day 0.1 to 0.4 | 7 to 10 | Rush orders (7), weekly festival (8), seasonal events (9) and the bank (10) followed, one new system per level. Coins went from 600 to 2,000. Restored: 12. |
| day 0.5 to 1 | 11 to 12 | Town events (crows, gold rush and others), Gus's night-shift bin and golden parts. **4.5k coins at level 12**, and the coins were starting to pile up. The Fair Gate needed two level 8 parts: the first "wall". |
| day 1 to 2 | 13 to 16 | Contracts (13), salvage crates (14), townsfolk stories (15) and storms (16). The stories are the best writing in the game. The storm "unlock" is shown on the same gold-star card as rewards. |
| day 2 to 3.3 | 17 to 19 | Town notice (17), master workshop (18) and weekly challenges (19). **The Town Hall scene at level 19**: "That's the evening express. And it's slowing down." A strong beat, but the Express does not appear until level 25. |
| **day 4.0** | **20** | **All 40 buildings restored.** Fires unlocked. Coins: 14k. The main restoration arc, the game's core promise, is finished on day 4 for this player. County orders switch on. |
| day 4 to 5.2 | 21 to 24 | A gap: county orders, trains and contracts. There was nothing new to build. Decorations at 24. **This is where I would expect the first real drop-off** [Opinion]. 195+ parts had been sold for room by level 23. |
| day 5.2 | 25 | **The Evening Express starts**, eight cars of three stages each. The locomotive was finished within level 25. Good mid-game hook. |
| day 6 to 9.5 | 26 to 40 | Pattern: each new car unlocks every 3 levels (tender 28, mail 31, baggage 34, dining 37, sleeping 40) and is **finished within 1 to 2 levels, then the player waits** for the next level gate. Museum at 35 (donate level 8 parts and coins for +XP). Coins swung between 10k and 34k. |
| day 10 to 12 | 41 to 46 | Grand festival (42), parlor car (43), luckier merges (44), county charters (45) and the observation car (46). The unlocks are multipliers, not things. **Winter Lights started on December 18 (day 11)**: Hattie's stall with three orders a day and ribbons toward 8 prizes. A welcome change of pace. |
| **day 13** | **47** | **The Evening Express is finished.** Ida, Cornelius and Hattie had three lines each in the same small dialogue card over the yard ([evidence/lv/L47.jpg](evidence/lv/L47.jpg)). The game's biggest milestone looks the same as every minor one. Express routes unlocked. |
| day 13 to 14 | 48 to 49 | Richer till (48). The **first storm of the whole run happened at level 49**, 33 levels after the "Storms" unlock card. |
| **day 14.4** | **50** | **"I name you Mayor of Larkspur Junction."** Three lines, again in the small dialogue card ([evidence/lv/L50.jpg](evidence/lv/L50.jpg)). The level-up card now reads "Every unlock is open. Each new level brings a mayor's chest." |
| day 15 to 18.4 | 51 to 56 | Every level-up card was identical: "+40 energy and +8x0 coins, plus a parcel. Your mayor's chest added a level 5 part." There were no scenes, unlocks or new orders, and coins peaked at 76k. One weekly route was completed (3 legs). Winter Lights reached 6 of 8 prizes. **Level 56 reached on day 18.4, after about 85,000 inputs and 94 sessions.** |
| day 18.4 to 21.0 | 57 to 58 | Beyond level 56: the same loop. Coins reached about 89k with nothing to spend them on except the museum. The run stopped at **level 58 on day 21.0** as planned, after **94,646 inputs and 106 sessions**. At level 57 the player donated to the museum (6 donations over the run), taking coins from 89k to 12k for a small XP bonus. Nothing new appeared between levels 51 and 58. |

**How engagement changed (my reading of the log) [Opinion].** It climbed steeply through level 10, held up well to level 19 on the strength of restorations and new townsfolk, and dropped at level 20 when the town was finished. The Express lifted it again at level 25, but the cars run on a "finish, then wait for the level gate" rhythm. The Express completion at 47 and the mayor at 50 are the last two beats. After level 50 the game is a pleasant but goal-less loop.


## 2. First impressions and onboarding

**Title screen [Observed].** "Tap to play" over the painted sunset junction, with the tagline "Merge parts. Rebuild a railway town." It is attractive, communicates genre and setting in one line, and loads almost instantly (about 200 ms to `load` from local files). One quirk [Code]: the title screen is skipped when `navigator.webdriver` is true, so automated store captures and tests never see it. That is harmless for players, but it means store screenshots and QA scripts can't show the real first frame.

**First 30 seconds [Observed].** Three lines from Hattie Bell ("So you're the agent they sent to close us down…"). This is a strong, specific hook: you were sent to close the town, and you decide to save it. Then the yard appears with a pointing hand on the yellow tool cabinet. Within 30 seconds the player has tapped a crate, merged two bolts into a wrench and pressed Build on the Water Tower. The scaffolding appears on the tower immediately.

**Tutorial [Observed].** Three steps (tap, merge, build), all learned by doing, with a pulsing hand and gold highlights. It took **about 4 seconds of input**. It is not padded and not text-heavy, and it teaches through play exactly as the brief asks.

Issues:
- **The "Got it" trap (B1).** Step 3's completion leaves a "Well done… Got it" footer card that must be tapped. Until it is, 17 systems stay switched off (combos, lucky merges, rush orders, events, Next, Tidy and more), with no indication. I reproduced this: 30 merges later at level 2, `tut` was still 3, with no Next button and no Tidy.
- **The first order is already complete (B7).** The Water Tower's wrench is pre-placed, so the Build button is green before the player has done anything.
- **Picture guide plus gift sheet together (B3).** Tapping "Got it" opens a 5-card picture guide (crates, coins, energy, yard full, your town) *on top of* the daily-gift sheet that has already opened. Five cards of rules right after a tutorial that worked by doing is the one place onboarding falls back on reading. Most of those cards could appear in context the first time they matter (yard full, first time out of energy).

**First five minutes [Observed, human-pace simulation at 1.2 s per action].** Level 2 at 0.4 min, level 3 at 1.3 min, level 4 at 2.9 min and level 5 at 5.9 min. The Water Tower, Depot, General Store, Lunch Counter and Schoolhouse were all restored within about 6 minutes, and five townsfolk returned with short scenes (Gus, Rosa, Pearl, Abel). Each level-up unlocked a feature: daily tasks (3), building upgrades (4), the lucky wheel (5), the workshop (6). Rosa's market opened with the General Store. The first session ended at about 12 minutes, at level 6 with 6 buildings restored, when energy ran out.

**When it becomes genuinely enjoyable [Opinion].** Almost immediately. The first restoration lands inside a minute, and buildings visibly come back on the street every 1 to 2 minutes for the whole first session. The early game is the strongest stretch of the product.

**Risk of confusion or overload [Observed + Opinion].**
- Information volume rises steeply after level 6: rush orders (7), festival (8), seasonal events (9), bank (10), events (11), night shift (12), contracts (13), salvage (14), stories (15), storms (16), town notice (17), master workshop (18), weekly challenges (19), fires (20). That is **one new system per level for 15 consecutive levels**, arriving roughly every 30 to 60 minutes of play during days 1 and 2. Each system is small and well explained, but by level 20 the gift sheet alone holds the seasonal fair, festival, contracts, town notice, wheel, daily gift, daily tasks and weekly challenges.
- Terminology overload: crates/cabinets/stands/carts/drums/boxes/jars/bins/sacks for generators, "till" vs "bank" vs "vault" vs "ledgers", "parcels" vs "salvage crates" vs "chests". A casual player will not keep these straight.
- Energy is introduced with a backup-energy mechanic ("+93" beside the counter) that is clever but not self-explanatory.

**Does onboarding teach through gameplay rather than instructions?** Yes for the core loop, which is excellent. Partly for everything after it: later systems arrive as cards with "Show me" links rather than as guided first uses.


## 3. Core gameplay and mechanics

**The core loop [Observed].** Tap a crate (1 energy) to get a level 1 part (or better, with crate upgrades). Drag matching parts together to climb an 8-level line. Fill order cards: two building orders at a time, plus a rotating freight train or townsperson request. Pay coins to build. Restored buildings fill the town till with coins over time. Coins buy upgrades.

It works. Merging is tactile and immediately understood, the drop logic is forgiving (it snaps to the nearest matching twin within one cell), and order cards make the goal of every tap legible. The first two hours are tight and rewarding.

**System-by-system evaluation.** Ratings are for how much each system adds: ★★★ essential, ★★ good, ★ marginal or redundant.

| System | Unlock | What I saw | Value | Notes |
|---|---|---|---|---|
| Crates and 9 part lines | Start, plus on certain buildings | 9 lines × 8 levels; new crates arrive with key buildings | ★★★ | Clear, themed lines (Tools to Engine, Post to Mail car). Great album hook. |
| Building orders (40 × 2 stages) | Start | All 40 restored by **level 20, day 4** | ★★★ | The heart of the game, and it is consumed far too fast (section 4). |
| Freight trains and requests | Start | 46 trains and 71 requests by level 24 | ★★★ | Good "side customer" rhythm; trains also refund energy. |
| Town till | First restoration | Paid ~19.5k coins by level 24 | ★★ | Fine idle layer. Its coin output plus everything else makes coins abundant. |
| Daily gift, tasks, wheel | Levels 1, 3, 5 | Claimed daily | ★ / ★★ | Standard; together they clutter the gift sheet. |
| Building upgrades (spruce) | 4 | Flower beds → lamp → plaque → vehicle → string lights | ★★ | Lovely *visually*; mechanically a small till bonus. |
| Workshop crate upgrades | 6 / 18 / 32 | 46 upgrades by level 24 | ★★★ | Best coin sink. It strongly reduces energy per part (up to 48% better parts and 35% free taps), which is a major reason buildings fall so fast. |
| Rush orders | 7 | 17 filled | ★★ | Nice tension. |
| Weekly festival | 8 | Tickets from everything; 10 prizes | ★ | Passive; I never made a decision because of it. |
| Seasonal fair | 9 | Winter Lights from Dec 18 | ★★ | Good themed content (see section 4). |
| Bank (vault and ledgers) | 10 | Till capacity and rate | ★ | Another till multiplier. |
| Town events (crows, gold rush, lucky hour, peddler, windfall) | 11 | Crows 6× by level 24 | ★★ | Crows and gold rush add moment-to-moment spice. |
| Gus's night shift bin | 12 | 168 parts taken by level 24 | ★★ | Good "come back" reason; it creates yard clutter. |
| Golden parts | 12 | 79 found by level 24 | ★★ | Nice surprise; pays triple. |
| Contracts (easy/fair/bold) | 13 / 22 / 39 | 13 taken, 12 delivered | ★★ | A real risk/reward decision, which is rare in this game. |
| Salvage crates (market) | 14 | Paid random parts | ★ | Loot box for coins; adds an age-rating flag for little value. |
| Townsfolk stories | 15 | Several 3-step stories done with permanent perks | ★★★ | The best *emotional* content; underused (only 9 × 3 lines). |
| Storms, lightning rods, repairs | 16 | Only 2 storms in 21 days (first at level 49); no damage seen | ★ | Mostly a tax. Lightning damage that stops till income on a restored building is negative feedback in a cozy game. |
| Town notice (weekly rule) | 17 | Lucky week, freight week… | ★ | Invisible unless you read it. |
| Weekly challenges | 19 | 5 goals and a chest | ★ | A fourth reward track. |
| Fires | 20 | Tap twice or parts burn and spread | ★ | Tax event. |
| County orders | All restored or 30 | 561 county deliveries by level 58 | ★★ | Necessary filler. Becomes the main activity from level 20. |
| Decorations | 24 | Street decor | ★★ | Cosmetic sink; good for ownership. |
| Evening Express (8 cars × 3 stages) | 25 to 46 | Each car finished within 1 to 2 levels of unlocking, then gated; whole train done at level 47 | ★★★ | The best post-town goal. Level-gated, so the player waits. |
| Museum | 35 | Donate level 8 parts plus 20k to 200k coins for +3% XP | ★ | Coin and part sink; weak payoff. |
| Golden buildings, grand festival, luck, charter, till plus, mayor | 38 to 50 | Small multipliers | ★ | Numbers going up. |
| Express routes, postcards, liveries | After the Express | Weekly 3-leg route | ★★ | Endgame loop; see section 4. |

**Depth and decision-making [Opinion].** The second-to-second decisions are good: which crate to tap, which pair to merge, what to sell when the yard is full. Strategic decisions are thin. Coins are rarely short, so there is little tension between upgrading crates, sprucing buildings and building. Energy is the only felt constraint. Contracts and rush orders are the only places where risk enters.

**Economy [Observed, from the automated run; the bot spent conservatively].**
- **Coins** are abundant from about level 10: 2.0k at level 10, 4.5k at 12, 14k at 20, about 20k to 34k at levels 27 to 34, 39k at 50 and a peak of about 89k at 57. This held even though the bot bought every crate upgrade it could (46 by level 24, up to 20,000 coins each) and bought coin energy on most out-of-energy moments. Building stages cost 25 to 255 coins, which is trivial next to the till.
- **Energy** is the real limiter. Each full tank lasted about 12 to 15 minutes of human-pace play early on. Sessions were 4 to 6 a day, as the player returned on a full tank.
- **XP** comes from merges, deliveries and claims, and levels came roughly every 2 to 4 hours of in-game time after level 12.
- **Yard pressure**: 195 sells by level 23, mostly low-level parts squeezed out by top-level parts kept for later orders.

**Underdeveloped or redundant [Opinion].**
- Four parallel reward tracks (daily tasks, weekly challenges, festival tickets, seasonal ribbons) plus achievements: merge into one daily/weekly "Town Ledger".
- Eight kinds of delivery card: fine as content, but give them stronger visual identities.
- Storms, fires and crows: change them from loss-aversion taxes into opportunities (for example, a storm washes up rare salvage when you batten down).
- Coins need a real sink tied to something players love seeing. Right now spruce-ups are cheap (30× a building's hourly rate).


## 4. Level progression and pacing

**Measured pacing [Observed, automated run].** Each band runs from the moment the previous level was reached to the moment the last level in the band was reached. "Acts" are real inputs: taps, drags and button presses.

| Band | In-game days (duration) | Acts | Sessions | Buildings restored at end | Coins at end | Main activity (deliveries / trains / county orders / Express stages / parts sold) |
|---|---|---|---|---|---|---|
| 1–5 | 0 → 6 min | 311 | 1 | 4 | 603 | 12 / 4 / 0 / 0 / 0 |
| 6–10 | 0 → 0.40 (0.4 d) | 1,702 | 3 | 12 | 2,028 | 28 / 9 / 0 / 0 / 0 |
| 11–20 | 0.40 → 3.99 (3.6 d) | 9,664 | 17 | **40 (all)** | 14,077 | 90 / 17 / 3 / 0 / 134 |
| 21–30 | 3.99 → 6.42 (2.4 d) | 13,990 | 13 | 40 | 17,708 | 75 / 62 / 89 / 6 / 90 |
| 31–40 | 6.42 → 9.53 (3.1 d) | 15,459 | 16 | 40 | 14,783 | 100 / 83 / 94 / 9 / 108 |
| 41–50 | 9.53 → 14.41 (4.9 d) | 22,672 | 24 | 40 | 38,867 | 145 / 121 / 158 / 15 / 308 |
| 51–56 | 14.41 → 18.41 (4.0 d) | 21,273 | 20 | 40 | 29,982 (peak 76k) | 115 / 89 / 159 / 5 / 3,045* |
| 57–58 | 18.41 → 20.99 (2.6 d) | 9,575 | 12 | 40 | 12,452 (peak 89k, then a museum donation) | 42 / 28 / 58 / 3 / 2,098* |

\* The late sell counts are partly an artefact of my automated player (see Limitations). The underlying cause is real: from level 45 the yard filled with level 8 parts held for county orders, and the mayor's chest added a level 5 part every level.

Levels came roughly every **0.3 to 0.6 in-game days from level 11 onward**. The XP curve and the energy curve rise together, so the time per level is flat rather than steep. **There is no difficulty spike and no hard bottleneck anywhere from 1 to 58.** The bottlenecks are *content* gates: the Express cars wait on levels, and after level 50 there is nothing to unlock.

### Levels 1–5
- **Enjoyment:** 9/10. **Difficulty:** none (correct for this stage). **Speed:** very fast; level 5 arrives in 6 minutes [Observed].
- **New content:** the tutorial, crates, merging, building orders, the till, daily gifts (1), daily tasks (3), spruce-ups (4) and the lucky wheel (5). Four buildings and three townsfolk.
- **Rewards and accomplishment:** excellent. A building comes back roughly every 90 seconds and a character arrives with a line of dialogue.
- **Repetitiveness:** none yet. **Motivation:** high, because "what does the next building look like?"
- **Abandonment risks:** B1 (a player who never taps "Got it" plays a stripped-down game), and the five-card guide over the gift sheet (B3).
- **Improve:** fix B1, B3 and B7. Otherwise leave this band alone.

### Levels 6–10
- **Enjoyment:** 8/10. **Difficulty:** low. **Speed:** fast; level 10 arrives at about 0.4 days, over 3 sessions.
- **New content:** the workshop (6), rush orders (7), the weekly festival (8), the seasonal fair (9) and the bank (10). Restored buildings grew from 4 to 12.
- **Rewards:** still strong, mostly from new buildings and characters.
- **Repetitiveness:** low. **Motivation:** high. The first out-of-energy break at about 12 minutes is a natural stopping point, and the full tank and till are a natural reason to come back.
- **Abandonment risks:** a new system every level starts to crowd the gift sheet. The terms "till", "bank" and "vault" are confusing [Opinion].
- **Improve:** introduce the bank and festival later, or fold them into existing sheets.

### Levels 11–20
- **Enjoyment:** 7/10. **Difficulty:** low to moderate. **Speed:** steady; 3.6 days and 17 sessions.
- **New content:** events (11), the night-shift bin and golden parts (12), contracts (13), salvage (14), stories (15), storms (16), the town notice (17), the master workshop (18), weekly challenges (19) and fires (20). **All 40 buildings were finished by level 20.**
- **Rewards:** buildings, townsfolk stories (the best writing in the game) and the Town Hall scene at level 19. The coin rewards had stopped mattering by about level 12 (4.5k coins, and building stages cost a few hundred).
- **Repetitiveness:** rising. Restorations now take whole sessions. The first forced sells appear (134).
- **Accomplishment:** strong as each street finishes. Completing the town at level 20 is the single biggest payoff, but it passes as a normal restoration card [Observed].
- **Abandonment risks:** information overload (ten systems in ten levels). Two of them, storms and fires, are introduced as celebrated "unlocks" even though they are threats.
- **Improve:** stretch the restoration arc so it doesn't end here (R9). Make the completion a moment (R6). Cut or delay the menu systems (R11).

### Levels 21–30
- **Enjoyment:** 5/10. **Difficulty:** low. **Speed:** 2.4 days.
- **New content:** decorations (24), **the Evening Express (25)**, the county-orders card again at 30 (already active since level 20, so redundant), and the locomotive and tender.
- **Content drought:** **levels 20 to 25 (about 1.2 days and 7,500 inputs) have no new building, story or goal.** Only county orders, trains and contracts are left. The Town Hall scene at 19 promised the Express, and it arrived 6 levels later.
- **Rewards:** the Express cars are a good goal, but each car took 1 to 2 levels to finish and then the player waited for the next level gate.
- **Abandonment risk:** **highest in the game, at about levels 20 to 24** [Opinion].
- **Improve:** start the locomotive immediately when the town is finished (R10). Make county orders feel like a story (charters for named towns).

### Levels 31–40
- **Enjoyment:** 5/10. **Difficulty:** low. **Speed:** 3.1 days.
- **New content:** the mail, baggage, dining and sleeping cars (31/34/37/40), contracts tier 3 (39), the museum (35) and golden buildings (38). Short scenes as each car opens: Tomas's sleeping car line is lovely.
- **Rewards:** perk numbers (+10% till, +4 shed slots, +20% county pay, +10 energy cap). Useful, but invisible.
- **Repetitiveness:** high. County orders and freight trains were the main activity (about 180 in this band).
- **Accomplishment:** moderate, from each car.
- **Abandonment risks:** "I've seen everything the yard can do." Coins pile up with nothing worth buying.
- **Improve:** make the perks visible on the street (R14). Give the coin surplus a cosmetic sink (R5, R19).

### Levels 41–50
- **Enjoyment:** 5/10. **Difficulty:** low. **Speed:** 4.9 days, the longest band.
- **New content:** the grand festival (42), the parlor car (43), luckier merges (44), county charters (45), the observation car (46), **Express complete and Express routes (47)**, a richer till (48), and **mayor (50)**. **Winter Lights** ran from day 11 (December 18): Hattie's stall, three orders a day, ribbons and 8 prizes.
- **Rewards:** Express completion and the mayor title are the two big narrative payoffs. Both were three lines in the standard dialogue card over the yard [Observed]. Winter Lights was the freshest content of the band.
- **Accomplishment:** real in substance (a finished train, a title), weak in presentation.
- **Abandonment risks:** after 47 the player has no new building target. The routes are a weekly three-leg delivery, which reads as more of the same.
- **Improve:** a full-screen Express maiden-run sequence. A mayor's office or a statue the player places. Seasonal fairs that change the street (R14, R20).

### Levels 51–56
- **Enjoyment:** 3/10. **Difficulty:** none. **Speed:** 4.0 days.
- **New content:** **none.** Every level-up card read "Every unlock is open. Each new level brings a mayor's chest" plus a level 5 part [Observed]. There were no scenes in this band.
- **Rewards:** +40 energy, about 850 coins and a level 5 part. Coins rose to 76k and had no use apart from the museum.
- **Accomplishment:** levels feel like a number going up. **Reaching level 56 is not a meaningful accomplishment in the current build** [Opinion].
- **Abandonment:** a self-directed player would likely have stopped around level 47 to 50.
- **Improve:** see R20 (renewing endgame) and R9/R13 (more content per building and character).

### Beyond level 56 (57–58 played)
- The same as 51–56: county orders, trains, the weekly route and the mayor's chest. No new content appeared. **I found no meaningful content beyond level 56** in play or in the unlock table [Observed + Code].
- What exists for the long tail: weekly Express routes (new legs each week), seasonal fairs (Winter Lights until January 8; others by date [Code]), the weekly festival, the museum (+XP) and achievements.

### Pacing problems
1. **The town is finished at level 20 / day 4.** This is the core content drought; everything after it is secondary.
2. **The 20 → 25 gap.** The story promises the Express and then pauses for 6 levels.
3. **Gated Express cars.** Each car is finished within 1 to 2 levels, then the player waits for the gate.
4. **Coin inflation.** The player held 14k coins at level 20 and 89k at level 57, against building stages of 25 to 255 coins.
5. **No content from level 50.** Levels are numbers.
6. **Yard congestion from level 45.** Level 8 parts held for orders fill the 42 cells.


## 5. Visual design and artistic quality

**Overall direction [Observed].** A warm, illustrated, small-town Americana look: muted sky blues, sandy yard, teal UI, cream cards and gold accents, with Rye for display type and Bitter for body text. It reads as cozy rather than loud, which suits the "rebuild a forgotten railway town" premise and sets it apart from the saturated neon of many merge games.

**Strongest visual assets [Observed].**
- **Title screen** ([evidence/01-title.png](evidence/01-title.png)): the painted sunset junction with larkspur flowers and the wooden logo board is the best image in the product. It looks like a commercial game.
- **Building ruin-to-restored art**: scaffolding after stage 1, then a clean restored building, then flower beds, a lamp, a plaque, a vehicle out front and string lights as upgrades. Visible, cumulative change on the street is the game's best feedback loop.
- **Item icons**: 72 consistent, readable part sprites with a coloured line badge and a level number. Lines are easy to tell apart at a glance.
- **Living street**: walkers, Biscuit the dog, day/dusk/night sky, season effects (snow was falling in the December captures), storm clouds and lightning.

**Weaknesses [Observed + Opinion].**
1. **Two art styles.** The title screen, feature graphic and app-icon tests are rich, painterly and highly detailed. The in-game buildings are simpler, flatter sprites on an empty pale-blue sky. The jump from the title to the yard feels like moving from key art to placeholder-grade scenery. This is the biggest visual gap.
2. **The street band is small and mostly sky.** On a 390×844 phone the town strip is about 200 px tall, with three or four buildings visible at a time and a lot of empty sky. The full-screen "town view" ([evidence/14-townview.png](evidence/14-townview.png)) is worse: most of the screen is flat sky and bunting, with buildings cropped at the bottom. The payoff of restoring a town is under-sold because the town is never shown big and full.
3. **The yard is visually flat.** Sand tiles with drop-shadowed squares. Functional, but it lacks the tactile "toy box" depth of the category leaders (soft lighting, item bounce, a framed play area).
4. **Level-up modal fatigue.** The same star-burst card appears 55+ times, with very similar wording. It is clean, but the most frequent celebration in the game never changes or grows.
5. **"Unlocking" a punishment.** Level 16 "Storms" and level 20 "Fires" are presented in the same celebratory gold-star card as rewards ([evidence/lv/L20.jpg](evidence/lv/L20.jpg)). This reads oddly.
6. **Small type.** The CSS uses 8.5 to 11.5 px text in many places (level badges on parts are 10.5 px). On an iPhone SE-class screen the yard cells shrink to 34 px ([evidence/vp-small-landscape-ipad.jpg](evidence/vp-small-landscape-ipad.png)) and the labels become hard to read.
7. **iPad** shows a narrow phone column with wide empty margins. It is acceptable for a v1 phone-first release, but it is not an iPad layout.

**Animation and feedback [Observed, partly Code].** Merges pop with a burst, parts fly to order cards on delivery, coins fly to the counter, confetti plays on full restoration, a hint wiggle pairs matching parts after six idle seconds, and a pointing hand drives the tutorial. Reduced-motion preferences are respected (`prefers-reduced-motion` is checked in 10 places). The feedback set is complete. What it lacks is *weight*: no screen-shake on big merges, no anticipation on Build, and no camera move to the restored building.

**Verdict.** The art direction, title art and icons are commercial quality. The in-game street and yard presentation is semi-professional, solid indie rather than top-chart. The quickest gains are a bigger, fuller street scene in-game that matches the title art's richness, and a tactile pass on the yard.

## 6. User interface and user experience

**What works [Observed].**
- The screen has a clear vertical hierarchy: resources, then level/XP, then town, then work orders, then yard, then a context line. Everything for the core loop is on one screen with no navigation.
- Order cards show the needed parts with check marks, and needed parts in the yard get a gold border. You rarely have to search.
- Tapping a part shows its whole 8-step ladder, its line and who still needs it. That is excellent discoverability.
- The "Next" button (a target icon) gives one recommended action plus alternatives. It is genuinely useful.
- Tidy, Sell with Undo ([verified]: sell, then Undo restored the part and refunded the coins exactly), shed drag-and-drop, and the crate rack are all good quality-of-life.
- The out-of-energy sheet lists every option in one place, including free ones.
- Accessibility basics: 63 `aria-label`s, keyboard Enter/Space on cells, reduced-motion support, and Android back-button handling.

**Problems [Observed].**
1. **Tap targets below 44 pt.** Measured on a 390×844 viewport: the street arrows `‹ ›` are **19×20 px**, the request dismiss `×` is **20×20 px**, the "Collect/restored" chip is 105×22, the Next pill is 68×23 to 26, and order-card buttons are 26 to 30 px tall. On a 320-px-wide device the top-bar pills and part-need chips also drop below 32 px.
2. **Tapping a building does not open it while the till has 3+ coins.** [Verified] With 12 coins in the till, tapping the Windmill collected the till and did nothing else. Only a second tap opened the building sheet. Because the till is almost always above 3 once a few buildings are restored, the first tap on any building is silently swallowed.
3. **Menu depth for frequent actions.** Workshop, Market, Album and Earn sit inside the hamburger menu; Market is also reachable by tapping the General Store. Daily tasks, wheel, festival, contracts and the seasonal fair all live under the gift button in two tabs. By level 20 the gift sheet is a long scroll of six unrelated systems.
4. **Modal interruptions during play.** Level-up cards, "New in Larkspur" cards (for example "Your first golden part!", [evidence/qa-golden-interrupt.png](evidence/qa-golden-interrupt.png)), story dialogue and achievement notes pop up mid-tap-streak. Rapid crate taps landed on the modal instead.
5. **Stacked overlays at first launch.** The daily-gift sheet opened behind the picture guide in the first minute, so a brand-new player gets two overlays at once.
6. **Footer messages are dense.** The single context line carries tips, sale confirmations, events, achievements and story notes, often truncated with "More". Important messages (a storm warning, a lost contract deposit) compete with trivia.
7. **Landscape** is not supported (the native builds lock portrait, which is correct). In a desktop or tablet browser held landscape, the yard is cut off and the page scrolls.

**Overall.** Intuitive for the core loop and well thought through in the details. As systems pile up it is less streamlined, and the touch targets need a pass before submission.

## 7. Audio, music and immersion

**Method and limitation.** I could not listen to audio in this environment. I verified at runtime that the Web Audio context starts on the first real tap and that the day theme begins (`AC.state: running`, `musOn: true`, `curSong: 'day'`). Everything below about how it *sounds* is a **code-based** assessment and an **untested assumption**.

**What exists [Code].**
- All sound is synthesized in the browser: sine, triangle and sawtooth oscillators, filtered noise and a generated reverb tail. There are no recorded samples.
- Two original tunes: a 32-bar day theme in G major (AABA, oom-pah bass, about 74 s per pass, with three arrangement variations) and a 32-bar evening waltz in D major (music box, harp and pads, about 80 s per pass). The music follows the town's sky clock.
- About 30 distinct SFX: spawn, move, merge (pitch rises with item level, with extra sparkle at level 6+), combo, build, restored fanfare, street-complete fanfare, level-up, coin, gift, parcel, train horn, thunder, crow, splash, rush, lucky and others. Effects are stereo-panned by yard column.
- Separate sound-effect and music toggles, plus haptics on native.

**Assessment [Opinion / Assumption].** The music is thoughtfully written and the feedback mapping is excellent: rising merge pitch, panning and distinct cues. But pure oscillator synthesis almost always sounds "chiptune/web toy" next to commercial games, which use recorded instruments, foley (wood knocks, metal clinks, cloth rustles that would match each line) and ambience. With only two tunes, a player who plays 30+ sessions will hear the day theme hundreds of times. There is no ambient bed (birds, wind, a distant train, river water on Harbor Row), so the town is silent between notes.

**Recommendations.** Keep the compositions and re-record or re-render them with sampled instruments (honky-tonk piano, fiddle, banjo, brass band). Add one ambience loop per street. Add per-line foley for merges. Give each street its own musical variation.



## 8. Player engagement, retention and replayability

**Short-term goals [Observed].** These are excellent. Two order cards plus a third rotating customer are always visible. The "Next" pill always has a suggestion, and the street shows the scaffolding you are working on. You always know what the next tap is for.

**Long-term goals [Observed].** There are three acts, each shorter than the last:
- Restore the town (done at level 20).
- Build the Express (done at level 47).
- Become mayor (level 50).

After that the long-term goals are weekly routes, seasonal fairs, the museum and achievements. None of them has a visible end state on the street.

**Emotional investment [Opinion].** Real, and driven by the cast. Hattie, Gus and Ida have distinct voices, and the stories have genuine lines ("The 5:15 always brought the mail"). But the cast is under-used. There are 9 characters with a 3-step story each, and after level 20 they mostly appear as portraits on request cards.

**Curiosity and anticipation [Observed].** The level-up card shows the *next* unlock ("Next unlock: the grand festival at level 42"), and the full unlock list is one tap away. That works well up to 50. After 50 it says "Every unlock is open", which is honest but also tells the player there is nothing left to anticipate.

**Ownership and customization [Observed + Code].** Spruce-ups (flower beds, a lamp, a plaque, a vehicle and lights) and street decorations at 24 let the player personalise buildings, and golden buildings at 38 add a visible prestige layer. These are the right ideas. They are small on screen because the street strip is small.

**Variety between sessions [Observed].** Moderate early, low late. Events (crows, gold rush, lucky hour, peddler, windfall) and weekly notices change small rules. County orders, trains and contracts are all the same action (deliver parts X for reward Y).

**Daily and long-term engagement.** The daily gift (a 7-day streak), the wheel, tasks, the festival, the bin and the till are a complete daily kit, perhaps over-complete. Winter Lights (December 18 to January 8) was the best long-term engagement content I saw.

**Replayability [Code + Opinion].** There is one save and a deterministic content set. "New game" restarts the same town with the same order sequence. There are no alternate towns or difficulty modes, and replay value is close to zero. That is normal for the genre, which relies on a long first run instead.

**Endgame [Observed].** Thin: see section 4, levels 51 to 58.

### The questions asked

| Question | Answer |
|---|---|
| Continue after the first session? | **Yes.** The first 12-minute session is the best thing in the game. Six buildings and four townsfolk, ending on an empty energy tank with an obvious reason to come back. |
| Return tomorrow? | **Yes.** The till, the daily gift streak, the bin and the next street are all visible reasons. The town is still half-ruined on day 1. |
| Still interested after one week? | **Possibly.** A player at my pace is around level 35 by day 8. The town has been finished for 4 days, and the Express cars are the only goal. A casual player (half my pace) would still be restoring buildings at day 7 and would be more engaged at that point [Assumption]. |
| After one month? | **Unlikely, for most players.** By about day 20 my run had seen everything. A slower player would reach the same wall at around week 4 to 6 [Assumption]. Seasonal fairs are the only renewing content. |
| Continue after level 56? | **No.** There is nothing new after 50 apart from the weekly route and fairs. |
| Recommend it? | **Yes, with a qualifier**, to someone who wants a gentle, honest merge game for a couple of weeks. Not yet as "a game you'll play for months". |
| Strongest reason to keep playing | Watching the town come back to life, one building and one townsperson at a time, with characters you grow to like. |
| Strongest reason to stop | The game finishes its own story early. After the town (level 20) and the Express (47), it repeats one delivery action for numbers that don't matter. |
| Most likely abandonment point | **Levels 20 to 24**, the first drought after the town is complete. Second: **level 47 to 50**, after the Express and mayor beats. |

### Improving retention without manipulation [Opinion]
- **Make the core promise last longer.** Add content per building, not more grind per stage (R9).
- **Turn every milestone into a moment** players remember and share (R6).
- **Give coins a purpose players care about:** visible, cosmetic town-making (R5, R19).
- **Let the characters carry the long game** with story chapters (R13).
- **Give the endgame renewing goals with a visible result**, such as visiting-town projects and seasonal street dressing (R20).
- Avoid adding more daily reward tracks, streak punishments or FOMO timers. The game already has enough of these, and its gentle tone is a selling point.


## 9. Technical performance and quality assurance

**Method.** All bugs below were reproduced in headless Chromium (Playwright) at 390×844 with touch emulation, unless marked as code inspection. The automated playthrough ran **94,646** inputs over **21** in-game days, and the page logged **zero JavaScript errors or console errors** during the whole run. Save/reload preserved board, coins, energy, level and XP exactly ([verified] JSON-identical before and after reload). Initial page load took about 200 ms from a local file. I did not test on real iOS or Android devices, iCloud sync, purchases (RevenueCat), ads (AdMob), notifications or crash reporting, because they need native builds and store accounts.

| # | Issue | Where | Steps | Expected | Actual | Severity | Fix |
|---|---|---|---|---|---|---|---|
| B1 | Tutorial "Got it" gates 17 systems | End of tutorial (any level) | Finish the 3 steps and do not tap "Got it" on the footer card. Keep playing. | Tutorial ends when its goal is met. | `G.tut` stays at 3. Lucky merges, combos, rush orders, story requests, town events, the Next button, idle hints, Tidy, the launch gift and more stay off. [Verified]: at level 6 the "Well done… Got it" card was still on screen ([evidence/bug-gotit-still-showing.png](evidence/bug-gotit-still-showing.png)). 17 code paths check `G.tut>=9`. | **High** (silent feature loss for anyone who ignores a footer card) | Set `tut=9` automatically when step 3 is completed (the Build press), or after the next spawn/merge. Keep "Got it" only as a dismiss button. |
| B2 | First tap on a building collects the till instead of opening it | Town strip, any time the till has 3+ coins | Restore buildings, wait about 5 min, tap a building. | The building sheet opens (and the till can still be collected from the chip). | The till pays out and nothing opens. A second tap is needed. [Verified] | Medium | Collect only when the tap lands on a coin bubble or the Collect chip. Building taps always open the building. |
| B3 | Overlays stack at first launch | First minute | Finish the tutorial and tap Got it. | The picture guide, then the gift. | The gift sheet opens underneath the guide ([evidence/03-guide-over-gift.png](evidence/03-guide-over-gift.png)). | Low | Queue the launch gift until the guide closes. |
| B4 | Modal pops during a tap streak | Any level | Tap a crate rapidly while a one-off card fires (first golden part, level up, contextual unlock). | Non-blocking toast, or wait until the player pauses. | A full-screen modal appears under the finger and absorbs taps ([evidence/qa-golden-interrupt.png](evidence/qa-golden-interrupt.png)). | Low to medium | Defer showLevel/ctxOpen until about 1.5 s without input. Ignore taps on modal buttons for the first 300 ms. |
| B5 | Sub-44pt tap targets | HUD | Measure. | ≥44×44 pt (Apple HIG), ≥48 dp (Material). | Street arrows 19×20, request × 20×20, chip 105×22, Next 68×23 to 26. | Medium (store review and accessibility) | Pad the hit areas with transparent padding; the visuals can stay. |
| B6 | Landscape and desktop browser cut off the yard | 844×390 | Open in landscape. | Not applicable on native (portrait lock). | The page scrolls and the yard is below the fold. | Low (web only) | Add a "rotate your phone" overlay or a two-column landscape layout for web/iPad. |
| B7 | Water Tower order already complete at the first frame | Tutorial step 1 | New game. | Step 1 teaches tapping, and the order fills through the player's own merge. | The wrench (level 2) the Water Tower needs is pre-placed, so the "Build" card is already green while the coach asks you to tap the cabinet. | Low (clarity) | Pre-place only bolts so the player's first merge makes the wrench. |
| B8 | Coin surplus mid-game | Level 12 onward | Play normally. | Coins are a meaningful constraint. | The automated player held 4.5k coins at level 12, 14k at level 20, about 20k at level 27, 39k at level 50 and a peak of about 89k at level 57, *after* 63 crate upgrades and 80 coin-energy purchases, with building builds costing 25 to 255. Rosa's market sells level 8 "special orders" for about 1,920 coins, so the surplus can buy past the hardest building walls. | Medium (balance) | See section 3 and the roadmap (R5). |

**Not found [Observed].** No softlocks, no crashes, no lost progress, no stuck order cards, no negative balances and no NaN values in about 94,646 inputs. Crows, fires, contracts, rush orders, county orders, the night-shift bin, parcels, the Express and festivals, the Winter Lights stall, the Express routes and the museum all ran without errors. Storms occurred only twice in 21 in-game days (the first at level 49), so storm damage and repairs were not exercised. This is a technically solid build.


## 10. Game identity and competitive positioning

**Genre [Observed].** A merge-2 restoration game: a generator-based yard, order cards, and a meta layer of renovating a place with a story cast. It sits squarely in the category with *Travel Town*, *Merge Mansion*, *Gossip Harbor*, *Love & Pies*, *EverMerge* and *Merge Gardens* [Market].

**Does it have a clear identity? [Opinion]** Partly. The **railway-town premise** (you were sent to close it, and you save it) and the **Americana cast** (Hattie the stationmaster who never left, Gus the mechanic, Otis the showman, Ida who hasn't forgiven the railway) are distinctive and warmer than most competitors. The **Evening Express** that you build car by car after finishing the town is a genuinely good, on-theme meta goal. The trains-as-customers loop (freight trains and townsfolk asking for parts) fits the fiction neatly.

What is **generic or derivative**: the generator/energy/order-card structure, the daily gift, lucky wheel, weekly festival, daily tasks, weekly challenges, battle-pass-like seasonal fair, achievements, piggy-bank-like till and coin packs. These are the category's standard retention kit, applied fairly mechanically. Many of them do overlapping jobs (four separate daily/weekly reward tracks). The game's own identity is strongest in the story, the street and the Express, and weakest in this layer of menus.

**Coherence [Opinion].** The core fits together well: parts, orders, buildings, till coins, upgrades, then more coins. Storms, fires and crows are thematically fine but mechanically they are mostly *tax events* (tap here or lose parts). Contracts, county orders, rush orders, requests, trains, stalls, routes and Express cards are eight flavours of "deliver parts X for reward Y" competing for the same yard space.

**Comparison with the category leaders [Market + Opinion].**

| Area | Category leaders (typical) | Larkspur Junction | Lesson |
|---|---|---|---|
| Meta presentation | Big, full-screen renovation scenes; room or area reveals with camera moves | A thin street strip; buildings swap sprites | Make the restoration *moment* a full-screen event |
| Narrative | Ongoing soap-opera chapters (Gossip Harbor, Love & Pies) | Short scenes at restorations plus 9 three-step stories | Larkspur's cast is already good: give each street a chapter arc with a cliffhanger |
| Board | Large scrolling boards with fog, chests and blocked tiles to uncover | A fixed 7×6 yard with no exploration | Add a "salvage yard" fog or crate-cracking layer for discovery |
| Generators | Generators that level up, run out and recharge; multiple generator tiers | 9 crates, upgraded in a workshop with coins | Already distinct; keep it |
| LiveOps | Weekly events with their own boards and characters | Festival, seasonal fair, routes | Fine for v1; one *themed* event board beats five reward tracks |
| Monetization | Energy and gems; very aggressive | Gentle: optional ads, cheap packs, coin-bought energy | A real differentiator for reviews; keep it honest |

**Strongest selling points.** A cozy, honest, non-predatory merge game with a real story and a town that visibly comes back; railway nostalgia; plays offline; no forced ads.

**Competitive disadvantages.** The art in the play screen is less lush than competitors'. There is no recorded audio. The content runs out quickly (all 40 buildings in about 4 in-game days in my run). It is a solo developer competing against studios with live-ops teams and large user-acquisition budgets.

## 11. App Store and commercial potential

**Current stage [Opinion].** **Late beta, approaching release candidate** in terms of *stability and completeness*. It ran 58 levels (94,646 inputs) with zero errors, and the full save, iCloud, purchase, ad, notification and crash-reporting stack is wired in, along with store assets, a privacy policy, a support page and a preview video. In terms of *competitive polish* it is **beta**: in-game presentation, audio and content depth are below what the top of the category ships.

**Store assets [Observed].**
- **Icon**: the main icon is a smiling dog (Biscuit) with a red bandana in front of a water tower. It is charming, but the dog is a background walker in the game, and the icon says "pet game" more than "merge" or "railway". The two alternates cut from the title art (station, locomotive) read "railway town" much better. The locomotive is the most distinctive at small sizes [Opinion]. A/B testing them, as the listing notes suggest, is the right call.
- **Screenshots**: nine slides with clear serif captions ("Bring a railway town back to life", "Merge parts to rebuild the town", …). The before/after first slide is strong. Slides 3 and 4 show a mostly empty sky. Two of nine are menus (Winter Lights, Today), which is lower-converting real estate.
- **Preview video (28 s)**: the title, merges, a street, town view, a building sheet and a storm warning. Several seconds are spent on the town view, which is mostly blank sky, and on a menu sheet. It lacks a satisfying merge-chain-to-restoration moment in the first 3 to 5 seconds, which is where store videos win or lose [Market].
- **Feature graphic**: excellent, using the title art.
- **Description**: thorough but long; it reads like a feature list. The emotional hook ("You are the new station agent, sent to close the place down. You decide to save it.") is good and should lead the promotional text.

**Target audience [Market].** Adults 25 to 60, skewing female, who play cozy merge/renovation games; secondarily, railway and Americana nostalgia fans. The kind, non-pushy monetization will appeal to players burned out on aggressive merge games, which is an underserved niche.

**Reviews [Market prediction].** Likely positives: "cozy", "no forced ads", "relaxing", "cute characters", "fair". Likely negatives: "ran out of things to do", "too many menus", "small buttons", "same music", and "it's like Travel Town" from genre veterans.

**Monetization [Code + Opinion].** Starter pack $1.99 (660 coins, 120 energy, 2 shed slots), coin packs $0.99/$4.99/$9.99 that scale with level, No Ads, a welcome offer, and rewarded ads (5 a day). In my run **coins were never scarce** (14k at level 20, about 20k at level 30 and later), so coin packs have little to sell to a reasonably active player. Energy is the only felt limit, and it can be bought with in-game coins at 50, 100, 200… per 40, resetting daily. *The monetization is honest but under-targeted.* There is little reason to pay except to support the developer or remove ads.

**Readiness for public release.** Technically yes. Competitively, it would launch as a pleasant niche title. Without paid user acquisition, organic discovery in this category is very hard [Market]. I am **not** projecting download numbers or revenue.

**What must change to compete.** Fix B1, B2 and B5. Make the restoration moment and the street big and lush. Replace synthesized audio with recorded music and ambience. Rebalance coins so they matter. Stretch the 40-building town so it lasts weeks, not days. Consolidate the daily/weekly reward clutter into one or two clear tracks.


## 12. Comprehensive scoring

These scores use **commercial category standards**: 10 is the best in the mobile merge genre, and 5 is a competent but unremarkable shipped game. They are not graded on an indie curve.

| Category | Score | Weight | Justification |
|---|---|---|---|
| First impressions | 7 | 5 | Superb title art and a strong one-line hook. The drop from painted key art to the simpler in-game street is noticeable within 10 seconds. |
| Onboarding and tutorials | 6 | 5 | The three-step learn-by-doing tutorial is excellent. It is undermined by B1 (17 systems silently off), B3 (guide over the gift sheet), B7 (pre-completed order) and ten new systems between levels 11 and 20. |
| Ease of learning | 7 | 3 | The core loop is instantly understood. Part ladders on tap and the Next pill help. The terminology sprawl (till, bank, vault, ledgers; parcels, chests, salvage) costs points. |
| Core gameplay | 7 | 10 | A satisfying, forgiving merge loop with legible goals. It is not differentiated mechanically from the genre. |
| Gameplay depth | 5 | 6 | Good tap-to-tap decisions. Few strategic ones, because coins never constrain. Contracts and rush orders are the only risk/reward choices. |
| Gameplay variety | 5 | 5 | Many order types, but they are all "deliver parts". Events add small spice. Winter Lights was the freshest content. |
| Progression and pacing | 5 | 7 | An excellent first 2 hours, then a town finished at level 20 (day 4), a 20→25 gap, gated Express cars and no content after 50. |
| Difficulty balancing | 4 | 3 | There is effectively no challenge curve. Energy is the only constraint, and no level band was harder than another. Fine for "cozy", but it gives mastery nothing to grow into. |
| Resource and economic balancing | 3 | 5 | Coins inflate from level 12 and peak at 89k (L57) against building stages costing 25 to 255. Coin packs have nothing to sell. Energy is well tuned. |
| Visual quality | 6 | 5 | Clean, consistent part icons and nice restoration states. The street is small and sky-heavy, the yard is flat, and the town view is mostly empty sky. |
| Artistic direction | 7 | 3 | A distinctive warm Americana palette and typography. The key art is commercial grade. The in-game art needs to be brought up to it. |
| Animation quality | 5 | 2 | All the basic feedback is present (pop, fly, confetti, hint wiggle, reduced-motion support). It lacks weight, and the restoration, Express and mayor moments have no special staging. |
| UI/UX design | 6 | 5 | A clear one-screen hierarchy with good QoL (Tidy, Sell with Undo, Next, ladders). Cluttered reward sheets, modal interruptions and B2. |
| Mobile usability | 5 | 4 | Portrait one-hand play works. Many targets are under 44 pt (19×20 arrows, a 20×20 close button), text is 8.5 to 10.5 px, and the iPad layout is a phone column. |
| Music and sound design | **N/A** | (4) | I could not listen. From the code: two well-written synthesized tunes and about 30 well-mapped SFX, but no recorded instruments and no ambience. Not scored. |
| Atmosphere and immersion | 6 | 3 | Visual only: day and night sky, snow, walkers and the dog give life. The small, empty-sky street limits immersion. Audio could not be assessed. |
| Originality | 6 | 4 | The railway-town premise, the cast and the Evening Express are fresh within the genre. The structure and reward kit are standard. |
| Player engagement | 6 | 5 | Very high to level 20, moderate to 47, low after 50. |
| Player retention potential | 5 | 6 | Strong D1 hooks. The content runs out within about 3 weeks at an engaged pace, with seasonal fairs as the only renewal. |
| Replayability | 3 | 2 | One deterministic town; a new game is the same game. |
| Content depth | 4 | 5 | 40 buildings, 8 cars, 9 three-step stories and one seasonal fair observed. All consumed in about 3 weeks. |
| Technical stability | 8 | 4 | Zero errors in 94,646 inputs over 21 in-game days, exact save/reload, no softlocks. Native and device behaviour is untested, so this is capped at 8. |
| Professional polish | 5 | 3 | Polished systems and copy. The in-game art, synth audio, small targets and the bugs above read as "good indie" rather than studio-level. |
| App Store competitiveness | 4 | 3 | The feature graphic is excellent. The dog icon, empty-sky slides and slow preview video undersell it, and it competes with category giants [Market]. |
| Commercial potential | 4 | 3 | An honest, niche-friendly product with weak monetization levers (coins don't matter) and no acquisition budget [Market]. |
| **Personal enjoyment (separate)** | **6** | not weighted | Hand-played onboarding and menu tours, plus reviewing the run's 58 level-up screens: I enjoyed the first 20 levels (8/10) and found 25 to 47 pleasant (5/10). I would not continue past 50 (2/10). |

**Weighting.** The weights (right column) reflect what most determines whether a mobile merge game succeeds:
- Core loop, pacing and retention: 23.
- Onboarding, learning and first impressions: 13.
- Depth, variety and content: 16.
- Presentation (visuals, art, animation, atmosphere): 13.
- UX and usability: 9.
- Economy and difficulty: 8.
- Engagement and replay: 7.
- Stability and polish: 7.
- Originality and market: 10.

Music (weight 4) is N/A and was dropped. The remaining weights total 106, and the overall score is normalised to 100.

**Overall: 583 / 106 × 10 = 55.0 / 100.**

**Personal enjoyment: 6 / 10.**


## 13. What the game does well (preserve these)

1. **The premise and the cast.** "You were sent to close the town. You save it." Hattie, Gus, Rosa, Pearl, Abel, Otis, Tomas, Ida and Cornelius each have a voice in one or two lines, which is hard to do. The story requests ("The 5:15 always brought the mail…") are the best writing in the game. *Do not replace them with generic quest text.*
2. **The first two hours.** Six buildings in the first 12-minute session, a new townsperson every few minutes, and one new system per level. Fast, readable, rewarding. *Do not slow levels 1 to 10 down.*
3. **The tutorial-by-doing.** Three steps in under a minute with a hand pointer. *Keep it; just fix the ending (B1).*
4. **Visible town growth.** Scaffolding, restoration, then flower beds, a lamp, a plaque, a vehicle out front and string lights. *This is the game's emotional payoff, so build it up rather than adding systems.*
5. **The Evening Express.** An on-theme, collectible, perk-granting post-town goal with its own scenes. *Keep it as the backbone of the mid-game.*
6. **Honest monetization.** Optional ads that always reward, no ad interruptions, coin-bought energy, purchases that persist across new games. *It is a selling point. Say so in the store.*
7. **Quality-of-life details.** Part ladders on tap, Tidy, Sell with Undo, the crate rack, backup energy, "Next", the out-of-energy sheet with free options, and forgiving drag-and-drop.
8. **Technical stability.** Zero errors in about 94,646 inputs, exact save/reload, offline play, iCloud and Android backup.

Highest potential for development: **townsfolk stories**, **the street presentation**, **the Express and routes**, and **seasonal fairs**.

## 14. Recommended improvements and new features

Each recommendation lists the problem, the solution, how it plays, how it integrates, its impact, complexity (S/M/L/XL), risks and a success metric. A success metric needs measurement: the game currently has **no gameplay analytics** (only Sentry crash reports) [Code]. R0 makes the rest measurable.

**R0. Privacy-respecting progress analytics.** *Problem:* Retention, funnel and economy effects can't be measured. *Solution:* Anonymous, opt-out, aggregated events: level reached, session start, tutorial complete, first purchase, out-of-energy, building restored. TelemetryDeck or a first-party endpoint would fit the privacy policy's tone. *Impact:* every later decision becomes evidence-based. *Complexity:* S–M. *Risk:* the privacy label changes; keep it non-identifying. *Metric:* D1/D7/D30 retention and level funnels become visible.

**R1. Finish the tutorial automatically (fixes B1).** *Problem:* 17 systems stay off until "Got it" is tapped. *Solution:* Set `tut=9` when Build is pressed in step 3, and show "Well done" as a 3-second toast. *Integration:* one line in `deliver()`, plus the coach render. *Impact:* removes a silent feature-loss path for every player who ignores footer cards. *Complexity:* S. *Risk:* none. *Metric:* % of players with `tut=9` after 5 minutes → 100%.

**R2. Building taps always open the building (fixes B2).** *Solution:* Collect the till only from the coin bubbles or the chip. *Complexity:* S. *Metric:* building-sheet opens per session rise; no "double tap" complaints.

**R3. Touch-target pass (fixes B5).** Expand the hit areas of the street arrows, request ×, chips, the Next pill and order buttons to ≥44 pt using invisible padding. *Complexity:* S. *Risk:* the layout is tight on 320-px devices; test the SE. *Metric:* mis-tap rate (R0) and accessibility audit pass.

**R4. Don't interrupt a tap streak (fixes B3/B4).** Queue level-up, ctx and story modals until 1.5 s after the last input. Make minor level-ups (no unlock) a slide-down banner rather than a modal. Start the launch gift after the guide. *Complexity:* S–M. *Metric:* fewer accidental modal taps; shorter time-to-first-merge per session.

**R5. Rebalance coins so they matter.** *Problem:* Coins pile up into tens of thousands from level 12, and building stages cost 25 to 255. *Solution:* (a) Scale building stage costs with the street (Front Street ×1, Fairground ×3, Orchard ×6, Harbor ×10, Summit ×15). (b) Make spruce-ups pricier and more *visible* (they are the thing players want to see). (c) Cap or slow the till early (1 vs 4 hours) and let the bank expand it. (d) Price Rosa's level 8 special orders off the *current* coin curve so they are a choice, not a bypass. *Integration:* constants in `bCost`, `SPRUCE.k`, `VAULT`, `mktPrice`. *Impact:* restores the coin decision layer and gives coin packs a reason to exist. *Complexity:* M (tuning). *Risk:* over-tightening frustrates; simulate with the same bot first. *Metric:* median coin balance at level 20 between about 1× and 3× the next build cost; % of sessions ending with a coin purchase decision.

**R6. Make every full restoration a moment.** *Problem:* Restoration swaps a sprite in a thin strip. *Solution:* On stage 2, take over the screen: the camera zooms to the building, the scaffolding falls, lights come on, the returning townsperson walks out, a stinger plays, and a "before/after" card can be shared. *Integration:* `celebrate()` and `restoreFx()` already exist; build on them. *Impact:* this is *the* emotional beat of the genre. *Complexity:* M. *Risk:* repetition across 40 buildings, so let players skip after the first view and keep the long version for street completions. *Metric:* session length after a restoration and share-card use.

**R7. A bigger, fuller street.** *Problem:* The 200-px band and town view are mostly flat sky. *Solution:* Add background layers per street (Front Street: rail yard and hills; Fairground: big top; Orchard: rows of trees; Harbor: river and boats; Summit: town hall on a ridge), with parallax and foreground props (benches, crates, rails). Increase the band to about 30% of the screen when not in the yard-focused state, and make the town view a true diorama. Bring the in-game buildings closer to the title-art quality. *Complexity:* L (art). *Impact:* big for screenshots, the preview video and "pride of place". *Metric:* store conversion (A/B screenshots); town-view opens.

**R8. Recorded music, ambience and foley.** Keep the two compositions, re-voice them with sampled instruments, and add three or four more tunes (one per street plus fair themes). Add a quiet ambience bed per street, and line-specific foley (clank for Tools, wood knock for Timber, rustle for Garden, chime for Lights). *Complexity:* M–L (assets). *Metric:* music-on rate after 7 days (R0).

**R9. Stretch and deepen the restoration arc.** *Problem:* All 40 buildings were done by **level 20, in about 4 in-game days** (an efficient player; a casual player may take 2 to 3× longer). After that the game is county orders, contracts and level-gated Express cars. *Solution:* Instead of more grind per stage, add *content* per building: a third "Open for business" stage that needs a townsperson's touch (a story request), and a small interior vignette or shopkeeper line when it opens. Pace streets with a short story chapter each, with a railway-board letter as the hook. Optionally, a 6th street (the old rail yard and roundhouse) that leads directly into the Express. *Complexity:* L. *Risk:* more of the same if the new stages are just bigger merge requirements. They must carry story or visuals. *Metric:* day of last building restored; D7/D14 retention.

**R10. Close the level 19 → 25 narrative gap.** *Problem:* When Town Hall is restored at about level 19, Cornelius says "That's the evening express. And it's slowing down." Then nothing happens until level 25, and the "County orders" unlock card later appears at level 30 for a system already running since level 19 [Observed]. *Solution:* Start the Express (locomotive) as soon as the town is done, and gate *later cars* by level. Rewrite the level 30 county card as "County charters" (bigger orders) instead of an unlock. *Complexity:* S. *Metric:* retention between "all restored" and the next milestone.

**R11. One reward ledger instead of four.** Merge daily tasks, weekly challenges and festival tickets into a single "Station Ledger": 3 daily stamps, a weekly stamp card, and festival prizes drawn from the same stamps. Keep the seasonal fair as the one big event. *Complexity:* M. *Risk:* existing saves need migration. *Metric:* % of daily tasks completed and the gift-sheet length.

**R12. Turn tax events into opportunities.** Storms: battening down gives a "storm salvage" parcel, and lightning hitting a *rodded* building charges it for a till bonus. Fires: putting one out fast earns Fire Hall hearts. Crows: shooing them drops a feather collectible. Keep the risk, add upside. *Complexity:* S–M. *Metric:* event engagement vs. ignore rate.

**R13. Expand the townsfolk stories.** Today it is 9 × 3 lines. Make it 9 × 3 chapters of 3 steps, unlocked by hearts, with portraits that change (Gus gets his father's toolbox, Ida a new boat). Tie Express cars to characters (the dining car is Pearl's: her final story step names it). *Complexity:* M (writing). *Impact:* emotional attachment, the main reason people stay in cozy games. *Metric:* story completion rate; D30.

**R14. Replace late multipliers with things to see.** The level 38 to 50 unlocks (golden buildings, grand festival, luck 5%, charters, till plus) are numbers. Make each one visible: gilded buildings already are, so extend that to statues, a bandstand concert, fireworks over the finished town, and a mayor's office you decorate. *Complexity:* M. *Metric:* engagement with each unlock.

**R15. Yard pressure at the top end.** Level 7 and 8 parts held for Express cars clog the 42 cells (195+ forced sells by level 23 in my run, and thousands after level 50 as level 8 county-order stock filled the yard). Add an "Express siding" that stores level 7 and 8 parts the Express needs, without using shed slots, or a second yard page unlocked by the baggage car. *Complexity:* S–M. *Metric:* forced-sell count per session.

**R16. Store presence.** A/B the locomotive icon against the dog. Re-cut the preview video so a merge chain completes a restoration in the first 5 seconds. Replace the two menu slides with gameplay. Lead with "You were sent to close the town. You decide to save it." *Complexity:* S. *Metric:* product-page conversion.

**R17. Accessibility.** A text-size option (minimum 12 pt for badges), a colour-blind-safe line badge (shape plus colour), and haptics/sound settings are already present. *Complexity:* S–M.

**R18. iPad layout.** Two columns: the town on the left and the yard and orders on the right. *Complexity:* M.

**R19. Monetization that fits the tone.** Once coins matter (R5): a seasonal fair "premium ribbon track" (cosmetics plus energy), cosmetic packs (liveries, decor themes, building paint), and keep No Ads and the Starter pack. Avoid energy-gating pressure. *Complexity:* M. *Risk:* reviewers punish pay-to-progress; keep it cosmetic and convenience. *Metric:* payer conversion and review sentiment.

**R20. Endgame that renews.** Weekly Express routes are good. Add rotating "visiting town" projects (help Millbrook rebuild its depot: 3 stages, a unique decoration reward) using the county towns already named in the code, plus seasonal street dressing. *Complexity:* M–L. *Metric:* D30/D60 retention and weekly active rate after level 46.


## 15. Prioritized development roadmap

Effort is in developer-days for one experienced developer (art and audio as separate asset effort). These are estimates, not commitments.

### Priority 0: critical issues

| Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R1 Tutorial completes itself | 17 systems off until "Got it" (B1) | `tut=9` on the step-3 Build; toast instead of a sticky card | P0 | High | S | 0.5 d | none | New save: tap, merge, Build, then combos, Next and Tidy are active without any further tap |
| R2 Building tap opens the building | The first tap collects the till instead (B2) | Collect only from the coin bubbles or chip | P0 | Medium | S | 0.5 d | none | With till ≥3, one tap on a building opens its sheet |
| R3 Touch targets ≥44 pt | Arrows 19×20, × 20×20, and others (B5) | Invisible hit padding | P0 | Medium | S | 1 d | none | Every interactive element ≥44×44 pt at 375×667 |
| R0 Minimal analytics | Nothing to measure retention with | Anonymous aggregated events | P0 | Enables all metrics | S–M | 2–3 d | Privacy label update | Dashboards for D1/D7/D30, level funnel, out-of-energy rate |

### Priority 1: high-impact improvements

| Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R4 Non-interrupting modals | Cards pop under the finger; stacked overlays (B3, B4) | Idle-deferred queue; banners for minor levels | P1 | Medium–High | S–M | 2 d | none | No modal opens within 1.5 s of a tap; never two overlays at once |
| R5 Coin rebalance | 14k to 34k coin surplus from level 12 | Street-scaled build costs, pricier visible upgrades, slower early till, special-order pricing | P1 | High | M | 4–6 d plus sim | R0 helpful; bot sim | Median coins at level 20 between 1× and 3× the next build cost |
| R10 Close the level 19→25 gap | Express story beat, then a 6-level wait; redundant L30 card | Start the locomotive at town completion; gate later cars | P1 | Medium–High | S | 1 d | none | Express card appears the moment the 40th building is done |
| R6 Restoration moment | Sprite swap in a thin strip | Full-screen reveal sequence and share card | P1 | High | M | 5–8 d plus art | R7 art helps | Every full restoration plays the reveal (skippable after the first) |
| R9 Deepen the restoration arc | Town done by about level 20 / day 4 | Story-bearing third stages, chapter letters, optional 6th street | P1 | High | L | 15–25 d plus art/writing | R13 writing | Last building restored no earlier than about day 10 to 14 for an engaged player, without raising per-stage grind |
| R16 Store presence | Dog icon, empty-sky slides, slow preview | Icon A/B, gameplay-first slides, 5-second hook video | P1 | High (acquisition) | S | 2–3 d | none | New slide set and video; icon test running |

### Priority 2: quality and polish

| Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R7 Fuller street and town view | Flat sky, small band, style gap with key art | Layered per-street backdrops, props, larger band, diorama town view | P2 | High | L | 10–15 d plus art | none | No screenshot of the town is more than 40% empty sky |
| R8 Recorded audio and ambience | Oscillator-only music; no ambience | Sampled re-voicing, 4+ tunes, street ambience, line foley | P2 | Medium–High | M–L | 5 d plus audio assets | none | Two or more tunes per hour of play; ambience per street |
| R15 Top-end yard pressure | 195+ forced sells by level 23 | Express siding / second yard page | P2 | Medium | S–M | 2–3 d | none | Forced sells per session down 50% after level 20 |
| R12 Events with upside | Storms, fires and crows are taxes | Salvage, charge and collectible rewards | P2 | Medium | S–M | 3 d | none | Positive outcome available in every event |
| R17 Accessibility | 8.5 to 10.5 px text; colour-only line badges | Text-size setting, shape-coded badges | P2 | Medium | S–M | 3 d | none | Minimum 12 pt text option; badges distinguishable in greyscale |
| R18 iPad layout | A phone column with margins | Two-column layout | P2 | Low–Medium | M | 4 d | none | No more than 15% unused width on iPad portrait |

### Priority 3: content expansion

| Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R13 Story chapters | 9 × 3 lines | 9 × 3 chapters, evolving portraits, character-owned Express cars | P3 | High | M | 8–12 d (writing plus art) | R9 | Each townsperson has 9+ beats; stories referenced by Express scenes |
| R11 One reward ledger | Four overlapping reward tracks | A "Station Ledger" of daily stamps, weekly card and festival | P3 | Medium | M | 5 d | save migration | Gift sheet ≤2 screens; one progress bar for daily and weekly |
| R14 Visible late unlocks | Levels 38 to 50 are multipliers | Statues, concerts, fireworks, mayor's office | P3 | Medium | M | 6–8 d plus art | R7 | Each late unlock changes something on screen |

### Priority 4: future opportunities

| Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R20 Renewing endgame | Weekly routes only | Visiting-town projects; seasonal street dressing | P4 | Medium–High (long tail) | M–L | 10+ d | R0, R7 | A new project at least every 2 weeks for players past level 46 |
| R19 Tone-fit monetization | Coin packs don't matter; no cosmetics | Premium fair ribbon track, cosmetic packs | P4 | Commercial | M | 5–8 d | R5 | Paying is cosmetic or convenience only; reviews stay positive about fairness |

**Highest impact for the least effort:** R1, R2, R3, R10, R16 and R4. That is about 7 to 9 developer-days together, and it removes every verified bug plus the biggest narrative and store-page weaknesses.

**The 10 changes with the greatest combined improvement:**
1. R1 Tutorial completes itself
2. R5 Coin rebalance (makes every other system matter again)
3. R9 Deepen and lengthen the restoration arc with story, not grind
4. R6 Full-screen restoration moment
5. R7 A fuller, bigger, richer street and town view
6. R10 Start the Express at town completion
7. R13 Story chapters for the nine townsfolk
8. R8 Recorded music, ambience and foley
9. R4 Non-interrupting modals plus R3 touch targets (one UX pass)
10. R16 Store presence (icon, video hook, gameplay slides)


## 16. Final verdict

1. **Is the game genuinely fun?** Yes, for its first 15 to 20 levels it is genuinely fun, among the most pleasant merge openings I can describe. After the town is finished it becomes *pleasant* rather than fun, and after level 50 it is a loop without a goal.
2. **Easy to learn, difficult to master?** Easy to learn, yes. There is no mastery curve: no level band was harder than another, and once coins stop mattering there are few decisions to optimise.
3. **Enough variety for long-term interest?** Not yet. Eight order types share one action, and the seasonal fair is the only content that felt new after level 25.
4. **Does progression feel meaningful?** To level 20, strongly. From 25 to 47, moderately, through the Express cars. After 50, no: levels add a level 5 part and numbers.
5. **A distinct identity?** Partly. The railway-town premise, the cast and the Evening Express are distinctive. The menus and reward systems are generic.
6. **Does it look and feel professionally developed?** The systems, stability and copy do. The in-game art, synthesized audio and some UX details read as a strong independent project rather than a studio title.
7. **Would I download it?** On the strength of the feature graphic and the premise, yes. On the dog icon and the current screenshots, probably not [Opinion].
8. **Would I keep playing?** For about a week, and through the Express. Not past level 50.
9. **Recommend to friends?** Yes, as a gentle, honest, ad-light merge game for a couple of weeks.
10. **Spend money?** Not in its current form: coins are plentiful and energy can be bought with coins. I would buy "No ads" or a starter pack to support the developer, not out of need. Cosmetic town packs would tempt me more (R19).
11. **Ready for App Store release?** **Technically, almost.** Fix B1, B2 and B5 first. It is stable, complete and has all the store furniture. **Competitively, it is a beta.** Releasing now would give it one chance at first impressions with a weaker presentation and a short content arc.
12. **What prevents it from being exceptional?** The core promise (rebuilding the town) is consumed in 4 days, and the restoration itself is presented small. The economy makes coins irrelevant. Audio and in-game art are a tier below the key art.
13. **Single biggest weakness:** **the content arc is too short and front-loaded.** The town is done at level 20, and after level 50 there is nothing.
14. **Single biggest strength:** **the warmth of the premise and cast**, carried by a flawless first session.
15. **From good to outstanding:**
    - Stretch the restoration with story-bearing content (R9, R13).
    - Make every restoration and milestone a full-screen moment (R6).
    - Make the street big and lush (R7).
    - Rebalance coins around visible, cosmetic town-making (R5, R19).
    - Re-voice the music with real instruments and add ambience (R8).
    - Fix the onboarding and UX issues (R1 to R4).
16. **Realistic commercial potential after the improvements [Market].** A well-reviewed niche title in the cozy-merge space, with a credible chance of featuring because of its honest monetization and distinct theme. Scale would depend on user-acquisition spend, which this report cannot predict. Without the improvements, the likely outcome is a small, kindly reviewed game with a short tail.

### Ratings

| | Score |
|---|---|
| **Current overall rating** | **55 / 100** |
| **Estimated potential rating** | **68 to 70 / 100** |
| Personal enjoyment, current | 6 / 10 |

**Assumptions behind the potential rating.** It assumes these are done:
- **All of P0** (R0 to R3).
- **All of P1** (R4, R5, R6, R9, R10, R16).
- **The main P2 items:** R7 (a fuller street) and R8 (recorded audio, which would then be scored).

It also assumes they are done with production quality comparable to the existing title art. The largest gains would come from:
- Progression and pacing: 5 → 7.
- Economy: 3 → 6.
- Onboarding: 6 → 8.
- Visual quality: 6 → 7.
- Retention: 5 → 7.
- Content depth: 4 → 6.

Going much above 70 would also need the P3 content (story chapters, visible late unlocks) and a renewing endgame (R20). I would only estimate that properly with retention data from R0.


---

## Appendix: evidence and data

- `evidence/`: screenshots of the opening, the tutorial, the bug reproductions, the level 12 menu tour, viewport tests and contact sheets of the store assets.
- `evidence/lv/`: the level-up or scene screenshot taken at the moment each level was reached in the run (levels 2 to 58).
- `data/levels.json`: per-level record (in-game day, cumulative inputs, sessions, coins, buildings restored, action counters).
- `data/run-log.jsonl`: the event log of the run (deliveries, level-ups, scenes, spending).
- `data/band-summary.md`: the band table from section 4.
