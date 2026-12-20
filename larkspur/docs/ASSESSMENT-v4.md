# Larkspur Junction: independent assessment (v4)

*20 December 2026 · Build: branch `claude/jolly-johnson-134tgc`, commit 309da67 · I made no changes to the game during this assessment. The roadmap in sections 14–15 is for review before any work starts.*

## Summary

**Verdict:** a warm, well-written, technically solid merge-and-restore game with a clear identity and far more content than most indie releases. **It is not ready to upload yet**, for reasons outside the game itself: the payment key, ad ids, native sync and signing are unfinished, and purchases and ads have never run on a phone. As a game it is a **release candidate**: the opening is excellent, the middle is rich, and the late game is slow but steady.

| | |
|---|---|
| **Overall score** | **66 / 100** (weighted; section 12) |
| **Personal enjoyment** | **7 / 10** |
| **Potential after the P0 and P1 items** | **about 71 / 100** |
| **Classification** | **Release candidate** as a game; **not uploadable** until the 8 release-check failures are fixed (section 11). |
| **Playthrough** | Hand play from a fresh save to level 7 (two sessions); a fresh on-screen bot playthrough to level 58 (54 simulated days); a hand review of a level 57 save. |

**Top findings:**

1. **The first 20 minutes are as good as the genre gets.** First build in 40 seconds, the first full reveal at 2 minutes, a new townsperson every few minutes, and the main story question ("the railway wants to know if their agent has finished counting what to sell off") by level 6.
2. **The late game is steady but slow.** The bot reached level 30 on day 10 and level 57 on day 53: about 1.6 days a level after level 30, in steady sessions that end when energy runs out, with no walls. But the 40 town buildings are all restored by about level 40, so the last 17 levels show smaller kinds of progress (Express cars, civic projects, county orders).
3. **Too many systems arrive too fast.** 46 unlocks between levels 3 and 50, nearly one a level. Levels 3–13 add a new system every level, with tips streaming under the yard.
4. **A few rough edges a reviewer would notice:** the app icon stars a dog the game barely shows; the daily crossword, the game's best idea, ends with a one-line message; Silver Lake's backdrop has a visible seam in the town view; "Silver Lake" is also the name of a county town; "1 coins in the till".
5. **Very stable.** No game errors in the bot run, the hand sessions or 15 automated test suites. One data-safety gap: an unreadable save is silently replaced by a new game.
6. **Release blockers are configuration, not code:** RevenueCat key, AdMob ids (both platforms), `npm run sync`, the Xcode signing team.

Each claim is tagged **[OBS]** (observed in play), **[MEASURED]**, **[SRC]** (read from source), **[UNTESTED]**, **[OPINION]** or **[MARKET]**.

### Contents

1. How I played, and what I could not test
2. First impressions and onboarding
3. Core gameplay and mechanics
4. Level progression and pacing
5. Visual design
6. UI and UX
7. Audio
8. Engagement, retention and replayability
9. Technical QA
10. Identity and competition
11. App Store and commercial potential
12. Scores
13. What the game does well
14. Recommended improvements
15. Prioritized roadmap
16. Final verdict
Appendices: A, evidence; B, what was not tested; C, change since the 9 December assessment

---

## 1. How I played, and what I could not test

### Method

| Part | How | Covers |
|---|---|---|
| **Hand play** | A phone-sized browser (390 × 844, touch). I read each screen and chose every tap and drag myself. For repetitive merging in session 1 after level 2, a small helper made the obvious merges and crate taps toward the cards on screen while I watched and logged every dialog, toast and level-up. | Title to level 7, two sessions, 4 hours apart (log: `evidence/v4/playthrough-log.md`) |
| **Bot playthrough (run G)** | A fresh save on the current build, played by the same on-screen driver used for earlier runs: it reads the screen and acts only by taps and drags. Waiting is simulated by moving the browser clock forward, like putting the phone down. It buys energy with coins when a batch costs under a third of its coins, at most six times per session. | Level 1 to 58, 54 simulated days, 214 sessions |
| **Late-game review** | A level 57 save from an earlier on-screen playthrough, loaded and toured by hand. | Town Board, What's next, decorations, crossword, town view, county towns, 320 px with larger text |
| **QA probes** | Automated checks on six screen sizes, accessibility names, save round trip, a corrupted save, network traffic, tap frame times at 4× CPU slowdown, loudness. | Section 9 |
| **Test suites** | The project's 15 Playwright suites. | All passed, no page errors |

### Limitations, stated plainly

- **No real phone.** Everything ran in Chromium with phone emulation. Purchases, ads, iCloud and Android backup, notifications, haptics and real-device performance are **[UNTESTED]**.
- **I did not listen to the audio.** Audio findings come from loudness measurement and source reading.
- **Levels 8–58 were played by the bot, not by me.** It plays efficiently and patiently. A person would make more mistakes, wait less precisely and probably spend coins differently. Its pace is a fair guide for an engaged daily player, not a prediction for everyone.
- **The bot does not use every system.** It never decorates, gilds, uses the museum or tours county towns, and it collects achievements only through the Town Board. Late coin balances in its logs are therefore higher than a player who uses those sinks would see.
- **Beyond level 58** I only reviewed what the level 57 save shows and what the unlock list and source say.

### Tags

- **[OBS]** I saw it happen in play.
- **[MEASURED]** A number from a log, timer or tool.
- **[SRC]** Read from the source code.
- **[UNTESTED]** Not tried.
- **[OPINION]** My design judgement.
- **[MARKET]** A view on the market, not a measured fact.

---

## 2. First impressions and onboarding

**Verdict: excellent first five minutes, then a crowded first hour.** [OBS]

| Moment | What happens | Assessment |
|---|---|---|
| **Title (0:00)** | A painted station at sunset with a steam train, the logo, the line "Merge parts. Rebuild a railway town." and a large "Tap to play". | Attractive and on-brand. The top third of the screen is a flat pink band between the logo and the painting. |
| **First 30 seconds** | Hattie Bell, stationmaster: "So you're the agent they sent to close us down." Two more lines, then the yard. | A real hook. You know who you are and what is at stake. |
| **Tutorial (0:20–0:40)** | Three steps with a pointing hand: tap the cabinet, merge two parts, press Build. Each step only waits for the action it teaches. | Teaches through play, not text. One of the best tutorials I have seen in the genre. |
| **First build (0:40)** | Water Tower stage 1: bunting and fresh paint appear at once. | The building visibly changes on the first build. |
| **First reveal (2:00)** | Full-screen "RESTORED: Water Tower", its till income, "Gus is back in town", then Gus's two lines. | A strong payoff, early. |
| **Minutes 2–10** | Depot, General Store, Lunch Counter and Schoolhouse, with Rosa, Pearl and Abel. Level 3 unlocks daily tasks; level 4 building upgrades. | The rhythm of build, reveal, new face is excellent. |
| **Minutes 10–20** | Level 5 unlocks the lucky wheel; level 6 the workshop and the story telegram; out of energy at 15 minutes. | First real decision: buy 40 energy with coins, watch an ad or stop. |

### What works

- **Teaching by doing.** Every early rule ("exact parts", "earn coins", "energy") arrives as a short guide card at the moment it matters, with a two-panel picture, and "Read every rule" for anyone who wants more. [OBS]
- **The story question is in the first session.** At level 6 the railway asks whether its agent has "finished counting what to sell off". [OBS]
- **Clear next steps.** The order cards say exactly what is needed. The What's next sheet ranks one best step and three others, each with a Go button. [OBS]
- **A fair first energy wall.** At 15 minutes the "Out of energy" sheet offers 40 energy for 50 coins first, a 20-energy ad second, and paid packs below. Each says what it costs. [OBS]

### What could confuse, frustrate or overwhelm

