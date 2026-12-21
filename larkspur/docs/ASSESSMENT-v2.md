# Larkspur Junction: independent playthrough, quality assessment and improvement strategy

> **Status:** the P0 and P1 recommendations have since been implemented on this branch (see `docs/RESULTS-v2.md`, which also has two corrections to this document), and so have P2 and P3, with Silver Lake as the R5 pilot town (see `docs/RESULTS-v3.md`). The text below is unchanged.

*Assessment of the build in `www/index.html` as it stands on this branch. Written as if by a new player meeting the game for the first time, with five perspectives: casual player, experienced mobile gamer, game designer, QA/UX specialist and market analyst. The game was not modified during this evaluation.*

## How to read this document

Every claim carries one of these labels:

| Label | Meaning |
|---|---|
| **[Played]** | I saw it myself while playing by hand, in a phone-sized browser, tapping and dragging like a player |
| **[Run]** | Seen in the long fresh-save run (see Method). The run plays only through the screen: taps, drags and buttons. It never edits the save or calls game functions |
| **[Probe]** | Seen in a targeted test I ran to check one behaviour (screen sizes, throttled CPU, tutorial edge cases and so on) |
| **[Code]** | Found by reading the source, usually to explain something seen in play |
| **[Assumption]** | Something I believe but could not test here |
| **[Opinion]** | My judgement as a player or designer |
| **[Market]** | A prediction about how the game would do in the market |

### Method and limits (read this first)

- **Hand play** [Played]: about 25 minutes of real-time play from a brand-new save, in a 390×844 touch browser. It covered the title screen, the intro, the tutorial, the first restoration and the menus, and ran until the first energy wall. I also tapped through mid-game screens on saves the run produced at levels 20, 25 and 30, without changing them.
- **The long run** [Run]: reaching level 56 by hand means about 10 to 15 days of energy-gated play, which this session cannot do in real time. So I wrote a scripted player that taps and drags through the screen like a person. It merges, fills cards, opens sheets, answers prompts, collects gifts and buys with coins, but never spends real money. Between sessions it waits for energy to refill on a simulated clock.
  - It took a fresh save (seed 11) to **level 62** with **zero script errors**. It took a screenshot of every level and of each new kind of popup, 166 in all.
  - It plays more efficiently than a person and takes about 5 sessions a day, so its **day counts are a lower bound**. A typical player would take roughly 1.5 to 3 times as many days. [Assumption]
  - Its sense of fun is mine, from the screenshots and from playing the same screens by hand.
- **Audio** could not be heard in this environment. The audio section reports what exists and leaves quality unscored (N/A).
- **The native iOS wrapper** (Capacitor) is not in this repository. Orientation lock, haptics, notifications, in-app purchases and ads were not tested. Anything about them is labelled [Assumption].

---

## 1. Playthrough

### 1.1 Running log

Days are in-game days on the simulated clock (session starts). Each "session" is the run playing until energy runs out and nothing useful is left to do.

| When | Level | What happened | Source |
|---|---|---|---|
| 0:00 | 1 | Cold start in 172 ms. Title screen: painted railway town at dusk, logo "Larkspur Junction", tagline "Merge parts. Rebuild a railway town." and "Tap to play". | [Played][Probe] |
| 0:05 | 1 | Hattie Bell, stationmaster: "So you're the agent they sent to close us down. I'm Hattie Bell… These days I'm also the whole town." A four-line intro with a real hook. | [Played] |
| 0:30 | 1 | Three-step tutorial with a pointing hand: tap the tool cabinet, drag a twin onto a twin, press Build. The first restoration, the Water Tower, plays a full-screen before-and-after wipe and the town gains a flag and a dog. About 30 seconds from first tap to first reward. | [Played] |
| 0:40 | 1 | A freight train arrives during the tutorial wanting the same wrench, so two green buttons light up at once (Build and Load). Confusing for a moment. | [Played] |
| 1:00 | 2 | A level banner appears on top of the daily-gift sheet, which opened by itself. Toast "Well done…" sits over the XP bar and the Next button for about 5 s. | [Played] |
| 2–5 min | 2–3 | Clean loop: tap crates, merge, fill cards. Gold borders mark parts that are needed, ticks appear on the cards, and you get "Combo ×4 +1" and "New for the album: Chair +3 coins". Gus asks for a hammer just after I used my hammer on the Depot. | [Played] |
| 5 min | 3 | Daily tasks open. "Earn and grow" in the menu lists about 15 earning systems already, which is a lot to take in. | [Played] |
| 7–8 min | 4–5 | **First energy wall.** Energy at 0, refill 1 per 2 min, "full again in 3 h 39 min". The out-of-energy sheet offers coins for energy, a rewarded ad, a starter pack at $1.99, and coin packs at $0.99 and $4.99. | [Run][Played] |
| Day 0.1 | 5–7 | Lucky wheel, workshop and rush orders unlock, one per level, each with its own "Level N!" card and a "Show me" link. New townsfolk Rosa, Pearl and Abel each get a short scene ("You're handy. For a desk type." — Gus). | [Run] |
| Day 0.3–1 | 8–10 | Weekly festival (the Harvest Fair, ticket ladder), seasonal events, town bank. At level 10 a **24-hour "Welcome bundle" at $2.99** appears on the energy sheet. Streets change: Front Street, then Fairground Row (carousel, Ferris wheel, fire hall). | [Run] |
| Day 1–2 | 11–15 | Events (crows, gold rush), Gus's night shift, contracts (pay a deposit, deliver by a deadline), salvage, townsfolk stories. Golden parts and longer freight trains. 26 of 40 buildings restored by level 15. | [Run] |
| Day 2–4 | 16–19 | Storms and lightning rods, the town notice, master workshop, weekly challenges. **All 40 buildings restored at level 19, day 4.** "The whole town is open again." | [Run] |
| Day 4–7 | 20–30 | The street row is now permanent: Evening Express (build an 8-car train, 3 stages a car), county orders, freight. Building upgrades (flower beds, lamp, plaque, vehicle, string lights), "open for business" requests, contracts. Fires from level 20. | [Run] |
| Day 7–10 | 31–38 | Crate level 8, a bigger shed, museum (35), gilding (38). The loop is now county orders plus freight plus Express stages, with coins piling up between big spends. | [Run] |
| Day 10–16 | 39–50 | Second contract slot (39), grand festival (42), luckier merges (44), county charters (45), richer till (48). The Express is finished at **level 48** (day 15). Route legs appear ("To Copper Hill", Run 24k–40k coins). The Winter Lights seasonal fair runs. Peddlers and gold rushes break things up a little. Level 50: "Mayor of Larkspur… Every unlock is open. Each new level brings a mayor's chest." | [Run] |
| Day 16–19 | 51–56 | No new features. Each level is about 3,200 actions of county orders, freight and requests. Civic projects ("Gas lamps on Front Street", "Fairground lights", 12k–18k coins) and route legs fill the coin-sink slot. 1 story line in 6 levels. **Level 56 on day 19.1.** | [Run] |
| Day 19–22 | 57–62 | Same as 51–56: mayor's chest per level, county orders, civic projects. Level 62 on day 22.0. 109,916 actions, 111 sessions, **0 errors**. | [Run] |

### 1.2 Pace of the run (fresh save, seed 11)

