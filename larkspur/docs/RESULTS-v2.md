# Larkspur Junction: P0 and P1 from the v2 assessment

*Implementation of the P0 and P1 recommendations in `docs/ASSESSMENT-v2.md`, with tests, a fresh-save run to level 62 on the same seed, and a before/after comparison.*

## What changed

| Rec | Change | Where | Verified by |
|---|---|---|---|
| R1 / Q1 | Locked vehicle and string-light upgrades say what unlocks them ("After any plaque", "After a first vehicle") instead of "Level undefined" | `openBuilding()` | QA `V2-Q1`: all 40 building sheets, no "undefined" |
| R1 / Q2 | "Coming up" and the level card skip Express cars (and county orders) the player has already opened through play | `staleUnlock()`, `nextUnlock()` | QA `V2-Q2` |
| R1 / Q3 | Menu text no longer says the Express starts "from level 25" | `#done` | Read in the menu |
| R2 / Q4 | Menu: "Back to the yard" pinned in a sticky footer, tap outside closes it, Escape closes the top overlay | `#menu`, `keydown` | QA `V2-Q4` at 375×667 with the list scrolled to the bottom |
| R2 / Q9 | The whole level row answers taps for the 14 px XP bar | `.lvrow` | Probe |
| R3 / Q7 | No freight train during the tutorial; the first one comes at least 45 s after it | `trainTick()`, tutorial end | QA `V2-R3` |
| R3 / Q5 | The level banner gives way when a sheet opens | `openSheet()` | Probe |
| R3 / Q6 | The post-tutorial "Well done" message goes to the note line, not a toast over the XP bar | tutorial end | Probe |
| R11 | `funnel(step)` records, once per save: tutorial, first energy wall, levels 5/10/20/30/40/50, town complete, each Express car. `sessionEnd` records session length. Both go through the existing `track()` (local log + native bridge). | `funnel()`, `track()` | QA `V2-R3`, `R0` |
| R4 | **Savings jar.** With their parts ready, Express stages, route legs and civic projects can be built before the coins are there. The parts go in with whatever coins the player has; the project leaves the order row for a progress strip ("Saving up · 800 of 12,000 coins", Top up); a county order takes its slot; till collections pay into the jar first; when paid in full the stage completes exactly as before. These three cards are never grey any more. | `fundStart()`, `fundTopUp()`, `fundBar()`, `collectTill()`, `countyFill()` | QA `V2-R4`; probes on level 40, 47, 50 and 56 saves (Express stage, route legs) |
| R6 | **An Express you can see.** It waits at the depot on Front Street and grows car by car, the car being built in dashed outline; tapping it opens the Express sheet. Each finished car gets a full-screen reveal (the car, the whole train so far, its perk) before its scene. Once complete, it is the train that runs past the street, and meeting it in the evening sends it by. | `expParked()`, `revealCar()`, `ambTrain()`, `townTap()` | QA `V2-R6`; screenshots |
| R4 fix | While a project is in the jar its parts are no longer marked as wanted (they were already delivered; players would have kept hoarding them) | `wanted()` | QA `V2-R4` |
| R4 prices | Route legs 8,000 / 15,000 / 24,000 coins (+6% per route, was 12,000 / 24,000 / 40,000 +10%); civic projects 7,000 + 2,000 per project, ×1.5 for the second stage (was 8,000 + 4,000) | `routeCost`, `civicCur()` | Fresh run below |
| R8 | **The agent's report.** Ten short scenes at levels 34–61 in which the town helps the agent write the report the railway board asked for, ending with the board's reply. They play only when nothing else is on screen, at least ten minutes apart. Existing characters and portraits only. | `SCENES.rp34…rp61`, `storyTick()` | QA `V2-R8` |

## Measured: same seed, fresh save, to level 62

`tools/play.js` (seed 11, the bot acting only through taps and drags), before = the build the v2 assessment scored, after = this branch. The after run is a fresh save to level 50 with the final code except the price change, then the same save continued to 62 with the new prices.

| Day reached | L30 | L40 | L50 | L56 | L62 |
|---|---|---|---|---|---|
| Before | 7.15 | 10.99 | 16.13 | 19.13 | 22.03 |
| After | 7.56 | 12.14 | 16.98 | 19.97 | 23.01 |

| Band | Days before → after | Projects built before → after (Express / route / civic) | Time a project card sat grey | Time a project was in the jar |
|---|---|---|---|---|
| 20–30 | 3.03 → 3.31 | 10/0/0 → 9/0/0 | 36% → 0% | 0 → 35% |
| 30–40 | 3.84 → 4.58 | 5/0/0 → 9/0/0 | 57% → 1% | 0 → 58% |
| 40–50 | 5.14 → 4.84 | 7/2/0 → 3/3/5 | 67% → 0% | 0 → 82% |
| 50–56 | 3.00 → 2.99 | 0/1/3 → 0/0/7 | 93% → 0% | 0 → 96% |
| 56–62 | 2.90 → 3.04 | 0/3/4 → 0/3/2 | 92% → 0% | 0 → 34% |

- **Content moves faster.** The Evening Express is complete at level 43 instead of 48, and all eight civic projects are finished by level 62 (before: three and a half). Over levels 20–62, 41 project stages were built against 32.
- **No more grey wall.** Before, from level 40 on a project card sat greyed out for most of the session, taking a slot. Now the parts go in when they are ready and a county order fills the slot.
- **Levelling is a little slower until 40** (about a day by level 40), because coins go into the jar instead of energy refills. From 40 on the pace matches. Players reach the same level a little later with more of the town built, which is the trade the assessment asked for; if the soft launch shows early churn around 30–40, lower the Express stage costs first.
- **Against the R4 target** ("ready but blocked" under 15% in every band; no band slower): the first half is met everywhere (0–1%). The second is missed for 20–30 (+9%) and 30–40 (+19%); 40–62 is level.
- **"In the jar" is not waiting.** The bot keeps playing county orders, trains and requests the whole time; the figure is how often a project is quietly saving up in the strip.
- Zero errors in either run. QA suite: 27 of 27 pass (`node tools/qa.js www <saves>`).

Two problems the runs caught and this branch fixes: the jar left the delivered parts marked as wanted, which clogged the board (the bot sold about 12,000 items between 50 and 56); and the old late prices, which had hardly mattered while the cards were grey, kept a project in the jar 95% of the time between 56 and 62 (5.1 days for that band instead of 2.9).

### Correction to the assessment

The assessment said the opening hook ("the agent they sent to close us down") is never paid off. That was overstated: the railway letters at each finished street, the Express scenes, the mayor scene at level 50 ("You came here to close us down. Look at this place now.") and the "agent's statue" civic project already refer back to it. The real gap was story density after level 35, which R8 addresses.

It also listed the street arrows, Next and the level star as below 44 pt. They already had invisible hit padding (44×44 or more measured by the QA suite); only the XP bar was genuinely small.

### Not done here, and why

| Item | Reason |
|---|---|
| Portrait lock (Q12) | **Correction: already done.** The native projects were in the original upload but had not been added to this repository; they now are. `ios/App/App/Info.plist` lists only `UIInterfaceOrientationPortrait`, and `android/app/src/main/AndroidManifest.xml` sets `screenOrientation="portrait"`. The landscape layout the assessment saw came from resizing a browser to 844×390, which the store apps never allow. |
| R10 audio check | Needs a person listening on a device. |
| R11 soft launch itself | A business step: the funnel events are in place for it. |
| 320 px-wide phones | With four cards, the order row already wraps below 360 px and the page scrolls; the savings strip adds about 64 px there. No phone that runs current iOS is that narrow. |