| Issue | Where | Why it matters |
|---|---|---|
| **A new system every level from 3 to 13** (daily tasks, upgrades, wheel, workshop, rush orders, festival, seasonal events, till upgrades, town events, night shift, contracts) | Levels 3–13, the first day | A casual player is still learning merging when the fifth reward system appears. [OBS + SRC] |
| **Tips stream under the yard** (market, townsfolk, corner button, seasonal events, within about five minutes), and each crate tap replaces the line with the crate's description | Levels 4–5 | The one line that teaches is also the line that flickers. Easy to miss what matters. [OBS] |
| **The lucky wheel unlocks at level 5 but only comes with the day 7 gift** | Level 5 | An unlock you can't use for a week. [OBS] |
| **Dense level-up text**: "+19 energy and +30 coins (about 25 energy). Your energy tank now holds 104. 3 went to backup energy." | Every level-up | Four numbers in a celebration. [OBS] |
| **"Backup energy"** (+23 beside the energy counter) is explained only in a card that appears after the first energy purchase | Levels 2–5 | The energy guide card would help more before the first purchase. [OBS] |
| **The Town Board's "Collect" opens a page where you press Collect again** | Level 5 onward | Two taps for every reward, and the first button's label is wrong. [OBS] |

### How quickly it becomes enjoyable

Immediately. The first build is at 40 seconds and the first full reveal at 2 minutes. The opening is the game's strongest stretch and should not be changed beyond trimming the number of systems it introduces. [OBS + OPINION]

---

## 3. Core gameplay and mechanics

### The loop (observed)

1. Tap a crate (1 energy, or 2 for heavy crates later) to make a level 1 part.
2. Merge two identical parts into the next level, up to level 8.
3. Fill order cards with the exact level asked for: building stages, townsfolk requests, freight trains, rush orders, later Workbench jobs, county orders, route legs and fair stalls.
4. Coins and XP come back; buildings restore, earn into the town till and unlock people, streets and features.

The loop is clean, readable and satisfying. The **exact-level rule** creates the core decision: stop merging when you reach the level a card wants, because a higher part will not do. Lucky merges (a spare part, or a skipped level) add small surprises. [OBS]

### Feature-by-feature verdict

| Feature | Unlock | Verdict | Purpose |
|---|---|---|---|
| Building orders and reveals | 1 | **Excellent** | The reason to play |
| Townsfolk requests and friendship | 2 | Good | Characters plus coins |
| Freight trains | 2 | Good | Timed bonus with energy |
| Daily tasks / This week | 3 | Fine | Daily structure; overlaps with challenges and festival |
| Building upgrades | 4 | Good | Coin sink with visible change (flower beds, lamps, vehicles) |
| Lucky wheel | 5 (day 7) | Weak | A prize wrapper; unlock is misleading |
| Workshop (crate upgrades) | 6 | Good | Long-term coin sink that makes energy go further |
| Rush orders | 7 | Fine | Short timed bonus |
| Weekly festival tickets | 8 | Redundant | A third progress bar on the same page as tasks and challenges |
| Seasonal fair | 9 | Good | Themed parts and art four times a year |
| Till upgrades | 10 | Fine | Percent perk |
| Town events (gold rush, peddler, lucky hour, crows) | 11 | Good | Surprise in a session |
| Gus's night shift | 12 | Good | A reason to come back |
| Contracts with deposits | 13 | **Good** | A real risk-and-reward decision |
| Salvage crates | 14 | Fine | Gambling-flavoured coin sink with shown odds |
| Townsfolk stories | 15 | Good | Character depth |
| Storms and fires | 16, 20 | **Good** | Board-level events that change what you do |
| Town notice (weekly rule) | 17 | Good | Weekly variety at no cost |
| Weekly challenges | 19 | Redundant | A fourth goal list |
| Warehouse, bigger shed | 21, 33 | Fine | Space relief |
| Workbench assemblies | 22 | **Good** | A new yard action: combine two different lines |
| Street decorations, gold leaf | 24, 38 | Good | Visible coin sinks |
| Evening Express (8 cars) | 25–46 | Good | A long goal with a visible train; most cars are percent perks |
| Street chapters | 26 | Good | Story and lasting change per street |
| Golden polish, golden buildings | 27, 38 | Fine | Late coin sinks |
| County orders and county towns | 30 | Good idea, thin art | Endgame structure; placeholder town art |
| Town museum | 35 | Fine | A home for level 8 parts |
| Steam (coal fuel) | 41 | **Good** | A second new yard action: fuel a crate for higher parts |
| Express routes, postcards | 46 | Good | Weekly late goal |
| Mayor's chest | 50 | Weak | A chest per level |
| Daily mini and weekly crossword | early | **Excellent** | Unique to this game; under-celebrated |
| Lightning rods | first storm | Fine | Storm counterplay |

### Assessment by criterion

| Criterion | Rating | Evidence |
|---|---|---|
| Core loop | Strong | Clear goals, exact-level decisions, fast feedback. [OBS] |
| Enjoyment | High early, moderate late | Level 1–20 is a stream of reveals; late levels are long. [OBS + MEASURED] |
| Depth | Moderate | Real decisions: what to merge, contracts, coal, coins versus energy, decorations. Most systems are reward wrappers. [OBS] |
| Variety | Moderate | The Workbench (22), storms and fires (16, 20) and steam (41) change what you do in the yard. Events, notices and the crossword vary the week. [OBS + SRC] |
| Freedom | Moderate | Several orders at once, free choice of what to fill; the path is linear. [OBS] |
| Economy | Balanced early, loose late | Coins are tight to level 5 (38 of 40 needed at level 4), then pile up. From level 40 the bot's balance swung between about 2,000 and 64,000 coins around big spends (routes at 15–17k, civic projects at 25–50k); the median at session end was 11,200. [OBS + MEASURED] |
| Progression | Strong to 20, slow after 35 | Section 4. |
| Rewards | Good, but flat in places | Achievements pay 40 coins at level 57, when the till pays 1,379. [OBS] |
| Interconnection | Strong | Buildings feed the till, the till buys upgrades and energy, events feed parts, the Express boosts systems. [SRC + OBS] |
| Effort versus reward | Fair | Every part counts; no wasted taps except over-merging. [OBS] |
| Difficulty | Gentle | No fail state. Contracts and fires are the only losses, both small. [OBS] |
| Grinding | Moderate late | Level 7 parts need 64 level 1 parts before bonuses, from level 6 on. [SRC + OBS] |

### Features that add complexity without enough purpose

- **Three goal lists on one page:** daily tasks, weekly challenges and festival tickets. They reward the same play three ways.
- **Perks as unlocks:** 15 of the 24 unlocks from level 25 to 50 are perks (more percent, more slots, more luck, more prizes). They are fine as rewards but weak as level milestones.
- **The lucky wheel and mayor's chest:** prize wrappers with no decision.

### Missing or underdeveloped

- **Biscuit, the dog on the app icon,** appears only as an occasional walker who "dug up 15 coins". [OBS + SRC]
- **County towns** have placeholder outline art. [OBS]
- **A celebration for the crossword**, the game's most original feature. [OBS]
- **Late-game novelty after level 46:** only two unlocks (48, 50) in the next ten levels. [SRC]

## 4. Level progression and pacing

### Measured pace (bot run G, fresh save, current build)

Day 0 is the install day. The bot plays several sessions a day and waits for energy between them, so these figures fit an engaged daily player who checks in four to six times a day. [MEASURED]

| Level reached | Run G (day) | Run E, earlier build (day) | Coins on hand (run G) |
|---|---|---|---|
| 10 | 1 | 1 | 1,050 |
| 15 | 2 | 2 | 2,272 |
| 20 | 4 | 4 | 3,149 |
| 25 | 7 | 7 | 1,027 |
| 30 | 10 | 10 | 6,187 |
| 35 | 17 | 18 | 10,000 |
| 40 | 25 | 28 | 6,830 |
| 45 | 34 | 37 | 15,500 |
| 50 | 43 | 45 | 2,174 |
| 56 | 52 | 55 | 34,000 |
| 57 | 53 | 57 | 4,945 |