| Level | In-game day | Sessions | Buildings restored | Express cars done |
|---|---|---|---|---|
| 5 | 0.13 | 2 | 4 | 0 |
| 10 | 0.97 | 6 | 14 | 0 |
| 15 | 1.98 | 11 | 26 | 0 |
| 20 | 4.12 | 22 | 40 | 0 |
| 25 | 5.54 | 30 | 40 | 2 |
| 30 | 7.15 | 37 | 40 | 4 |
| 40 | 10.99 | 56 | 40 | 5 |
| 50 | 16.13 | 82 | 40 | 8 |
| 56 | 19.13 | 97 | 40 | 8 |
| 62 | 22.03 | 111 | 40 | 8 |



---

## 2. First impressions and onboarding

**What a new player sees in the first 60 seconds** [Played]:
1. A title screen of real quality: warm dusk palette, a steam train, lupins in the foreground, and "Tap to play". It looks like a paid game.
2. Four lines from Hattie Bell that set up a premise you rarely get in merge games. You are the agent sent to close the town, and she talks you into saving it. The portrait art is consistent and characterful.
3. A three-step tutorial (tap the generator, merge, build) that is genuinely short. I was restoring my first building about 30 s after the title.
4. The first reward lands hard: a full-screen ruin-to-restored wipe, "RESTORED Water Tower, earns 5 coins an hour", and a returning resident (Gus) with a three-line scene.

**Friction points** [Played][Probe]:
- **Two green buttons in step 3.** If a freight train is in and asks for the same part, Build and Load both turn green. The pointing hand settles it, but a new player has to think for a moment. [Played] In a separate probe the train had not arrived, Load did nothing, and the tutorial waited correctly. [Probe]
- **Popups stacking at level 2.** The daily-gift sheet opens by itself and the "Level 2" banner lands on top of it. Separately, a "Well done…" toast covers the XP bar and the Next button for about 5 s.
- **Information load.** By level 3 the "Earn and grow" sheet lists about 15 systems. The game paces *unlocks* well, one feature per level, each with its own card and a "Show me" link, but this sheet undoes that pacing by showing everything at once.
- **Skip works.** Skip at step 1 left the game in a valid state with no errors. Mashing taps during the first reveal also caused no stuck overlay. [Probe]

**Verdict** [Opinion]: one of the better merge-game openings I have seen. The hook, the art and the first reveal arrive inside a minute. The main weakness is a slightly busy level 2.

---

## 3. Core mechanics

| Mechanic | How it works | Assessment |
|---|---|---|
| **Merge yard** | 7×6 grid (42 cells). Generators ("crates") make level-1 parts of a line (tools, wood, seeds, oil, sewing, pantry…). Drag two equal parts together to make the next level. | Responsive, with clear level numbers on every part and gold borders on parts some card needs. Drag and drop worked first time on touch. [Played] |
| **Work-order row** | Three cards above the yard: building stages, freight trains, townsfolk requests, later the Evening Express, county orders and contracts. Each card shows the parts it needs with ticks. | The heart of the game and well readable. Cards that cost coins as well as parts show a grey button when you are short. [Played][Code] |
| **Energy** | Each crate tap costs 1. 100 to start, the cap grows with level (160 by L30). Refill 1 per 2 min. Coins, ads and IAP top it up. | Standard genre gate. The first wall comes at **7–8 minutes**, around level 4–5. [Run] |
| **Coins** | Earned from cards, the town till (restored buildings earn per hour, capped), merges, gifts and festivals. Spent on building stages, upgrades, the workshop and energy. | Coins rarely block anything before the town is finished (5% or less of steps at levels 6–20). Afterwards the big coin sinks (Express stages, route legs, civic projects) sit grey on the order row: a card had all its parts but not enough coins on 36% of steps at levels 21–30, rising to **93% at levels 51–62**. [Run] |
| **Restoration** | 40 buildings on 5 streets, 2 stages each. Each finished building does a full-screen reveal early on, a short one later. | The best part of the game. Each street has its own look and every building has art for both ruin and restored states. [Run] |
| **Townsfolk** | Named characters with portraits, short scenes, requests, friendship levels and multi-part stories. | Writing is warm and specific. More could be done with them: requests are mostly "give me X". [Opinion] |
| **Meta systems** | Daily gift (7-day ladder that resets on a missed day), daily and weekly tasks, lucky wheel, weekly festival tickets, seasonal fair, contracts, workshop crate upgrades, building upgrades, museum, achievements, album, town notice rules, storms, fires and crows. | Broad and well paced (one per level up to L50). By the mid-game there are many overlapping currencies and timers. [Run][Code] |
| **Evening Express** | After the town is finished: build an 8-car train, 3 stages a car, each car a permanent bonus. | The intended late-game spine. Each car is a stage card and nothing more. There is no new space and no reveal on the scale of a building. [Run] |

---

## 4. Level-band analysis

Figures per band are from the run [Run]. "Blocked" is the share of steps where some card had every part it needed but the player could not afford its coin price (a grey Build/Run button). That is the moment of "I did the work and it still says no".