| Band | Days per level, run G | Run E |
|---|---|---|
| 20–30 | 0.6 | 0.6 |
| 30–40 | 1.5 | 1.8 |
| 40–50 | 1.8 | 1.7 |
| 50–57 | 1.4 | 1.7 |

Run G and run E were played by the same driver on fresh saves. Run E is on an earlier build (commit 995eb01, before the late coin sinks were added). The two runs track each other to level 30; after that run G is a little faster, reaching level 57 four days sooner. One run of each is not enough to call a small gap a real difference. [MEASURED]

**Why sessions ended (run G):** All 18 sessions in levels 1–19, 74 of 82 in levels 20–39 and 110 of 113 in levels 40–57 ended because energy ran out; the rest ended waiting on timers. The bot bought energy with coins 299 times (median price 320 coins). In this genre energy is meant to be the limit, and it is here. [MEASURED]

### Band by band

| Band | Enjoyment | Difficulty | Speed | New content | Rewards | Repetition | Motivation | Accomplishment | Abandonment risk | Improvement |
|---|---|---|---|---|---|---|---|---|---|---|
| **1–5** | 9 | Very easy | Minutes a level | A building or person every few minutes | Frequent; coins tight (38 of 40 needed at level 4) | None | Curiosity and Hattie's story | High: three buildings reveal | Low; first energy wall at level 5, about 15 minutes in | Give a few more coins at level 3–4 so the first upgrade is not a near miss |
| **6–10** | 8 | Easy | Under an hour a level | Story telegram (6), new streets, a system a level | Generous | Low | The railway's agent and the town's fate | High | Low–medium: system overload, streaming tips | Defer one or two unlock cards; one tip a session (R6) |
| **11–20** | 8 | Easy | About 0.2–0.5 days a level | Storms (16), fires (20), contracts, routes preview | Good: till, gift, weekly track | Starting | Express teased, characters' requests | Good | Medium on day 2–3 when energy decides the session | Day-2 hook: crossword and till already do this well |
| **21–30** | 7 | Moderate | About 0.6 days a level | Workbench (22), Silver Lake, Evening Express (30) | Good; coins start to pile up | Moderate | Workbench jobs, the Express | Good: the Express is a showpiece | Medium | Fine as is |
| **31–40** | 6 | Moderate | About 1.5 days a level | Express cars (one stage each level or two), routes, the schooner and cable car projects | Good; coins land in upgrades and energy | High | Finishing the Express; last buildings | Medium; the last of the 40 town buildings is restored around level 40 (Silver Lake's 8 finish earlier) | Medium–high | Show the Express on the town strip as cars join; bigger route finale |
| **41–50** | 6 | Moderate | About 1.8 days a level | Steam (41), eight civic projects (gas lamps, fairground lights …), the regatta, county orders; unlocks only at 48 and 50 after 46 | Perks and coins; achievements still pay 40 | High | Civic projects and county towns | Lower: "40 of 40 restored" everywhere; progress is now street dressing | **High**: this is where a daily player is a month in | Make each civic project change the street visibly and celebrate it; county vista (R7, R11) |
| **51–57** | 6 | Moderate | About 1.4 days a level | Endgame chapters, the County Line, the agent's report | Coins pile up beyond what the sinks absorb for a player who does not decorate | High | The ending of the story | High when the story lands | High | Keep the story beats coming every two levels; end-of-story celebration |

Enjoyment is my judgement out of 10, from hand play to level 10, the bot's screenshots at every level and the level 57 review. [OPINION + OBS]

### Bottlenecks and slow spots

1. **Energy, by design, from level 5.** Every session in levels 1–19 ended on energy, and 97% (110 of 113) later. This is normal for the genre and is where the shop earns money. [MEASURED]
2. **The level 30–57 stretch is long.** About 43 days for 27 levels, while the 40 town buildings are all restored by about level 40. After that, progress is civic projects, county orders and Express cars: real goals, but smaller to look at than a building reveal. [MEASURED + OBS]
3. **Unlock drought after 46.** Only two unlocks (48, 50) in the last eleven levels, and 15 of the 24 from 25 to 50 are perks. [SRC]
4. **A crowded yard late.** Free cells at level-up fell from about 20 early to 2–9 after level 30 (1 at the lowest), so late sessions spend taps on tidying and selling. [MEASURED + OBS]
5. **No hard walls.** No level needed a purchase, and the bot never stalled for lack of parts or coins. [MEASURED]

## 5. Visual design and artistic quality

**Verdict: a cohesive, charming storybook-Americana look that holds up against commercial games in stills. Motion and a few seams let it down.** [OBS]

| Area | Assessment |
|---|---|
| **Art direction** | Clear and consistent: warm illustrated railway town, thick outlines, muted heritage colours, a slab-serif display face. Every screen looks like the same game. |
| **Buildings** | 48 buildings, each with a ruin and a restored state, plus visible stage 1 change (bunting, scaffolding, paint) and visible upgrades (flower beds, lamps, vehicles, string lights). The best asset set in the game. |
| **Characters** | Nine townsfolk with three expressions each, and Biscuit the dog. Portraits are expressive and well matched to their writing. |
| **Parts** | Nine part lines of eight levels plus four seasonal lines. Readable at 45 px; the level badge and line symbols mode help. |
| **Yard** | A wooden board on dirt. Functional, not beautiful. By level 57 it holds about a dozen lines and many 2-energy crates: busy but legible (`evidence/v4/15-L57-yard.jpg`). |
| **Town strip and town view** | Parallax, walkers, bunting, coins and upgrade arrows. In the full town view on a phone the street fills the bottom half and the top half is sky. **Silver Lake's painted backdrop ends in a hard horizontal edge about a quarter of the way down the screen, with flat sky above it** (`18-silver-lake-seam.jpg`). The other five streets blend. |
| **Reveal** | Sunburst, building, income line, character arrival. Strong. |
| **Title** | The painting and logo are excellent. The flat pink band between them is the one weak area. |
| **County towns** | Placeholder dashed outlines on a plain hill (`21-county-towns.jpg`). Reads as unfinished. |
| **Icons and menus** | Consistent hand-drawn icons; sheets are clean, with good spacing and hierarchy. Settings are plain text rows ("Music is on") rather than switches. |
| **Animation** | Walkers, parallax, steam on the title, reveal, merge pops, the passing train. The yard itself has little idle motion. |
| **App icon** | A shaggy dog in a red bandana in front of the water tower. Well drawn, but the dog is not a character a new player meets (section 10). |

**Commercial or unfinished?** In screenshots it looks commercial. In motion it looks like a careful indie game: fewer particle effects, little idle animation, and a static yard. The Silver Lake seam and the county town placeholders are the only places that look unfinished. [OPINION]

**What to change, in order:** fix the Silver Lake seam; draw the eight county town skylines; fill the title band (sky detail, birds, the logo lower); add light idle motion in the yard (a breeze on parts, a crate wobble when ready, the cat or dog crossing the board); give the town view's sky something to show (clouds already exist; balloons, the passing express, the weather). [OPINION]

---

## 6. User interface and user experience

**Verdict: clear, readable and mostly well organized, with too many reward surfaces and a few extra taps.** [OBS]

### What works

- **Order cards:** each shows the parts, their levels, a tick for each ready part, and a button that turns teal when it can be pressed. The READY ribbon is unmistakable. [OBS]
- **What's next:** one best next step plus three others, each with Go. It knows about coins, energy, decorations and the till. [OBS]
- **Town Board:** one place for everything collectable, sorted into "Ready now" and "Everything else". [OBS]
- **Short of coins or energy:** the button explains itself ("costs 40 coins, and you have 38"); the energy sheet lists coin, ad and paid options honestly. [OBS]
- **Accessibility:** all 125 buttons have names, every image has alt text, all 42 yard cells are labelled, reduced motion is respected, and there are larger text, light graphics and line symbol modes. [MEASURED]

### Problems

| Issue | Where | Fix |
|---|---|---|
| Town Board "Collect" opens a page; the reward needs a second Collect | Town Board, from level 3 | Collect in place on the board, or label the button "Open". |
| Five order cards late; the fourth and fifth need a sideways scroll | Yard, late game | Show a "+2" peek or page dots; let the What's next sheet scroll to them. |
| The line under the yard alternates between tips, crate descriptions and results | Every session | Keep results and tips there; show crate info only on a long press or in the crate's own sheet. |
| "1 coins in the till"; "It now earns 6.8 coins an hour" in a reveal | Town Board, reveals | Plural rule; round reveal figures. |
| "Achievements: 0 of 77 reached. A reward is ready." | Town Board | Count reached, not collected, or say "6 rewards waiting". |
| "Days solved: 0" stays after solving until the sheet is reopened | Crossword | Refresh on solve. |
| The "Out of energy" sheet is titled with a coin icon | Energy sheet | Use the energy bolt. |
| Settings are text rows, not switches | Menu | Use standard switches; easier to scan. |

### Touch and screens [MEASURED]

| Screen | Board fits | Yard cell | Horizontal overflow | Errors |
|---|---|---|---|---|
| 320 × 568 | yes | 30 px | none | 0 |
| 375 × 667 | yes | 38 px | none | 0 |
| 390 × 844 | yes | 45 px | none | 0 |
| 430 × 932 | yes | 52 px | none | 0 |
| 820 × 1180 (tablet) | yes | 85 px | none | 0 |

The app is portrait-only and iPhone-only, so landscape and iPad do not ship. One-handed play works: the yard and order cards are in thumb reach, the top bar is not. At 320 px yard cells are 30 px, below the 44 pt guideline, but phones that size are now rare. [MEASURED + OPINION]

---

## 7. Audio, music and immersion

**I did not listen to the audio.** These findings come from measurement and source. [MEASURED + SRC]

| Item | Finding |
|---|---|
| Loudness | 60 s of music and effects: **−15.8 LUFS** (day), **−15.6 LUFS** (evening); true peak −1.6 and −2.1 dBFS. In line with mobile games (about −16). [MEASURED] |
| Music | Four synthesized cues (day, evening, morning, fair), generated in code. No recorded music. [SRC] |
| Effects | Every interaction has a sound: tap, merge, build, reveal, coins, townsfolk talk, storms. Biscuit's "Woof!" is text with a generic pop. [SRC] |
| Ambience | Per-street ambience by day and night. [SRC] |
| Controls | Separate effects and music toggles. No volume sliders. [OBS] |

**Risks:** four synthesized loops over weeks of daily play may tire the ear; synthesized music rarely sounds as warm as the art looks. **Opportunity:** two or three recorded tracks (fiddle, piano, harmonica) would match the art and can be licensed cheaply. A volume slider for each would help players who keep music low. [OPINION]

---

## 8. Engagement, retention and replayability

### What pulls a player back [OBS]

- **People and places:** each restored building brings a person or a visible change.
- **The story:** the railway's question at level 6, chapters per street, and the agent's report.
- **Daily rhythm:** the daily gift streak, four daily tasks, the daily mini crossword, Gus's night shift, the till filling.
- **Weekly rhythm:** the town notice, weekly crossword, challenges, festival, routes after the Express.
- **Seasonal fairs** with their own parts and prizes.

### What pushes a player away

- **Long levels late:** From level 30 a level takes about 1.5–1.8 days of play (level 30 on day 10, level 57 on day 53), and the 40 town buildings are all restored by about level 40.
- **System fatigue:** many lists and percent perks.
- **The yard looks the same** at level 50 as at level 10, apart from more lines.

### Answers

| Question | Answer |
|---|---|
| Would I continue after the first session? | Yes. The first 20 minutes end with a story question and a town half restored. |
| Would I return tomorrow? | Yes: the till, the gift streak and the crossword give three reasons. |
| After one week? | Yes. Silver Lake, chapters, the Workbench and storms keep arriving through the second week. |
| After one month? | Probably, at a lower intensity. By then levels take about two days and the yard is familiar; the story and crossword carry it. |
| After level 56? | Maybe. Routes, county towns, the mayor's chest and fairs continue, but nothing new arrives in the yard. |
| Would I recommend it? | Yes, to adult cozy-game and word-puzzle players. |
| Strongest reason to continue | The townsfolk and their writing, and seeing each street come back. |
| Strongest reason to stop | Waiting two days for a level that adds a percent. |
| Most likely point to stop | Levels 35–45, when every street is restored and the remaining goals are the Express and percent perks. |

### Retention through better play, not pressure

- **Make each late level a visible event:** a county town building appears, Biscuit learns a trick, a new piece of the Express is shown on the strip.
- **Celebrate the crossword:** stars that animate, a streak, a shareable result grid. Word-game players return for streaks.
- **Fewer, deeper goal lists:** fold festival tickets into This week.
- **A late yard verb around level 35** (the slowest stretch), as the Workbench did at 22 and steam at 41.

**Replayability** is low, as it is for every game in this genre: one save, one town. The weekly crossword, fairs and routes give the long game its rhythm. [OPINION]

---

## 9. Technical performance and quality assurance

### Stability [MEASURED]

| Check | Result |
|---|---|
| Bot playthrough (run G) | 0 game errors in 214 sessions to level 58. The driver logged 3 lines of its own: a missed click on day 0 and two Town till "Collect" clicks that changed nothing (the double Collect, Q-list). Three browser-closed lines are from the 2-hour task limit, after which the run resumed from its saved state. |
| Hand sessions (fresh save, two sessions; level 57 save) | 0 page errors |
| 15 automated test suites | All passed, 0 page errors |
| Save round trip (reload) | Level, coins and XP identical |
| Network | No requests to any outside host, fresh save or late save. Plays offline. |
| Tap frame times, level 57 save, 4× CPU slowdown, 30 rapid taps (3 runs) | Median 16.7 ms; 95th percentile 50–67 ms; worst 100–133 ms; 14–31 of 500 frames over 50 ms. The bot was running in another browser at the time, so these are pessimistic. |
| Loudness | −15.8 LUFS, true peak −1.6 dBFS |

### Issues found

| # | Issue | Where | Steps | Expected | Actual | Severity | Fix |
|---|---|---|---|---|---|---|---|
| Q1 | **Unreadable save silently replaced** | Launch | Put an unreadable string in the save slot (a crash during a write could do this), open the game | Game keeps a copy and offers to restore, or uses a backup | A new game starts at level 1 and overwrites the unreadable save [OBS]. On phones a native copy and iCloud/Android backup may rescue it [SRC, UNTESTED] | **Medium** | Keep the last good save in a second slot; never overwrite an unreadable save; tell the player |
| Q2 | **Silver Lake backdrop seam** | Town view, Silver Lake | Open the town view, go to Silver Lake | Sky blends into the lake painting | Hard horizontal edge with flat sky above | Low | Extend the painting or fade its top edge into the sky colour |
| Q3 | **"Silver Lake" is both a Larkspur street and a county town** | County towns page | Town Board, County towns | Unique names | Two places share the name | Low | Rename the county town |
| Q4 | **"1 coins in the till"** | Town Board | Collect the till, open the board within the hour | "1 coin" | "1 coins" | Low | Plural rule |
| Q5 | **"0 of 77 reached. A reward is ready."** | Town Board | Earn an achievement without collecting it | Count of reached achievements | Count of collected ones (0 at level 57 in the review save) | Low | Count reached, or word it as rewards waiting |
| Q6 | **Crossword "Days solved" not refreshed** | Daily crossword | Solve the daily mini | Count goes up, celebration | Count stays at 0 until reopened; the reward shows only in the line under the yard | Low | Refresh and celebrate in the sheet |
| Q7 | **Town Board "Collect" needs a second Collect** | Town Board | Tap Collect on Daily gift | Reward collected | A page opens; press "Collect day 1" | Low (UX) | Collect in place |
| Q8 | **Lucky wheel unlock unusable for up to a week** | Level 5 | Reach level 5 | A spin to try it | "Day 7 of the daily gift brings a spin" | Low (UX) | Give one free spin at the unlock |
| Q9 | **Achievement rewards do not scale** | Achievements | Collect tier 1 at level 57 | A reward worth the moment | 40 coins (10 for Quick hands) while the till pays over 1,000 | Low (economy) | Scale with the level, as other prizes do |
| Q10 | **Release configuration unfinished** | Build | `node tools/check-release.js android` | 0 failures | 8 to fix: RevenueCat key, AdMob ids (iOS and Android, app and rewarded unit), native copies out of date, plus signing team and crash reporting to check | **Blocker** | Owner fills in ids and keys, runs `npm run sync`, sets the team |
| Q11 | **Native purchases, ads, restore and cloud saves never run on a device** | Build | — | Tested on a phone | Untested | **Blocker** | Device test with sandbox accounts (checklist in `docs/DEVICE-TEST-CHECKLIST.md`) |

No softlocks, progression blockers, broken mechanics or economic exploits were found. [OBS]

---

## 10. Game identity and competitive positioning

**Identity: clear and cohesive.** A railway town that the agent sent to close it brings back to life, told through nine likeable people and a town-written crossword. [OBS + OPINION]

| | |
|---|---|
| **Genre** | Merge-2 with restoration and story (the Travel Town, Merge Mansion, Love & Pies, Gossip Harbor family). |
| **Audience** | Adult casual players, cozy-game fans, word-puzzle players, railway and small-town nostalgia. [MARKET] |
| **Differentiators** | The crossword (daily and weekly) written about the town; the railway as mechanics (freight, the Express, routes, the County Line); an honest economy (coins buy energy, odds shown, no paywalls in the story); writing with real character; it plays fully offline. |
| **Generic or derivative** | The merge board, energy, daily gift, lucky wheel, festival tickets and chest-per-level are standard genre furniture. |
| **Cohesion** | High. The railway ties freight, the Express, routes and county towns together. The wheel, festival tickets and mayor's chest are the parts that do not belong to the theme. |

### Against commercial games [MARKET + OPINION]

| | Larkspur | Category leaders |
|---|---|---|
| Opening | As good or better: faster first build, clearer tutorial | Often slower, more pop-ups |
| Writing and characters | Better than most | Variable; often generic |
| Art in stills | Competitive | Higher production and more animation |
| Motion and effects | Behind | Much more particle work and idle animation |
| Live events | Four fairs a year, weekly rules | New events every week or two, with new art |
| Economy | Fairer | Tighter energy, more paywalls |
| Late game | Slower novelty | Endless event content |

### Lessons to take, without losing identity

- **Make every event look new.** The leaders change art per event; Larkspur's fairs already do this, and county towns could too.
- **A mascot.** The icon dog could be Larkspur's equivalent of a genre mascot: present in the yard, the story and the store page.
- **Celebrate streaks.** Word games (Wordle and its followers) show how much a streak and a shared grid matter.
- **Keep the honesty.** Fair monetization is a selling point in reviews.

---

## 11. App Store and commercial potential

| Item | Assessment |
|---|---|
| Marketability | Good. The title art, screenshots and premise sell an adult cozy game. [OBS + MARKET] |
| Target audience | Adults 30+, mainly women in the genre's core, plus crossword players. [MARKET] |
| First-impression appeal | High: 10 App Store and 8 Google Play screenshots from the current build, a feature graphic and a 28 s preview (the preview shows an earlier build). [OBS] |
| Icon | Attractive but misleading: the dog is not part of the game's story. Icons drive store conversion more than anything else. [OBS + MARKET] |
| Polish | Mostly high; the issues in section 9 are small. [OBS] |
| Retention potential | Good in week one, moderate after a month. [OPINION] |
| Word of mouth | The crossword and the writing are the shareable parts; neither has a share feature. [OBS] |
| Likely positive reviews | "Charming", "great story", "not greedy", "love the crossword". [MARKET] |
| Likely negative reviews | "Slows down after level 35", "too many menus", "the music gets repetitive". [MARKET] |
| Monetization | Rewarded ads (capped, optional), coin packs, a starter pack, no-ads. Fair. Energy is the late-game limit, which is where purchases happen in this genre. [OBS + SRC] |
| Readiness | **Not uploadable today.** The release check fails 8 items on iOS plus Android, and native purchases and ads have not been tested. [MEASURED] |

**Classification:** as a game, a **release candidate**. As a product, **one configuration pass and one device test away** from a store submission. [OPINION]

**To compete with the category leaders** it would also need a live-ops cadence (new event art and goals every few weeks), more motion and effects, and marketing spend, which this assessment cannot judge. [MARKET]

## 12. Scores

Scored against commercial mobile games in the same category (Travel Town, Merge Mansion, Love & Pies, Gossip Harbor), not against other independent projects. A 7 means "competitive with good commercial games"; 9–10 means "category-leading". The weight is each category's share of the overall score.

| Category | Weight | Score | Justification |
|---|---|---|---|
| First impressions | 4 | **8** | Painted title, a hook in Hattie's first line, a build at 40 s and a reveal at 2 min. Minus the flat band on the title and an icon whose dog the game does not introduce. [OBS] |
| Onboarding and tutorials | 4 | **7** | The three-step tutorial and just-in-time guide cards are excellent. Undermined by a new system every level from 3 to 13, tips that stream and flicker under the yard, and the double "Collect". [OBS] |
| Ease of learning | 3 | **8** | Tap, drag, exact level: anyone gets it in a minute. [OBS] |
| Core gameplay | 8 | **7** | A clean, satisfying merge-to-order loop with real "stop merging now" decisions; the Workbench and steam add new actions at 22 and 41. Still the same core action for months. [OBS] |
| Gameplay depth | 4 | **6** | Real decisions: contracts with deposits, coal, coins versus energy, decorations, what to over-merge. Many systems are reward wrappers. [OBS] |
| Gameplay variety | 4 | **6** | Storms, fires, events, the weekly notice, the Workbench, steam, the crossword and routes vary sessions. The yard still looks and plays alike from 10 to 50. [OBS] |
| Progression and pacing | 7 | **6** | Levels 1–30 are excellent: level 10 on day 1, level 30 on day 10, a reveal or a person every few minutes early. From 30 to 57 a level takes 1.4–1.8 days and the town is fully restored by about 40, so late progress is real but less visible. Level 57 on day 53, four days faster than the previous build. No walls. [MEASURED + OBS] |
| Difficulty balancing | 2 | **6** | No fail state, which suits the audience. Contracts and fires add mild risk. The challenge is energy, not skill. [OBS] |
| Resource and economic balancing | 5 | **6** | Coins are tight to level 5, then useful: they buy energy, upgrades, decorations and gold leaf. Late balances swing widely (2,000–64,000 in the bot run) because routes and civic projects cost 15–50k; the gold-leaf and decoration sinks absorb the rest for a player who uses them. Achievement rewards do not scale. [OBS + MEASURED] |
| Visual quality | 5 | **7** | 48 buildings with three states, expressive portraits, readable parts. Minus the Silver Lake seam, county town placeholders and a plain yard. [OBS] |
| Artistic direction | 4 | **8** | A cohesive storybook-Americana railway town with on-theme type. Distinct. [OBS] |
| Animation quality | 3 | **6** | Walkers, parallax, reveals, coin flights, the passing train. The yard is still between taps; the town view's sky is empty. [OBS] |
| UI/UX design | 5 | **7** | Order cards, What's next and the Town Board are excellent. Too many reward surfaces, double Collect, late cards hidden off-screen, a flickering message line. [OBS] |
| Mobile usability | 4 | **7** | Portrait, one hand, thumb-reach yard, fits 320–430 px, strong accessibility options. Top bar out of thumb reach; 30 px cells at 320 px. [MEASURED + OBS] |
| Music and sound design | 3 | **6** | Every action has a sound, per-street ambience, loudness at −15.8 LUFS. Four synthesized music cues; no volume sliders. I measured rather than listened, so this score carries less weight in my judgement. [MEASURED + SRC] |
| Atmosphere and immersion | 3 | **7** | Writing, art, walkers and street sounds make a warm place. The static yard and synthesized music hold it back. [OBS + SRC] |
| Originality | 4 | **6** | The genre is crowded. The crossword, railway systems, County Line and the agent's report are distinctive. [OBS] |
| Player engagement | 5 | **7** | Strong first week; the story and the crossword carry the middle. [OBS] |
| Player retention potential | 6 | **6** | Good daily hooks (till, gift, crossword, night shift). The late game is a steady 1.5-day level with the town already finished; month-one retention depends on the civic projects and the story landing. [MEASURED + OPINION] |
| Replayability | 1 | **3** | One save, one town; weekly and seasonal rhythms only. Normal for the genre. [OBS] |
| Content depth | 3 | **8** | Six areas, 48 buildings, nine characters with stories, 46 unlocks, the Express, routes, county towns, four fairs, two crosswords. [OBS + SRC] |
| Technical stability | 4 | **8** | 0 game errors in the bot run (214 sessions, level 58), the hand sessions and 15 test suites; save round trip exact; no network calls; frame times acceptable at 4× CPU slowdown. Minus the unreadable-save reset and untested native code. [MEASURED] |
| Professional polish | 3 | **6** | Mostly polished. Small copy slips, a backdrop seam, placeholder county towns, the icon mismatch, an under-celebrated crossword. [OBS] |
| App Store competitiveness | 3 | **5** | Good screenshots, art and premise; cannot be uploaded until configured; the icon promises a character the game does not deliver. [OBS + MARKET] |
| Commercial potential | 3 | **5** | Fair monetization in a crowded genre with a real hook for adult word-game players. Live-ops cadence and marketing are unknowns. [MARKET] |
| **Overall (weighted)** | **100** | **66 / 100** | |
| Personal enjoyment (separate, not weighted) | — | **7 / 10** | The first two hours are a 9. The first week is an 8. The long late stretch, relieved by the crossword and the writing, is a 5. |

**Why these weights:**

- The categories that decide whether a mobile game keeps players carry the most weight: core gameplay (8), progression (7), retention (6), plus economy, engagement, visuals and UI at 5 each. That is 46% of the total.
- Presentation (first impressions, art, animation, audio, atmosphere) is 22%.
- Technical and commercial readiness is 13%.
- Replayability is weighted 1 because this genre is played once, long.

No category is N/A. Native purchases, ads and cloud saves are not scored separately: they sit inside "App Store competitiveness" and "Technical stability" as untested items.

---

## 13. What the game does well (keep these)

- **The opening.** Hattie's first line, the three-step tutorial, a first build at 40 seconds and a full reveal at 2 minutes. Do not add anything in front of it.
- **Build, reveal, new face.** Every building belongs to someone, and each arrival comes with a line worth reading ("The sign out front says 'Larkspur Juncton'. One of us will have to fix that.").
- **The exact-level rule.** It turns merging into decisions: stop at the level the card wants.
- **Order cards and What's next.** The clearest guidance I have seen in the genre.
- **The crossword.** Written about the town; nothing like it in competing games. Build on it.
- **Honest monetization.** Coins buy energy first, odds are shown, ads are optional and capped, the story never stops behind a paywall. Reviews will reward this.
- **Contracts, storms, fires, the Workbench and steam.** The systems that change what you do in the yard, rather than what you collect.
- **The railway as a mechanic:** freight trains, the Express car by car, routes and the County Line.
- **Accessibility:** larger text, line symbols, light graphics, reduced motion, labelled controls.
- **Stability and offline play.** No errors, no network dependence.

**Do not change for the sake of it:** the art style, the writing voice, the merge rules, the order-card layout, the honest pricing.

---

## 14. Recommended improvements

Each recommendation lists the problem, the fix, how it fits, its expected effect, effort, risks and how to measure success. Effort: S = under a day, M = 2–5 days, L = 1–3 weeks.

### R1. Finish the release configuration (blocker)

- **Problem:** the release check fails 8 items: the RevenueCat key, AdMob app and rewarded ids on both platforms, native copies out of date. Signing team and crash reporting are unset. [MEASURED]
- **Fix:** create the RevenueCat project and AdMob apps, paste the ids into `www/native-bridge.js`, `Info.plist` and `AndroidManifest.xml`, run `npm run sync`, choose the team in Xcode, add a Sentry DSN.
- **Effect:** makes upload possible. **Effort:** S (owner's accounts). **Risk:** a wrong id fails silently; the check catches most. **Measure:** `node tools/check-release.js android` reports 0 to fix.

### R2. Test every native flow on a real phone (blocker)

- **Problem:** purchases, restore, rewarded ads, iCloud and Android backup, notifications and haptics have never run on a device. [UNTESTED]
- **Fix:** follow `docs/DEVICE-TEST-CHECKLIST.md` with sandbox accounts on one iPhone and one Android phone; then a TestFlight and internal-testing round with 5–10 players.
- **Effect:** avoids the most damaging launch reviews (lost purchases, lost saves). **Effort:** M. **Measure:** every checklist row passes on both phones.

### R3. Never overwrite an unreadable save

- **Problem:** an unreadable save is replaced by a new game without a word (Q1). [OBS]
- **Fix:** write each save to two slots in turn; on load, fall back to the other slot; keep an unreadable string under a separate key and tell the player "Your last save could not be read; we restored the one before it."
- **Integration:** `load()` and `persist()` only. **Effect:** protects months of play. **Effort:** S. **Risk:** none significant. **Measure:** a corrupted-save test restores the previous level.

### R4. Make Biscuit part of the game, or change the icon

- **Problem:** the icon's dog is an occasional walker who gives 15 coins. A player who downloads for the dog never meets him properly. [OBS]
- **Fix (preferred):** Biscuit is Hattie's dog. He is in the opening scene, sits by the order cards, and once a day "fetches" something into the yard (a parcel, a coin pouch, a part for a card that needs it). Give him a reaction at each reveal. **Alternative:** redraw the icon around Hattie and the water tower.
- **Integration:** existing walker, face art, parcel and gift systems. **Effect:** a mascot ties the icon, store page and game together; daily fetch is a gentle reason to open the app. **Effort:** M. **Risk:** another daily reward; keep it small. **Measure:** store conversion (icon A/B test in App Store Connect and Play Console), day-1 retention.

### R5. Celebrate the crossword and add a streak

- **Problem:** solving the daily mini shows one line under the yard; the sheet still says "Days solved: 0" (Q6). The game's most original feature has its weakest payoff. [OBS]
- **Fix:** on solve, animate the stars, flash the grid, show "Solved in 1:42 · 3-day streak" with the reward, and offer a spoiler-free share grid. Keep a streak that a missed day pauses rather than resets.
- **Integration:** the crossword sheet and save only. **Effect:** a daily ritual that brings word-game players back and spreads by word of mouth. **Effort:** S–M. **Risk:** streak pressure; the pause rule softens it. **Measure:** share of daily players who solve the mini; day-7 and day-30 retention of solvers versus non-solvers.

### R6. Spread the early unlocks and quiet the tips

- **Problem:** levels 3–13 add a new system every level, and tips stream under the yard while crate taps overwrite them (section 2). [OBS]
- **Fix:**
  - Fold festival tickets into This week (R8), so level 8 brings no new screen.
  - Let salvage crates (14) simply appear on Rosa's shelf, and town events (11) simply happen, without a level-up card each.
  - Show at most one tip per session on the first day.
  - Show crate descriptions on long press only.
- **Effect:** a calmer first day and fewer feature screens per level. **Effort:** S–M. **Risk:** the first day has fewer "new" moments; buildings and people already fill it. **Measure:** day-1 retention; Town Board opens per session; tutorial-stage drop-off.

### R7. Give levels 35–57 something to see

- **Problem:** From level 30 a level takes about 1.5–1.8 days of play (level 30 on day 10, level 57 on day 53), and the 40 town buildings are all restored by about level 40. After level 46 only two unlocks remain (48, 50), and 15 of the 24 unlocks from 25 to 50 are perks. [MEASURED + SRC]
- **Fix (pick two):**
  - **County towns in the town view:** every county building restored appears in a small vista on the town strip, with art for each town (R11).
  - **A third yard action around level 35:** for example, tools that wear out and must be repaired with a part, or a "night freight" that wants two lines at once.
  - **Lower the XP needed for levels 35–45 by about 10%.**
- **Effect:** the slowest stretch gets visible progress. **Effort:** M–L. **Risk:** content cost; keep the new action as simple as the Workbench. **Measure:** retention between levels 35 and 45; days per level in a bot rerun.

### R8. Fewer goal lists

- **Problem:** daily tasks, weekly challenges and festival tickets reward the same play three ways on one page. [OBS]
- **Fix:** one weekly track: daily tasks fill it, challenges are milestones on it, prizes sit along it.
- **Effect:** one bar to follow. **Effort:** M. **Risk:** re-balancing prize totals. **Measure:** This week page opens and prizes collected per week.

### R9. One-tap collecting

- **Problem:** Town Board "Collect" opens a page that needs a second Collect (Q7). [OBS]
- **Fix:** collect in place; keep "View" for pages with choices.
- **Effort:** S. **Measure:** taps per reward collected.

### R10. Rewards that grow with the player

- **Problem:** achievement tiers pay 40 coins at level 57 (Q9). [OBS]
- **Fix:** scale achievement coins with the same price factor used for other prizes, or pay in energy.
- **Effort:** S. **Measure:** achievement collection rate late.

### R11. Finish the county town art

- **Problem:** eight county towns use placeholder outlines (`21-county-towns.jpg`). [OBS]
- **Fix:** a small skyline per town, two states (empty, restored), in the existing style.
- **Effect:** the endgame looks finished; screenshots for updates. **Effort:** M (art). **Measure:** county order deliveries after level 30.

### R12. Small fixes for polish

- Silver Lake backdrop seam (Q2); rename the county town "Silver Lake" (Q3); "1 coin" (Q4); whole numbers in reveals ("6.8 coins an hour"); achievements count (Q5); lucky wheel free first spin (Q8); energy bolt on the energy sheet; switches in settings; shorter level-up text ("+19 energy, +30 coins").
- **Effort:** S in total. **Measure:** none needed beyond a check.

### R13. Warmer music

- **Problem:** four synthesized cues for months of play. [SRC]
- **Fix:** license or commission two or three short recorded tracks (fiddle, piano, harmonica); keep the synthesized cues for events; add music and effects volume sliders.
- **Effort:** M (cost, not code). **Risk:** file size; use compressed loops. **Measure:** share of players who turn music off.

### R14. A little more motion

- **Problem:** the yard is static between taps; the town view's sky is empty. [OBS]
- **Fix:** a gentle bob on ready crates, a breeze on high-level parts, Biscuit crossing the yard; the Express crossing the town view sky line in the evening; weather in the town view.
- **Effort:** M. **Risk:** frame time on slow phones; respect light graphics and reduced motion. **Measure:** frame-time test stays within today's numbers.

### R15. Content after launch

- **New fair art each season** (four exist), then a fifth themed event in year one.
- **A seventh street** or a county town you can walk around, unlocked after the County Line.
- **More townsfolk chapters** for the people who arrive late.
- **Effort:** L each. **Measure:** returning players in the week after each release.

## 15. Prioritized development roadmap

### Priority 0: critical (before upload)

| Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R1 Release configuration | 8 release-check failures | Fill in ids and keys, sync, sign | Purchases and ads work | Low | S (owner) | Store, RevenueCat and AdMob accounts | `check-release.js android`: 0 to fix |
| R2 Device test | Native flows never run | Checklist on one iPhone and one Android phone, then a small beta | No lost purchases or saves at launch | Medium | M | R1 | Every checklist row passes on both |
| R3 Safe saves | Unreadable save replaced silently | Two save slots, fallback, message | Protects progress | Low | S | none | Corrupted-save test restores the previous save |

### Priority 1: high-impact improvements

| Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R4 Biscuit or icon | Icon dog barely in the game | Biscuit in the story, the yard and a daily fetch; or a new icon | Store conversion, charm | Medium | M | Art for poses | Biscuit appears in session 1 and daily |
| R5 Crossword payoff and streak | Solving shows one line | Celebration, streak with pause, share grid | Daily ritual, word of mouth | Low | S–M | none | Solve shows stars, streak and reward in the sheet |
| R6 Calmer first day | A system per level, streaming tips | Fold, hide or defer three unlock cards; one tip a session | Day-1 retention | Low | S–M | R8 for festival | At most 7 unlock cards before level 14 |
| R7 Late-game visible progress | From level 30 a level takes about 1.5–1.8 days of play (level 30 on day 10, level 57 on day 53), and the 40 town buildings are all restored by about level 40. | County vista, a yard action near 35, or XP trim | Month-one retention | Medium–High | M–L | R11 for the vista | Bot rerun: L35–45 under 1.2 days a level, or a visible change each level |
| R9 One-tap collecting | Double Collect | Collect in place | Fewer taps | Low | S | none | Each reward is one tap from the board |

### Priority 2: quality and polish

| Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R8 One weekly track | Three goal lists | Tasks fill one track with challenge milestones | Simpler page | Medium | M | Re-balance prizes | One bar on This week |
| R10 Scaled rewards | Achievements pay 40 coins late | Scale with level | Rewards feel worth it | Low | S | none | Tier rewards rise with level |
| R12 Small fixes | Seam, name clash, plurals, counts, wheel, icons, switches, level-up text | Fix each | Professional finish | Low | S | none | Each item checked on screen |
| R13 Warmer music | Four synthesized cues | Two or three recorded tracks; volume sliders | Atmosphere, less fatigue | Low code, some cost | M | Licensing | Tracks play; sliders work |
| R14 More motion | Static yard, empty sky | Idle motion, Biscuit, the Express in the sky, weather | Feels alive | Medium | M | R4 for Biscuit | Frame-time test no worse than today |

### Priority 3: content expansion

| Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R11 County town art | Placeholder outlines | Eight skylines, empty and restored | Endgame looks finished | Medium (art) | M | none | All eight towns drawn |
| R15a New fair art each season | Four fairs repeat yearly | New parts and prizes per season | Reasons to return | High | L | Art | A new fair each quarter |
| R15b More chapters | Late arrivals have less story | Chapters for Otis, Ida, Tomás, Cornelius | Story for month two | Medium | M per person | Writing | Each has a three-part story |

### Priority 4: future opportunities

| Recommendation | Current problem | Proposed solution | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|
| R15c A seventh area | Map ends at Silver Lake | A walkable county town after the County Line | Long-term goal | High | L | R11 | New area with eight buildings |
| Crossword sharing and archive | Puzzles vanish | Share grid; past puzzles for coins | Word of mouth | Medium | M | R5 | Share sheet opens with a grid |
| Cross-device sync beyond iCloud | iPhone and Android separate | Optional account sync | Players on two devices | High | L | Backend | Same save on both |

### Highest impact for least effort

1. **R3 Safe saves** (S): protects every player's progress.
2. **R5 Crossword payoff** (S–M): makes the most original feature feel like an event.
3. **R9 One-tap collecting** (S).
4. **R12 Small fixes** (S): removes most of what a reviewer would screenshot.
5. **R10 Scaled rewards** (S).
6. **R6 Calmer first day** (S–M).

### The 10 changes that together improve the game most

1. R1 Release configuration
2. R2 Device test
3. R3 Safe saves
4. R7 Late-game visible progress
5. R5 Crossword payoff and streak
6. R4 Biscuit in the game (or a new icon)
7. R6 Calmer first day
8. R12 Small fixes
9. R11 County town art
10. R13 Warmer music

---

## 16. Final verdict

1. **Is the game genuinely fun?** Yes. The first week is a steady stream of reveals, new faces and small decisions, and the writing makes each one land. After about level 35 the fun is quieter: progress depends on energy, and each level mostly adds a perk.
2. **Easy to learn, difficult to master?** Easy to learn, yes. Difficult to master, no: the skill is using energy well. That suits the audience; depth comes from goals, story and the crossword.
3. **Enough variety for long-term interest?** More than most games in the genre: storms, fires, the Workbench, steam, contracts, routes, fairs, two crosswords. The yard itself changes little after level 41.
4. **Does progression feel meaningful?** To level 30, very much: buildings, people, streets and chapters. From 35, progress is real but less visible.
5. **Distinct identity?** Yes: the railway, the townsfolk, the agent's dilemma and the crossword.
6. **Does it look and feel professionally developed?** In stills and in its interface, yes. In motion, a little less than the leaders. The unfinished release setup is the main sign it is not yet a shipped product.
7. **Would I download it?** Yes, from the screenshots and premise.
8. **Would I keep playing voluntarily?** For a month or more, at least for the crossword and the story.
9. **Would I recommend it?** Yes, to adult cozy and word-game players.
10. **Would I spend money?** The no-ads purchase, to support a fair game; possibly the starter pack. Not coin packs: coins were never what I lacked.
11. **Ready for an App Store release?** **Not today**: the release check fails 8 items and native purchases and ads are untested. Once those pass, **yes**: the game is a release candidate.
12. **What prevents it from being exceptional?** A late game that relies on percent perks and waiting, and presentation (motion, music, the endgame art) that is a step below its writing.
13. **Single biggest weakness:** the late game's visible progress after level 35.
14. **Single biggest strength:** the townsfolk and their writing, inside a restoration loop that makes every build belong to someone.
15. **What would elevate it?** Make every late level show something; turn the crossword into a celebrated daily ritual; give the icon's dog a place in the story; warmer music and more motion.
16. **Realistic commercial potential after the improvements [MARKET, no figures]:** a well-reviewed niche title among adult cozy-merge and word-game players, growing by word of mouth and honest monetization. Competing head-on with the category leaders would need a steady live-ops cadence and marketing spend beyond what this assessment can judge.

### Ratings

| | Score |
|---|---|
| **Current overall** | **66 / 100** |
| **Personal enjoyment** | **7 / 10** |
| **Potential overall** (after P0 and P1) | **about 71 / 100** |

**Assumptions behind the potential rating:**

- The release configuration and native flows pass on device (R1, R2), and saves are protected (R3). App Store competitiveness 5 → 7, stability 8 → 9.
- Late levels show visible progress (R7). Pacing 6 → 7, retention 6 → 7.
- The crossword gets its payoff and streak (R5). Engagement 7 → 8, originality 6 → 7.
- Biscuit joins the game or the icon changes (R4). First impressions 8 → 9.
- The first day is calmer and collecting is one tap (R6, R9). Onboarding 7 → 8, UI 7 → 8.
- Commercial potential 5 → 6.

It does **not** assume new art beyond Biscuit, recorded music or more motion. Those P2 and P3 items (R11, R13, R14) are what would take it towards 80.

---

## Appendix A: evidence and how to reproduce

Everything is in `docs/evidence/v4/`.

| File | What it is |
|---|---|
| `playthrough-log.md` | The running log of both hand sessions and the late-game review |
| `01-…23-*.jpg` | Screenshots referred to in the report |
| `run-g/` | The bot run: level, session, spending and reward logs, screenshots at levels 22, 41, 45, 50, 57 and 58, `run.log` (level-ups by day) and `analysis.json` |
| `probe.json` | Screen sizes, accessibility, save round trip, corrupted save and network results |

To reproduce:

1. Serve `larkspur/www` on ports 8765 and 8766 (`python3 -m http.server`).
2. Tests: `node tools/tests/<name>.test.js` for each file in `tools/tests/`.
3. Release check: `node tools/check-release.js android`.
4. Frame times: `RUNS=3 node tools/perf-taps.js`. Loudness: `node tools/measure-loudness.js day`.
5. Bot run: `PROFILE=<empty dir> OUT=<out dir> TARGET=58 DAYS=90 node docs/evidence/v3/paired-runs-2/bot/bot.js` (it reads only what is on screen and acts only by taps and drags; it resumes from `OUT/state.json` if stopped).

## Appendix B: what was not tested

- Purchases, restore purchases, rewarded ads, the no-ads purchase, iCloud and Android backup, local notifications and haptics on a real device.
- Real-phone performance, battery use and memory over a long session.
- Listening to the music and effects.
- Levels beyond 58 in play; the mayor's chest beyond its first appearance; finishing the County Line.
- The weekly crossword's full solve, the museum's county exhibition, every street chapter's text, every fair.
- Players other than me and the bot: no real-player data exists yet.

## Appendix C: change since the 9 December assessment

This assessment was made without reference to the earlier one, as the brief asked. For the owner's benefit, here is how the scores moved. Both used the same categories and weights.

| Category | 9 Dec | 20 Dec | Main reason |
|---|---|---|---|
| Onboarding | 6 | 7 | The rules carousel is gone; guide cards arrive in play |
| Core gameplay | 7 | 7 | Same loop; the Workbench and steam add actions |
| Gameplay depth | 5 | 6 | Coal, contracts, decorations and gold leaf add choices |
| Gameplay variety | 4 | 6 | Storms, fires, Workbench, steam, crossword, routes |
| Progression and pacing | 4 | 6 | Levels 30–57 take about 1.6 days each instead of 2–4; level 57 on day 53 in this run |
| Resource balance | 4 | 6 | Coins buy energy openly; late coin sinks |
| Animation | 5 | 6 | Walkers, parallax, coin flights |
| Mobile usability | 6 | 7 | Larger touch targets, readable labels at 320 px |
| Music and sound | 5 | 6 | Loudness fixed (−24.5 → −15.8 LUFS), street ambience |
| Atmosphere | 6 | 7 | A living town |
| Player engagement | 6 | 7 | The story question moved to level 6 |
| Player retention | 5 | 6 | Faster late levels, daily crossword |
| Content depth | 7 | 8 | County towns, routes, postcards, daily mini |
| **Overall** | **59** | **66** | |

Unchanged: first impressions 8, ease of learning 8, difficulty 6, visual quality 7, art direction 8, UI/UX 7, originality 6, replayability 3, stability 8, polish 6, App Store competitiveness 5, commercial potential 5. The release configuration, the biggest remaining gap, is the same as on 9 December.