| Band | In-game days | Actions per level | New features | Restorations (reveals) | Story lines | Blocked | Main card types |
|---|---|---|---|---|---|---|---|
| 1–5 | 0–0.13 | 96 | tasks, upgrades, wheel | 4 buildings (8 reveals) | 10 | 16% | buildings, first trains and requests |
| 6–10 | 0.13–0.97 | 355 | workshop, rush, festival, seasons, bank | 10 buildings | 12 | 3% | buildings |
| 11–20 | 0.97–4.1 | 954 | events, night shift, contracts, salvage, stories, storms, notice, master workshop, weekly, fires | **26 buildings: town finished at L19** | 33 | 5% | buildings, then county orders appear |
| 21–30 | 4.1–7.2 | 1,496 | warehouse, bold contracts, bigger market, decorations, Express cars 1–4, polish, 4th task, county | 0 | 54 | 36% | county 87, requests 57, freight 44, Express 10 |
| 31–40 | 7.2–11.0 | 1,752 | crate 8, bigger shed, museum, gilding, 2nd contract, Express car 5 | 0 | 21 | 57% | county 117, requests 73, freight 65 |
| 41–50 | 11.0–16.1 | 2,529 | grand festival, luck, charters, richer till, mayor, Express cars 6–8, routes | 0 | 12 | 67% | county 202, requests 116, freight 92 |
| 51–56 | 16.1–19.1 | 3,191 | none (mayor's chest each level) | 0 | 1 | **93%** | county 188, requests 92, freight 81, civic 3 |
| 57–62 | 19.1–22.0 | 3,545 | none | 0 | 2 | 92% | county 224, requests 124, freight 109, civic 4 |

### Band 1–5: the hook (excellent)
- **Casual player**: "I fixed a water tower in 30 seconds and a man came home." Every 1–2 minutes there's a reveal or a new face. [Played]
- **Experienced mobile gamer**: standard merge-2 grammar, very well executed. The first energy wall at 7–8 minutes is on the early side. Genre leaders usually let a first session run 10–15 min. [Run][Opinion]
- **Designer**: 16% blocked here comes from early building costs (35–100 coins) against a 100-coin start. It's short and teaches that coins matter. [Run]
- **QA/UX**: popups stack at level 2 (Q5, Q6, Q7). [Played]

### Band 6–10: the best stretch (very good)
- A new street (Fairground Row: carousel, Ferris wheel, fire hall), a new system each level, each explained, and coins rarely in the way (3%). [Run]
- First monetisation pressure: a 24-hour Welcome bundle ($2.99) on the energy sheet at level 10. Placed fairly, after real investment. [Run]
- **Market analyst**: this band determines D1 retention. It is strong. [Market]

### Band 11–20: climax (good, slightly overloaded)
- 26 buildings across the last three streets (Orchard Lane, Harbor Row, Summit Road) in about 3 in-game days. Ten new systems in ten levels, several of them interruptions (storms, fires, crows). [Run]
- **Designer** [Opinion]: the game spends its main goal too quickly. A real player probably finishes the town in their first or second week (day 4 for the scripted player). After that there is nothing left to restore.
- **Casual player**: the restored town with bunting, open signs and parked cars is a lovely payoff. [Run]

### Band 21–30: the second act begins (adequate)
- The work-order row changes to Express, county order and freight. The Express's first cars come quickly. Building upgrades and "open for business" requests keep the street changing. [Run]
- Blocked jumps to 36%: Express stages cost thousands of coins and sit grey on one of only three card slots. [Run]
- Story is still frequent (54 lines): townsfolk stories carry this band. [Run]

### Band 31–40: grind sets in (weak)
- 1,752 actions a level and 57% blocked. New features are mostly numeric (crate level 8, a bigger shed, a second contract) or ask for things you already have (museum donations, gilding). [Run]
- **Experienced gamer** [Opinion]: "I'm filling the same county orders for towns I never see."

### Band 41–50: the Express finishes, quietly (weak)
- The last Express car is done at level 48. It's a tick in a sheet, not a moment. Route legs (24k–40k coins) take the coin-sink slot. The level-50 "Mayor of Larkspur" card is the last unlock and closes with "Every unlock is open". [Run]
- 2,529 actions a level. A player at, say, 400 actions a day needs about 6 days per level here. [Assumption]

### Band 51–56: maintenance (poor)
- No new features, no reveals, one story line in six levels. 3,191 actions a level. **A card is blocked by coins on 93% of steps.** The left slot holds a civic project or route leg costing 12k–40k coins, permanently grey while you save. [Run]
- **Casual player**: "It's still pretty, but nothing happens." **Designer**: the loop runs on rewards with no goal behind them. [Opinion]

### Band 56+ (57–62): more of the same
- Identical to 51–56 (92% blocked, 2 story lines, 3,545 actions a level). Civic projects add lamps and lights to the streets, which is the only visible change. [Run]
- **Is there meaningful content past 56?** Civic projects and routes continue, but there is no new place, character or mechanic. I stopped at 62 because six levels showed nothing new. [Run][Opinion]

---

## 5. Visuals

- **Art direction** [Played][Run]: painted Americana with a consistent warm palette. 221 art files ship with the game: every building has ruin and restored art, every part line has 8 tiers, and there are character portraits with happy and surprised expressions. The title screen and the street views are the strongest assets. This is the game's biggest selling point. [Opinion]
- **Street scenes**: buildings visibly change with upgrades. Flower beds, lamps, plaques, a parked vehicle, string lights, "OPEN" signs and bunting all show on the street, which is a good long-term payoff. The town at night (lit windows, glow) appears late on. [Run]
- **Parts**: clean, readable icons with level badges. There is an optional "line symbols" mode for colour-blind players. [Probe]
- **Weaknesses**:
  - The yard background is plain dirt for the whole game and never changes with progress. [Run]
  - Bottom sheets are text-heavy cream cards, which feels functional rather than festive (Workshop, Contracts, Today). [Run]
  - The Express cars are small line icons in a sheet rather than a train you watch grow on the street. [Run]
- **iPad** [Probe]: the game draws as a phone-width column centred on a blue-grey field. It works, but doesn't use the tablet screen.

## 6. UI/UX

**Strong** [Played][Run]:
- The top bar (energy, coins, house count, gift, menu) and the XP bar are simple.
- The work-order cards show ticks per part.
- "Next" opens a "What's next" sheet with one best step and a Go button, a good antidote to the system sprawl.
- Every unlock gets a card with "Show me".
- The tidy button sorts the yard.
- Idle hints point at a mergeable pair after about 6 s of no input. [Code]

**Weak**:
1. **Too many sheets, all alike.** By level 20 there are Today, Tasks, Workshop, Contracts, Festival, Building, Express, Museum, Album, Achievements and Earn. They all use the same cream style, so it is easy to lose your bearings. [Run][Opinion]
2. **The menu is hard to close on small phones.** The only close control, "Back to the yard", is the first item in a long list. Once you scroll down (on an iPhone SE, or with larger text) it is off screen. Tapping outside or pressing Escape does nothing. [Probe][Code]
3. **Small touch targets.** The street arrows are 19×20 px, the XP bar is 14 px tall, Next is 68×30 and the level star is 32×32, all below the 44-pt guideline. [Probe]
4. **Stale or wrong text**:
   - "Level undefined" on locked upgrades.
   - "Coming up: the express mail car at level 31" after the mail car is already built.
   - The menu says the Express starts "from level 25" when it actually started at level 20–21.

   See section 9. [Run][Code]
5. **Small-phone fit** [Probe]: at 320×568 the yard cells are 30 px and the page still fits without scrolling. At 375×667 the cells are 41 px. In landscape (844×390) the page scrolls, with the yard below the fold. Fine if the native app locks portrait. [Assumption]
6. **Accessibility** [Probe]:
   - Positives: larger-text and line-symbol options, a `prefers-reduced-motion` stylesheet, an `aria-label` on all 42 yard cells, and alt text on images.
   - Not tested: VoiceOver flow end to end.

## 7. Audio

**N/A for quality: I could not listen in this environment.** What exists [Code]:
- All sound is **synthesised at runtime** with WebAudio. There are no audio files in the build.
- 28 distinct sound effects: merge, spawn, build, restored, street, train, coin, combo, level, lucky, thunder, crow, talk, and others.
- Two composed pieces: a 32-bar "town theme" in G major (oom-pah bass, A-A-B-A) and a 32-bar "evening waltz" in D major (music box over harp and pads), with harmony and gentler variations on repeats.
- Sound and music each have an on/off toggle in the menu.

[Opinion] Synthesised audio is a reasonable cost choice, but it rarely sounds as polished as the art. A short recorded set (merge, restore, level-up, the train, one theme) would match the visual standard. Test this on a device before launch.

---

## 8. Engagement and retention

| Question | Answer | Basis |
|---|---|---|
| Would I continue after the first session? | **Yes.** The first 8 minutes deliver a hook, 4 restorations, 4 characters and a clear goal (40 buildings). The energy wall comes with a reason to come back: the till, the daily gift, the next building. | [Played][Opinion] |
| Would I return tomorrow? | **Yes.** The daily gift ladder, daily tasks, a lucky wheel spin and a half-finished street are all waiting. These are standard hooks, well used. | [Run][Opinion] |
| Still interested after a week? | **Probably**, if I'm still restoring buildings. The town likely completes around week 1–2 for a person (day 4 for the scripted player). If it's already finished, interest drops noticeably. | [Run][Assumption] |
| Still interested after a month? | **Unlikely for most players.** Weeks 3–4 would be levels 35–50: county orders, freight and grey coin-sink cards, with almost no story. Only completionists and players who like the calm routine stay. | [Run][Opinion] |
| Would I continue past level 56? | **No**, not as a typical player. There are no new places, mechanics or story beats, and a mayor's chest each level isn't enough. | [Run][Opinion] |
| Would I recommend it? | **Yes, with a caveat**: "Beautiful, kind, well-made merge game. Enjoy restoring the town, and don't expect much once it's done." | [Opinion] |
| Strongest reason to continue | Seeing the next ruined building turn into a restored, characterful place, with its person coming home. | [Played][Run] |
| Strongest reason to stop | After the town is finished, nothing new is restored. Goals become coin totals you watch for days. | [Run] |
| Most likely abandonment point | **Levels 30–40** (in-game days 7–11 here, perhaps days 14–30 for a person): the Express is half-built, blocked moments pass 50%, and story lines fall away. A second, smaller drop is at the first energy wall (level 4–5, minute 8) for players who expected an endless session. | [Run][Assumption] |

**Expected retention** [Market]: likely strong at day 1 and reasonable at day 7. Weak at day 30 unless a second act exists. These are judgements from one play profile, not forecasts. R11 recommends a soft launch to measure them.

---

## 9. Technical QA

### 9.1 Stability and performance (measured)

| Check | Result | Source |
|---|---|---|
| Script errors over the long run, fresh save to level 62 | **0** page errors, 0 console errors | [Run] |
| Cold load, 390×844 | 172 ms to interactive (local file) | [Probe] |
| Cold load with the CPU throttled 4× (low-end phone stand-in), level 20 save | 571 ms | [Probe] |
| Frame times, 4× throttle, 500 frames while tapping crates and merging | median 16.7 ms (60 fps), 95th percentile 33.4 ms, worst 150 ms, 5 frames over 50 ms | [Probe] |
| JS heap at level 20 | about 10 MB | [Probe] |
| Network | **0 external requests**. Plays fully offline. | [Probe] |
| Save persistence | Saves after every action to local storage. Reopening the game resumed correctly in every probe. | [Probe] |
| Tutorial edge cases | Skip at step 1, pressing Load instead of Build, and mashing taps during the reveal all left the game in a valid state with 0 errors | [Probe] |
| Screen sizes | 320×568, 375×667, 390×844, 430×932 and 820×1180 all fit without horizontal scroll. In landscape the page scrolls. | [Probe] |

### 9.2 Bugs and defects

Severity: **High** blocks progress or loses data; **Medium** visibly wrong and seen by most players; **Low** cosmetic or rare.

| # | Bug | Location | Steps to reproduce | Expected | Actual | Severity | Suggested fix |
|---|---|---|---|---|---|---|---|
| Q1 | **"Level undefined"** on locked upgrades | Building sheet, Upgrades list, `openBuilding()` `www/index.html:2423` | Restore a building and reach the upgrade level (L4). Before any building has flower beds, lamp and plaque, open a restored building. | Lock text such as "After the heritage plaque" or "Unlocks with your first vehicle" | "Level undefined" next to the vehicle row ("Bank car") and the String lights row | **Medium**: every player sees it for many levels | Vehicle and string-lights unlock on a condition (`sprOpen` uses `ctxOn`), but the lock label prints `sp.lv`, which those entries lack. Show the `CTX` sentence instead. |
| Q2 | "Coming up: the express mail car at level 31" after the mail car is built | "What's next" sheet, `www/index.html:1998` | Finish Express cars quickly (they can arrive 2 levels after the previous car, `carLv` at line 2565). At L30, open Next. | Next unlock that is still to come | Announces a car already marked Done ✓ | Low | Make `nextUnlock` skip `xpN` entries whose car is already open or done, or base the text on `carLv`. |
| Q3 | The menu's "town complete" text says the Express starts "from level 25" | Menu, `#done` text, `www/index.html:834` | Restore all 40 buildings before level 25. Open the menu. | Matches what happens | The Express locomotive was already in progress at L20–21 | Low | Drop the level from the sentence ("Next, Larkspur builds an Evening Express…"). |
| Q4 | Menu cannot be closed once scrolled on small phones | `#menu`, `www/index.html:832-836` | iPhone SE size (375×667), larger text on. Open the menu and scroll to the toggles. | A close control always visible, tap-outside closes, Escape closes | "Back to the yard" is the first list item and scrolls away. No backdrop to tap. Escape ignored. | Low–Medium (UX) | Pin a close button in the header, and close on backdrop tap and Escape. |
| Q5 | Popups stack at level 2 | Level banner over the gift sheet | Fresh save. Finish the tutorial and reach L2 while the auto-opened gift sheet is showing. | One thing at a time | "Level 2" banner sits on top of the open sheet | Low | Queue the banner until the sheet closes, or hold back the gift auto-open until after the first level-up. |
| Q6 | "Well done…" toast covers the XP bar and the Next button for about 5 s after the tutorial | Toast, top of screen | Finish the tutorial | Toast below the top bar | Covers the progress UI that the tutorial just taught | Low | Shift the toast down, or shorten it. |
| Q7 | Two green actions during tutorial step 3 | Order row during the tutorial | Fresh save. Take long enough that the first freight train arrives asking for the same part. | Only the tutorial's target lights up | Build and Load both highlighted | Low | Keep the train out of the row until the tutorial ends, or dim it. |
| Q8 | Timers display badly and stall if the device clock goes backwards | `clock()` `www/index.html:3234` and any `until` timer | Play, set the device clock back several days, reopen | Timers clamp to their normal length | Freight train "Leaves in 10963:50" (minutes:seconds). It waits days. | Low (rare, self-inflicted) | Clamp `until - now` to the timer's normal length. Show hours past 60 minutes. |
| Q9 | Touch targets below 44 pt | Street arrows 19×20, XP bar 14 px, Next 68×30, level star 32×32 | Measure at 390×844 | At least 44×44 pt hit area | Smaller | Low–Medium (accessibility, App Store review notes) | Add invisible hit padding. |
| Q10 | A townsperson asks for the part you just used | Requests | Fresh save. Use a hammer on the Depot. Gus then asks for a hammer. | Requests feel considerate | Feels like busywork | Low (design) | Prefer parts the player has spare, or a different line. |
| Q11 | No warning when the game is open in two tabs (web build only) | Saving | Open the game in two tabs | Warn, or last-write-wins with a notice | Both run silently. The last tab to save wins. | Low; N/A for the iOS app | Leave it unless a web version ships. |
| Q12 | Landscape layout scrolls | Whole page | Rotate to 844×390 | Portrait lock, or a landscape layout | The yard is below the fold | Low if the native app locks portrait [Assumption] | Confirm portrait lock in the iOS project. |

No crashes, soft-locks, lost saves or economy exploits turned up in play or probes.

---

## 10. Identity and competitive positioning

- **Genre**: merge-2 with order fulfilment and town restoration. The same family as the big merge-and-decorate games (merge mansions and gardens), and the lighter "restore a place" titles.
- **What is distinctive** [Opinion]:
  1. **The setting**: an American railway town. Trains are both theme and mechanic (freight trains, county orders, the Evening Express). Most competitors use mansions, gardens, islands or detective plots.
  2. **The tone**: gentle, adult and witty without melodrama. There is no fake "fail" bait and no cliffhanger mystery.
  3. **Honest, readable systems**: every unlock explained, no confusing currencies early, no ads forced between levels.
  4. **Art quality**: title, streets and portraits are at the level of a well-funded studio.
- **Where it is weaker than the leaders** [Opinion][Market]:
  - **Narrative drive**: leaders hook with a mystery or a relationship arc. Here the story is gentle vignettes. Pleasant, but there's no "I need to know what happens".
  - **Live content**: leaders run weekly themed events with exclusive items. This game has a weekly festival, a seasonal fair and a town notice, but all are reward ladders on the same loop and none brings new art or a new place.
  - **Decoration freedom**: the street can be decorated (planters and so on), but there is no free placement. Leaders lean hard on expression.
  - **Late game**: once the town is finished (level 19–20 here), the remaining goals are cards and numbers. Section 4 has the details.
- **One-line positioning** [Opinion]: *"Merge parts, rebuild a whole railway town, and bring its people home: a calm, kind merge game with real craft."*

## 11. App Store and commercial potential

Everything here is a market judgement [Market] unless marked otherwise. No download or revenue figures are given, because none can be verified.

| Aspect | Assessment |
|---|---|
| Marketability | Easy to pitch in one image: a ruined railway town becoming a lively one. "Cozy", "kind" and "restoration" are popular store tags. |
| Target audience | Adults (roughly 30+), many of them women, who play calm merge and decorate games daily in short sessions. They also tend to spend the most in this genre. |
| First-impression appeal | High. The title art and restored street views would make strong store screenshots. [Played] |
| Visual competitiveness | On par with mid-to-upper titles in the genre for still images. Weaker in motion and event spectacle than the leaders. |
| Professional polish | High technically [Run]. Visible text bugs (Q1–Q3) and popup stacking at level 2 [Played] would be noticed by reviewers. |
| Download appeal | Good for anyone browsing cozy games. No famous brand or social hook. |
| Retention potential | Strong early (hook, reveals, daily ladder). Weak after the town is complete, around L20 [Run]. This is the deciding risk. |
| Organic growth | Limited. There are no social, sharing or friend features, so growth depends on store featuring and reviews. |
| Word of mouth | Positive among those who finish the town ("lovely and kind"), with little to talk about after it. |
| Likely positive reviews | Art, tone, no forced ads, fair energy, offline play, accessibility options |
| Likely negative reviews | "Nothing to do after the town is done", "grinding county orders", "everything costs thousands of coins late on". Possibly audio, if the synthesised sound falls short of the art. |
| Monetisation | Rewarded ads by choice, a one-time starter pack ($1.99), a 24-hour welcome bundle ($2.99) and coin packs ($0.99, $4.99) [Run]. Fair, but a low ceiling: no pass, subscription or event purchases. |
| Long-term viability | Depends on a second act and recurring content (R5, R9). As it stands, the game is a complete 2–3 week experience rather than an ongoing service. |
| Readiness | Technically ready. In content and polish, ready for a soft launch rather than a worldwide launch. |

**Stage classification: a beta-quality product, close to a release candidate.**
- **Already in place**: feature-complete, stable over a 62-level run, with store, privacy and accessibility screens.
- **Short of a release candidate**: the visible text and popup issues (P0), and a late game that likely cannot hold players for a month.

**What must change to compete with successful games in the category**:
1. A reason to keep playing after the town is finished: new places, not just new numbers.
2. Late coin sinks that feel like goals rather than grey buttons.
3. Recurring events that bring new art.
4. A story thread that pays off the opening hook.
5. Measured retention from a soft launch, to tune the economy.

---

## 12. Scores

**Scale**: 0–10, judged against commercial titles in the genre: 5 is a typical released title and 8 or more is genre-leading. Independent status earns no allowance.

**Weighting**:
- The 24 scorable categories carry weights summing to 100.
- Weight goes mostly to what decides whether a free-to-play casual merge game succeeds: core gameplay (9), retention potential (7), progression (6), and engagement, depth, economy and content depth (5 each).
- Presentation categories carry 3–4 each.
- Music and sound is **N/A**: I could not listen. Its weight is spread over the others.
- Personal enjoyment is reported separately and not weighted, as the brief asks.

| # | Category | Score | Weight | Justification |
|---|---|---|---|---|
| 1 | First impressions | 9.0 | 4 | Studio-quality title art, a hook line that sets up a story, a restored building inside a minute [Played] |
| 2 | Onboarding and tutorials | 8.0 | 4 | 3 short steps with a pointer, skippable, robust to misuse [Probe]. Level-2 popup stacking and a toast over the XP bar cost a point [Played]. |
| 3 | Ease of learning | 8.5 | 3 | One feature per level with a "Show me" card, and a "What's next" sheet. Only "Earn and grow" overloads. [Run][Played] |
| 4 | Core gameplay | 7.5 | 9 | Satisfying, readable merge-2: gold "needed" borders, ticks, combos, lucky merges, Tidy. Standard genre mechanics rather than new ones. [Played] |
| 5 | Gameplay depth | 5.0 | 5 | Few meaningful decisions: which card to serve, when to spend. Contracts (deposit and deadline) and storms add light risk. [Run][Opinion] |
| 6 | Gameplay variety | 5.5 | 4 | Many systems, but from level 30 nearly every action is "deliver parts to a card". County orders alone were 188–224 cards per band from 51 to 62. [Run] |
| 7 | Progression and pacing | 6.0 | 6 | Superb to L20 (a reveal every few minutes). Then 1,500 to 3,500 actions a level with no reveals at all from 21 to 62. [Run] |
| 8 | Difficulty balancing | 6.0 | 3 | Never frustrating, never challenging. Contracts are the only real pressure. The late game is slow rather than hard. [Run] |
| 9 | Resource and economic balancing | 5.0 | 5 | Fine to L20. After that coin sinks block a card on 36% to 93% of steps while balances swing between 2k and 40k. Late energy purchases cost 2,400–4,800 coins. [Run] |
| 10 | Visual quality | 9.0 | 4 | 221 art files. Ruin and restored art for 40 buildings. Upgrades visible on the street. [Run] |
| 11 | Artistic direction | 9.0 | 3 | Coherent painted Americana: dusk palette, characterful portraits, a consistent icon style [Played] |
| 12 | Animation quality | 7.5 | 3 | Restoration wipe, train, banners and combos are good. Sheets slide up without much ceremony. The Express has no animation of its own. [Played][Run] |
| 13 | UI/UX design | 6.5 | 4 | Clear top bar and cards. About 11 look-alike sheets, text bugs (Q1–Q3) and a menu-close issue (Q4). [Run][Probe] |
| 14 | Mobile usability | 7.5 | 4 | One-handed portrait play. Fits 320–430 px phones. Some targets under 44 pt. The iPad layout is a phone column. [Probe] |
| 15 | Music and sound design | N/A | – | 28 synthesised effects and two composed pieces exist [Code]. Not heard. |
| 16 | Atmosphere and immersion | 8.0 | 3 | A town that visibly comes back to life, with residents, a dog, bunting and night lights. Undercut later by sheets and numbers. [Run] |
| 17 | Originality | 6.5 | 3 | The railway-town setting and kind tone are fresh. The mechanics are genre-standard. [Opinion] |
| 18 | Player engagement | 7.0 | 5 | High in sessions to L30, then visibly lower. Story lines fell from 54 per band (21–30) to 1–2 (51–62). [Run] |
| 19 | Player retention potential | 5.0 | 7 | Strong daily hooks, but the main goal is complete around L19 and nothing new appears after L50 [Run][Opinion] |
| 20 | Replayability | 3.5 | 2 | One save, one town, no variation between playthroughs, no prestige or new-game-plus [Run][Code] |
| 21 | Content depth | 5.0 | 5 | 40 buildings, 8 cars, about 40 systems. All the visual content is consumed by about L48. [Run] |
| 22 | Technical stability | 9.5 | 4 | 0 errors in 109,916 actions. Saves robust. Tutorial edge cases safe. [Run][Probe] |
| 23 | Professional polish | 7.5 | 4 | Looks professional. Visible text bugs and popup stacking keep it below release-candidate polish. [Run][Played] |
| 24 | App Store competitiveness | 6.0 | 3 | Store-ready visuals, but competes against live-ops giants with deeper late games [Market] |
| 25 | Commercial potential | 5.5 | 3 | Fair, low-ceiling monetisation plus a short main act limits lifetime value [Market] |
| 26 | Personal enjoyment | 6.5 | (separate) | See below |

**Weighted overall: 68 / 100** (676.5 of 1,000 weighted points).

**Personal enjoyment: 6.5 / 10.**
- **About 8/10** for the first four in-game days: restoring the town, meeting the people.
- **About 6/10** at levels 20–35, while the Express and townsfolk stories carried it.
- **About 4/10** after level 40, when I kept playing mainly to see whether anything new would come. [Opinion]

---

## 13. Strengths to preserve

Protect these when making any change:

1. **The first minute.** Title, hook line, 30-second tutorial, full-screen first restoration. Don't add steps, popups or offers before the first reveal.
2. **The art and its consistency.** Ruin and restored art for all 40 buildings, portraits with expressions, and streets that show every upgrade. Any new content must match this standard or it will look cheap beside it.
3. **Tone and writing.** Short, warm, specific lines ("You're handy. For a desk type."). There are no fake fail states and no pushy copy.
4. **One unlock per level, each explained.** Level-up cards with "Show me" links and the "What's next" sheet. This is why a game with about 40 systems still feels learnable.
5. **Fair monetisation.** No interstitials, no paywalled story, rewarded ads only by choice, and a clear energy sheet. This is the brand: keep it.
6. **Readable yard.** Level numbers on parts, gold borders on needed parts, ticks on cards, idle pair hints and the Tidy button.
7. **Technical solidity.** Zero errors over 62 levels, offline play, instant load, 60 fps on a throttled CPU and a tiny memory footprint.
8. **Accessibility options.** Larger text, line symbols, reduced motion and labelled cells. Uncommon in the genre and worth promoting.

---

## 14. Recommendations

Each recommendation: problem → solution → what the player feels → how it fits the existing game → impact, complexity, risks → how to know it worked.

### R1. Fix the visible text bugs (Q1, Q2, Q3)
- **Problem**: "Level undefined" on upgrade rows, an unlock announced after it already happened, and a wrong level in the menu. Small, but they read as "unfinished" to reviewers and players.
- **Solution**: use the conditional-unlock sentence (`CTX`) for vehicle and string-lights lock labels; skip already-open Express cars in "Coming up"; drop "from level 25" from the menu text.
- **Player experience**: nothing jarring in the sheets they open most.
- **Integration**: three one-line text changes.
- **Impact** Medium · **Complexity** Very low · **Risks** none.
- **Success**: no "undefined" anywhere. Scan every sheet's text in an automated run.

### R2. Make the menu and small controls easy to hit (Q4, Q9)
- **Problem**: the menu's only close control scrolls away. Several controls are below 44 pt.
- **Solution**: pin a close (×) in the menu header, close on backdrop tap and Escape, and pad hit areas of the street arrows, XP bar, Next and level star to 44×44 pt.
- **Player experience**: no "how do I get out of here".
- **Integration**: CSS and one handler. The same pattern as `#shX` on sheets.
- **Impact** Medium · **Complexity** Low · **Risks** extra padding overlapping neighbouring controls. Check on 320 px width.
- **Success**: every interactive element at least 44×44 pt in an automated measure; the menu closes from any scroll position.

### R3. Calm down level 2 (Q5, Q6, Q7)
- **Problem**: the gift sheet opens by itself, a level banner lands on top of it, a toast covers the XP bar, and a train lights a second button during the tutorial.
- **Solution**:
  - Hold the first freight train until the tutorial ends.
  - Queue the level banner behind any open sheet.
  - Move toasts below the top bar.
  - Delay the first auto gift until after the first level-up card.
- **Player experience**: the first two minutes feel guided, one beat at a time.
- **Integration**: there is already a UI-busy check (`uiBusy`). Route the banner and gift through it.
- **Impact** Medium (first-session completion) · **Complexity** Low · **Risks** delaying the gift slightly delays the "come back tomorrow" hook; keep it in session 1.
- **Success**: in a scripted fresh start, never more than one overlay at a time before level 3; tutorial completion over 95% in analytics.

### R4. Take the big coin sinks off the work-order row
- **Problem**: once the town is finished, one of the three card slots almost always holds a large coin sink: Express stages (5k–16k), route legs (24k–40k) or civic projects (12k–18k). Its parts are ready long before the coins are, so the button stays grey. In the run, a card had every part but not enough coins on **36% of steps at levels 21–30, 57% at 31–40, 67% at 41–50 and 93% at 51–62** (5% or less at 6–20). A third of the order row turns into a "not yet" sign, and the player has only two working slots.
- **Solution**: move coin-heavy projects into a **savings jar**. Once the parts are delivered, the project leaves the row and shows as a progress bar on the street ("Gas lamps: 8,400 of 12,000"). It is funded from the till automatically, with an optional top-up, and completes with a reveal. The row goes back to three part-driven cards. Also look at whether late coin prices are higher than needed: the run held 20k–40k coins at times.
- **Player experience**: effort is rewarded when it is made, and saving up becomes something visible on the street rather than a grey button.
- **Integration**: civic, route and Express cards are already separate card kinds (`buildCivic`, `runLeg`, `buildExp`). Add a "funding" state and a street-view bar.
- **Impact** High (core-loop satisfaction from level 20 on) · **Complexity** Medium · **Risks** coins pile up even more if sinks are auto-funded. Rebalance prices and till together.
- **Success**: "ready but blocked" under 15% of steps in every band of the same run, and no level band slower than now.

### R5. A second act after the town is finished
- **Problem**: the whole point of the game, restoring Larkspur, is done by about **level 19–20 (day 4 in the run, perhaps day 6–12 for a person)**. Everything after that is cards and percentages. See section 4: 41–56+ adds no new place to see.
- **Solution**: open **the branch line**. The finished Evening Express unlocks travel to outlying stops: county towns already named on the county orders (Silver Lake, Pinewood, Eastfield, Cedar Falls, Millbrook). Each is a small new street of 4–6 ruins with its own resident and part line. Reuse the restore-and-reveal pipeline.
- **Player experience**: "there's more world", the strongest reason to keep playing.
- **Integration**: county orders already name these towns, so the fiction exists. The building and reveal code is generic over `BLD`, and the street art pipeline exists.
- **Impact** Very high (D30 retention) · **Complexity** High (art is the cost: about 25 buildings × 2 states) · **Risks** art budget and quality match. Start with one town as a test.
- **Success**: share of players active at day 30; sessions per day after level 20 equal to before it.

### R6. Make the Evening Express something you see
- **Problem**: the late-game goal is a list of cars in a sheet. It lacks the restoration reveal's payoff.
- **Solution**:
  - Park the Express at the station on the first street and add each car as it is built, with a short full-screen reveal per car.
  - Run it across the street view every evening once it is complete.
- **Player experience**: the post-town goal has the same "look what I made" moment as the buildings.
- **Integration**: there is already a train SVG (`TRAIN_SVG`) and a reveal component.
- **Impact** High · **Complexity** Medium · **Risks** performance with a long animated train; reduced-motion handling.
- **Success**: Express card taps and completion rate; time between cars.

### R7. Fewer, clearer sheets
- **Problem**: by level 20 there are about 11 cream sheets that look alike, and "Earn and grow" lists about 15 systems at level 3.
- **Solution**:
  - Show only unlocked systems in "Earn and grow".
  - Fold Today, Tasks, Festival and Wheel into one "Today" hub (most of this is already there).
  - Give each sheet family a distinct header colour and icon.
- **Player experience**: fewer "where was that?" moments.
- **Integration**: CSS and some sheet routing.
- **Impact** Medium · **Complexity** Low–Medium · **Risks** none significant.
- **Success**: fewer taps between opening a sheet and acting, measured in analytics.

### R8. A story question across the whole game
- **Problem**: the townsfolk vignettes are charming but nothing pulls you forward. The opening hook ("the agent sent to close us down") is never paid off.
- **Solution**: a light arc in 5 chapters, one per street. Who sent the agent, why the line was closed, and what the railroad wants now. Reveal it in the existing scene system, with the finale at the Express's first run.
- **Player experience**: "I want to see what happens", which carries players through the coin-tight mid-game.
- **Integration**: the scene system and `story` per character exist. This is writing plus a few portrait expressions.
- **Impact** High · **Complexity** Low–Medium (writing) · **Risks** tone. Keep it gentle, no melodrama.
- **Success**: level-10 to level-20 conversion; fewer scenes skipped.

### R9. Events with new things in them
- **Problem**: the weekly festival, seasonal fair and town notice are reward ladders over the same loop. They don't bring anything new to look at.
- **Solution**: each seasonal event brings a temporary part line (for example, Winter Lights: candles to lanterns to chandeliers) and one exclusive street decoration. The festival theme is already named in the build.
- **Impact** High (D7 to D30, revenue) · **Complexity** Medium per event (art) · **Risks** a content treadmill. Plan 4 a year, not 12.
- **Success**: event participation and spend per event.

### R10. Audio pass on a device
- **Problem**: all audio is synthesised and its quality is unverified.
- **Solution**: listen on an iPhone. If it falls short of the art, replace the 6–8 most-heard sounds and the main theme with recorded assets.
- **Impact** Medium (perceived quality, store reviews) · **Complexity** Low–Medium · **Success**: share of players keeping sound on (track the toggle).

### R11. Analytics and a soft launch
- **Problem**: the retention estimates in section 8 come from one scripted player and my judgement. The real D1/D7/D30 numbers are unknown.
- **Solution**: before worldwide launch, run a 4–6 week soft launch in 1–2 English-speaking markets. Funnels: tutorial, first wall, L5, L10, town complete, Express car 1. Track session length and sessions per day. The game already calls `track()` for sessions.
- **Impact** Very high (it tells you which of R4–R9 matter most) · **Complexity** Low–Medium · **Risks** privacy and consent. Already handled by the privacy screen. [Assumption]
- **Success**: D1, D7 and D30 targets set before the soft launch, then measured. Each later recommendation is re-ranked by which funnel step loses the most players.

### R12. Smaller polish items
- Yard background that changes with the current street.
- Requests that avoid the part you just used (Q10).
- An iPad layout that uses the width (yard beside the street).
- Clamp timers when the clock goes backwards (Q8).
- Free placement of decorations (a bigger feature for later).
- An optional season pass for players who want to spend more, in keeping with the fair-play brand.

---

## 15. Development roadmap

Effort: **S** about 1–2 days, **M** about 1–2 weeks, **L** about 3–6 weeks, **XL** more than 6 weeks, for one developer plus art where noted. [Assumption] Priority follows the brief's categories (the kind of work). The order to do things in is the Top 10 at the end of this section.

### P0: critical issues

Bugs and broken interface that every player sees. Nothing blocks progress and no saves are lost, so this list is short.

| Rec | Problem | Solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R1 | "Level undefined", stale "Coming up", wrong level in menu text | Use condition text for locked upgrades; skip finished Express cars in "Coming up"; drop the level from the menu text | P0 | Medium | Very low | S | – | Automated text scan of every sheet in a fresh run to L62 finds no "undefined" and no unlock announced after it happened |
| R2 | Menu can't be closed once scrolled. Touch targets under 44 pt. | Pinned close button, backdrop and Escape close; hit-area padding | P0 | Medium | Low | S | – | Menu closes from any scroll position at 320–430 px widths; every control at least 44×44 pt |
| – | Portrait lock unverified (Q12) | Confirm the orientation setting in the iOS project | P0 | Low | Very low | S | iOS project | Landscape rotation keeps the portrait layout on device |

### P1: high-impact improvements

Changes that most improve enjoyment, retention and commercial viability.

| Rec | Problem | Solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R11 | No measured retention | Analytics funnels; soft launch in 1–2 markets | P1 | Very high | Low–Medium | M | Privacy consent | Funnel dashboard live; at least 4 weeks of D1, D7 and D30 data |
| R4 | Coin sinks sit grey on the order row (36% to 93% of steps after L20) | Savings jar for coin-heavy projects, shown on the street; rebalance late prices | P1 | High | Medium | M | – | "Ready but blocked" under 15% in every band of a fresh run; no band slower |
| R6 | The Express is only a list | Train parked on the street, grows car by car, reveal per car, evening run | P1 | High | Medium | M | Train art (exists) | Each car shows on the street; Express-card engagement up in analytics |
| R8 | No overarching story | 5-chapter arc paying off the "agent sent to close us down" hook | P1 | High | Low–Medium | M | Writing; a few portraits | Arc completes at the Express's first run; fewer scenes skipped |
| R3 | Popups stacking at level 2; tutorial train | Queue banners and gift behind open sheets; hold the train; move toasts | P1 | Medium | Low | S | – | Scripted fresh start: at most 1 overlay before L3; tutorial completion over 95% |

### P2: quality and polish

| Rec | Problem | Solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R7 | Sheet sprawl, information overload | Show only unlocked systems; one Today hub; colour-coded sheet families | P2 | Medium | Low–Medium | M | – | Fewer taps from sheet open to action; usability test with 5 new players |
| R10 | Audio quality unknown | Listen on a device; replace weak sounds if needed | P2 (listen on a device in P0) | Medium | Low | S to M | Device | A tester rates audio no worse than the art; "sound on" share tracked |
| R12a | Yard never changes | Yard background themed per street | P2 | Low–Medium | Low | S–M | Art | Each street has its own yard |
| R12b | iPad shows a phone column | Wide layout: street beside the yard | P2 | Medium (iPad featuring) | Medium | M | – | No letterboxing at 820–1366 px widths |
| R12c | Requests ask for the part just used (Q10) | Weight requests toward spare parts | P2 | Low | Low | S | – | No request for a part consumed in the last 30 s |

### P3: content expansion

| Rec | Problem | Solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R5 | Nothing to restore after L19–20 | Branch line: county towns as small new streets, starting with one pilot town | P3 (pilot town brought forward to P1 if soft-launch D30 is weak) | Very high | High | L (pilot) to XL (all five) | R6 (Express as the way there); art | Pilot town playable from L25+; D30 up versus control |
| R9 | Events bring nothing new | Seasonal part line plus exclusive decoration per event (4 a year) | P3 | High | Medium | M per event | Art pipeline | Event participation at least 40% of actives; spend per event tracked |
| R12d | Decorations can't be placed freely | Free placement on the street | P3 | Medium | High | L | – | Players can move decorations; saves round-trip |

### P4: future opportunities

| Rec | Problem | Solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|
| R12e | Low spending ceiling | Optional season pass tied to R9 events | P4 | Medium (revenue) | Medium | M | R9 | Pass take-up and refund rate tracked; no paywalled story |
| Q8 | Timers stall when the clock goes backwards | Clamp timers; show hours | P4 | Low | Very low | S | – | Clock set back 3 days: timers show their normal length |
| Q11 | Two tabs, no warning (web only) | Storage-event lock | P4 | Low | Low | S | Only if a web build ships | Second tab shows a notice |

### Lowest effort, highest impact
1. **R1 text bugs** (S): every player sees "Level undefined".
2. **R2 menu close and touch targets** (S).
3. **R3 calm level 2** (S): protects the best part of the game, the first session.
4. **R8 story arc** (M, mostly writing): gives a reason to push through the mid-game, using systems that already exist.
5. **R4 savings jar** (M): turns a grey button into a visible goal from level 20 on.

### Top 10 changes, in order
1. R11: soft launch with funnels (decide the rest with data).
2. R1: fix visible text bugs.
3. R4: savings jar for coin-heavy projects.
4. R5: a second act (branch-line towns), starting with one pilot town.
5. R6: the Express as a visible, growing train.
6. R8: story arc paying off the opening hook.
7. R3: one-at-a-time popups in the first session.
8. R9: events with new art (part line plus exclusive decoration).
9. R2: menu close and touch targets.
10. R7: fewer, distinct sheets.

---

## 16. Final verdict

1. **Is the game genuinely fun?**
   - **Yes, for its first act.** Levels 1–20, the restoration of 40 buildings, are genuinely enjoyable. Each building is a small "before and after" gift, and the people coming home give it warmth. [Played][Run]
   - From about level 30 the fun drains into routine. By level 50 I was playing out of duty. [Opinion]
2. **Easy to learn but difficult to master?**
   - **Easy to learn, yes**: a 30-second tutorial and one feature per level.
   - **Difficult to master, no.** There is little to master: no hard decisions, no real failure states, and efficiency matters only a little. That suits its calm audience, but depth is thin. [Run][Opinion]
3. **Enough variety for long-term interest?** **No.**
   - About 40 systems is a lot, but after the town is done nearly every action is "deliver parts to a card".
   - At levels 51–62 the run filled 412 county orders, 216 requests and 190 freight trains, and saw 0 reveals. [Run]
4. **Does progression feel meaningful and rewarding?**
   - **Up to L20, very much so.** Every level brings a feature and every few minutes a restored building.
   - **After L20 it becomes numeric**: percentage bonuses, bigger crates, coin sinks that sit grey on 57–93% of steps. The finished Express (L48) and the mayor (L50) land quietly. [Run]
5. **A distinct identity?**
   - **Yes, in setting and tone**: a railway town, a kind voice, and a stationmaster who talks the closer into staying.
   - **No, in mechanics**: standard merge-2. [Opinion]
6. **Does it look and feel professionally developed?**
   - **It looks it.** The art is at studio level, and the stability is better than many released games: 0 errors in about 110k actions.
   - A few visible text bugs ("Level undefined") and stacked popups give it away as not quite finished. [Run][Played]
7. **Would I personally download it?** **Yes**, on the strength of the title art and the store pitch. [Opinion]
8. **Would I voluntarily continue playing?**
   - **Yes, until the town is finished.** I'd likely continue a little into the Express.
   - **No beyond about level 35** in its current form. [Opinion]
9. **Would I recommend it to friends?** **Yes, to cozy-game friends**, with the caveat that the best part is the first one to two weeks. [Opinion]
10. **Would I spend money?**
    - **Possibly once**: the $1.99 starter pack is good value and the game earns goodwill by not pushing ads.
    - Nothing else would tempt me. The late game gives coins no meaningful goal, and there's nothing to buy that I would see. [Opinion]
11. **Ready for an App Store release?**
    - **Ready for a soft launch** after the P0 fixes (about a week's work).
    - **Not yet ready for a worldwide launch with marketing spend.** The late game would waste acquired players. [Opinion][Market]
12. **What is preventing it from becoming exceptional?** Three things:
    - It spends its best content, restoration, by level 20.
    - The second act is cards and percentages with nothing new to see.
    - The story never pays off its excellent opening hook.

    The craft is there; the structure runs out. [Run][Opinion]
13. **Single biggest weakness**: **after the town is complete there is nothing new to restore or discover.** Levels 21–62 had no reveals, no new places and steadily fewer story lines (54, then 21, 12, 1, 2 per band). [Run]
14. **Single biggest strength**: **the restoration moment.** The art and writing turn a ruined building into a place with a person in it, and you see the street change. [Played][Run]
15. **What would elevate it from good to outstanding?**
    - A **second act with new places** to restore (R5), reached by the Express you build (R6).
    - A **story arc** paying off "the agent sent to close us down" (R8).
    - **Coin goals that live on the street** rather than as grey cards (R4).
    - **Seasonal events with new art** (R9).

    The first-session polish (R1–R3) protects what already works.
16. **Realistic commercial potential after the improvements** [Market]:
    - A credible, well-reviewed cozy merge game. A real candidate for store featuring in "cozy" and "made with care" collections, and able to support a small team if D30 retention improves materially.
    - It is unlikely to challenge the genre's top-grossing titles without large-scale live operations and user acquisition.
    - I give no download or revenue figures, because none can be verified.

### Ratings

- **Current overall rating: 68 / 100.** Personal enjoyment 6.5 / 10.
- **Estimated potential rating: 79–82 / 100**, if P0, all of P1, and the pilot of R5 plus one R9 event are done well.

**Assumptions behind the potential rating**:
1. A second-act area reuses the existing restoration pipeline and matches the current art quality. This lifts depth, content depth, variety and retention potential by about 2 points each.
2. The savings jar (R4) brings "ready but blocked" under 15% without making the economy too generous. Economy and pacing gain about 2 points.
3. The story arc is written in the same voice as now. Engagement and originality gain about 1 point.
4. P0 and polish fixes lift UI/UX, polish and mobile usability by about 1 point.
5. Audio turns out at least adequate on a device. If it is poor, subtract about 2 points.
6. The ceiling stays below the high 80s without heavier live operations, social features and deeper decisions in the core loop.

### Stopping point and untested content

- **Covered**:
  - The scripted fresh-save run reached **level 62** (in-game day 22) with 0 errors.
  - I played by hand from the title through the first energy wall, and toured saves from levels 20, 25 and 30.
  - Probes: tutorial edge cases, five screen sizes, CPU throttling, network, two tabs, accessibility toggles, and the title screen.
- **Not tested**:
  - Audio quality (not heard).
  - Native iOS behaviour: orientation lock, haptics, notifications, real in-app purchases and ads, iCloud save.
  - VoiceOver end to end.
  - Several weeks of real-time play by a person: the run's day counts are a lower bound.
  - Every seasonal event: only Winter Lights and the weekly festivals appeared in the run's calendar window.

---

## Appendix: evidence

- `docs/evidence/v2/run-levels.json`: per-level record of the fresh-save run (day, actions, sessions, counters).
- `docs/evidence/v2/*.png`:
  - title screen
  - early game (L3–L6)
  - sheets at L21, including "Level undefined"
  - mid-game tour at L30 (Express sheet vs "Coming up")
  - the menu at 375×667 with its close button scrolled away
  - late game (L36–L56)
  - landscape
- `tools/play.js`: the scripted player (screen input only). `SHOTS=1` records a screenshot of each level and each new popup.
- `tools/probes/`: the targeted probes.
  - `probe1.js`: tutorial edge cases
  - `probe2.js`: screen sizes and CPU throttling
  - `probe3.js`: network and two tabs
  - `tour.js`: read-only mid-game tour
  - `a11y.js`: accessibility toggles on a small phone
  - `title.js`: the title screen as a non-automated browser sees it
