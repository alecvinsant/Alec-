# Larkspur Junction: independent assessment (v3)

*Date: 9 December 2026. Build: the Larkspur branch head (commit 5d26a05). I made no changes to the game.*

> **Status: interim.** The fresh-save playthrough is still running (currently around level 33 of the 56 required). Sections 4 (levels 31+), 8, 12, 15 and 16 will be completed when it finishes. Everything else reflects play to date.


## 1. How I played, and what I could not test

### Method

| Part | How | Levels |
|---|---|---|
| Hand play, fresh save | Phone-sized touch viewport (390×844), taps and drags only, real waiting | 1–4 in full; feature checks at 10 and 24 |
| **Run A, fresh save** (the main playthrough) | A small player program that sees only what is on screen (cards, yard, buttons, dialogs) and acts only by tapping and dragging, like a person. When energy runs out it "puts the phone down" until the next play session (9:00, 12:30, 17:00, 21:00) by moving the browser clock forward. | 1 → __RUNA_END__ |
| Run B, my hand save | Same player program, continuing my hand save from level 10 | 10 → 24 |
| QA save | Edge cases by hand | — |

**What the player program does and does not do:**

- It does: tap crates, merge toward what the cards ask for, press Build / Load / Give, collect the till, take the daily gift, tasks and wheel, buy workshop crate upgrades with spare coins, and read every dialog before closing it. Every dialog it saw is logged with its text.
- It does not: watch ads, buy anything, edit the save, add energy or coins, or skip levels.
- It plays a little *more efficiently* than a casual player, because it never idles mid-session. It plays *less fully* than an engaged player: it ignored event stall orders, the crossword, contracts and decorations.

**Waiting is simulated, not skipped.** Energy refills at its normal rate while the clock moves forward. Every real level-up, dialog and reward still happened on screen.

### Limitations, stated plainly

- **Native features were not tested at all**: in-app purchases, rewarded ads, push notifications, iCloud save and haptics. They need a signed build on a device. The release checker shows the purchase and ad keys are still placeholders anyway (section 11).
- **I did not listen to the audio.** I recorded the game's audio output and measured it. Comments on the music come from the measurement and the synthesis code, and are marked as such.
- **Two harness problems affected the runs (not game bugs):**
  1. Killing the browser without a clean close lost the last unsaved second of play twice, rolling a save back by one level. I fixed the harness and replayed those levels.
  2. The player program got stuck once in the Today sheet for about 30 minutes of real time at level 24. No game time passed and it was fixed.
- **Storms and fires** unlocked (L16, L20) but never happened during my sessions, so they are untested.
- __LATE_LIMITS__

### Tags used in this report

- **[OBS]**: directly observed in play.
- **[MEASURED]**: an instrument reading (frames, loudness, sizes, counts).
- **[SRC]**: read from the game's source code, not seen in play.
- **[UNTESTED]**: could not be checked.
- **[OPINION]**: a design judgment.
- **[MARKET]**: a market prediction.

### Running log (condensed; the full log is in Appendix A)


## 1b. Running log

*In progress: the playthrough is still running.*


## 2. First impressions and onboarding

**Title screen (observed).** A strong first frame: an illustrated wooden logo wrapped in larkspur flowers, a sunset station scene with a steam train, water tower and clock tower, the line "Merge parts. Rebuild a railway town." and one large "Tap to play" button. It tells you the genre and the fantasy in under two seconds. The one weakness is composition: a large empty peach band sits between the logo and the scene (roughly a quarter of the screen), which makes it feel slightly unfinished on tall phones. *(Note for the record: under browser automation the game skips the title screen because `navigator.webdriver` is true; I hid that flag to see what players see.)*

**First 30 seconds (observed).** Hattie Bell, the stationmaster, opens with "So you're the agent they sent to close us down." It is a good hook: a premise, a relationship and a stake in one line. Three lines later the dialogue closes and a **nine-card "how to play" carousel** appears before the first tap: make parts, merge, build, exact parts, new crates/locks, earning coins, energy and backup energy, shed/sell/tidy, and the level star/gift/menu. Each card has a small animated illustration and is well written, but nine rules before any play is too many; by card five a new player is reading about locked crates and backup energy they cannot yet see. Most players will press Skip or forget.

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

**Verdict on onboarding:** strong in-play teaching undermined by a front-loaded rules carousel and too many early surfaces. Cut the carousel to two cards (tap a crate; drag to merge) and move the other seven to the moments they become relevant, which the game already does well elsewhere.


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
  - Coins pile up early: 3,628 unspent at L10 on my hand save, 6,546 at L24, and 6,160 at L24 in run A.
  - Energy is the constraint: **every one of 80+ play sessions across both runs ended "out of energy"**, and none ended on a coin shortage.
  - There *is* a strong coin sink: tapping a crate at 0 energy opens an "Out of energy" sheet that sells 40 energy for coins. The price doubles with each buy (100 → 200 → 410 → 820 → 1,650 → 3,300 at L31) and resets daily. Once the player program used it (from L31), 13 buys over three days took coins from about 43k to about 3k.
  - So coins *are* energy, but the game never says so in the yard. The sheet is reached only by tapping a crate with no energy, the $2.99 welcome bundle is listed above the coin option, and flat coin prizes (a 50-coin wheel win) still feel worthless.
  - From L31, upgraded crates (level 5+) cost **2 energy a tap**. That turns the workshop upgrades the game encourages into a hidden cost, announced by one line from Gus and a small "2⚡" badge.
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
  - New areas then arrive more slowly: Silver Lake (8 buildings, L24–26), street chapters (L26+), the Hill Farms (10 buildings, from L32).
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
__PACE_ROWS__

### Levels 1–5 (first ~30 minutes)

- **Enjoyment:** high (8/10). Something new every 2–3 minutes: first merge, first build, the Water Tower reveal, Gus, the Depot, a new street.
- **Difficulty:** none. **Speed:** very fast (4–79 taps a level).
- **New content:** crates, merging, Build / Load / Give, trains, daily tasks (L3), building upgrades (L4), the wheel (L5).
- **Rewards:** feel generous and visible; the stage-2 reveals are the high points.
- **Repetitiveness:** none yet. **Motivation:** curiosity about the next building and character. **Accomplishment:** strong.
- **Abandonment risks:** the 9-card rules carousel before the first tap; the Next/Tidy mis-tap; the weak stage-1 builds.
- **Opportunities:** R6, R4, R11.

### Levels 6–10 (first day)

- **Enjoyment:** good (7/10).
- **Difficulty:** low. The first energy-out at L5→6 brought a 3.5-hour wait in run A.
- **Speed:** fast, 112–236 taps a level, about 1 day total.
- **New content:** workshop (L6), rush orders (L7), festival (L8), seasonal events (L9), the bank (L10), weekly crossword. The Today sheet opens on relaunch with wheel, crossword, festival and gift.
- **Rewards:** coins start to pile up (1,078 at L10 in run A; 3,628 on my hand save).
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
- **Opportunities:** R8 (the town finishes too early), R15 (clutter).


## 5. Visual design and artistic quality

**Overall direction (observed).** A warm, outlined, flat-shaded storybook Americana: clapboard storefronts, a fairground, a lake district, railway props, townsfolk in period dress. The palette (sky blue, cream UI panels, teal buttons, warm wood, saturated building paints) is coherent and friendly. Typography pairs a Western display face (Rye) for titles with Bitter for body text; both are readable and on-theme.

**Strongest assets.**
- **Buildings.** I made a contact sheet of all 48 restored buildings (`docs/evidence/v3/contact-buildings.png`). They share one line weight, lighting and palette, and several are genuinely charming (carousel, ferris wheel, lighthouse, picture house, windmill, lake pavilion). Every building has a matching grey "ruin" version, so restoration reads as before/after.
- **Characters.** Ten portraits, each with neutral, happy and surprised expressions (`docs/evidence/v3/contact-faces.png`). Consistent, diverse and expressive.
- **Items.** Nine lines of eight parts. Silhouettes are distinct at small size (bolt, wrench, hammer, saw, pickaxe; log, crate, chair, door, ladder...). The level badge plus optional line symbols keep them legible.
- **The reveal.** Rays, scaffold drop and the restored building with a one-line payoff is the best-produced moment in the game.

**Weaknesses (observed).**
- **The first build stage changes almost nothing visually.** Stage 1 of every building is a scaffold flash on a grey ruin. Half of all builds therefore have weak visual feedback.
- **The town view is under-composed.** In the full-screen view the buildings sit at the bottom and roughly 45% of the screen is empty sky; there is no foreground (fences, trees, carts, lamp posts), no parallax and, in my sessions, no visible walking townsfolk even though the panel says they stroll between buildings.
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
- **Touch targets below 44 pt** at 390 px width: top-bar buttons 42x36, level star 32x32, street arrows 19x20, till chip 105x22, town-view button 32x32, order part icons 32x32 (28x28 at 320 px).
- **Next/Tidy overlap** after dialogues (see onboarding).
- **Menu is a flat list of 13 identical rows** mixing navigation (Workshop, Market, Album), settings (sound, music, text, symbols), and dangerous actions (New game). Settings and features should be separated.
- **Features are scattered.** The festival and crossword are only reachable from the gift sheet; the workshop only from the menu or a crate's footer; building upgrades only by tapping a building. The gift button reopens whatever sub-page was last open (it reopened the crossword instead of Today), and the Today page ends up with two "Open" buttons.
- **Build is enabled when you are short of coins.** On the web build it explains; in the store build (source) it opens a "Short of coins" sheet that lists coin packs first, even when the shortfall is one coin at level 3.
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

*In progress: the playthrough is still running.*


## 9. Technical performance and quality assurance

**Test coverage.** Hand play on a 390x844 touch phone viewport (levels 1 to 4 fully by hand; feature checks by hand at level 10), two UI-driven autoplayer runs (only on-screen taps and drags; waiting simulated by advancing the clock), a fresh QA save for edge cases, five screen sizes, frame-time measurement with and without 4x CPU throttling, an audio capture, and the project's release checker. Native-only features (purchases, rewarded ads, notifications, iCloud save, haptics) were **not** tested; they need a device.

**Stability (observed).** No JavaScript errors or crashes appeared in the console during any hand session. The autoplayer runs' error logs are summarised in the playthrough appendix.

**Performance (measured).** Normal device: p50 16 ms, p95 19 ms, max 35 ms per frame during rapid crate taps. With 4x CPU throttling (a rough stand-in for an older phone): p95 55 ms, p99 83 ms, 15 frames over 50 ms in 5 seconds, so visible hitches during tap bursts. The town view stays smooth (p95 31 ms throttled). JS heap about 4 MB. The page is bundled locally (569 KB HTML, 13 MB of art in 279 files); it was interactive within 1.5 s every time.

**Issue list**

| # | Issue | Where | Steps to reproduce | Expected | Actual | Severity | Fix |
|---|---|---|---|---|---|---|---|
| Q1 | Release configuration incomplete | Project | `npm run check` | All green | RevenueCat key placeholder; AdMob sample unit and sample app ids (iOS and Android); iOS web bundle not synced; store-listing.md missing; Sentry off | **Critical (blocks launch)** | Fill keys, sync, write listing, enable Sentry |
| Q2 | Arrival / street-complete scenes lost if the app closes during a reveal | Any building's final stage | Build a final stage, close or reload before pressing "Wonderful" | Gus's (or any) intro scene plays on next launch | Build and level persist, scene never plays (`told` has no entry; `play('b'+bi)` only runs in the reveal callback, line 1741) | Medium | Mark the scene as pending in the save when the build completes; play pending scenes on launch |
| Q3 | Dialogue Next button overlaps Tidy | After any dialogue | Tap Next one extra time after "Close" | Nothing | Tidy rearranges the whole yard | Medium (UX) | Move Tidy, or ignore taps for 400 ms after a dialogue closes |
| Q4 | Train card frozen at "Arrives in 0:00 · Waiting" | First minutes | Start a new game, follow the guided steps | Card hidden or says "after the tutorial" | Shows 0:00 indefinitely | Low | Hide the train card until the guide ends |
| Q5 | One part ticks two cards | Level 1–2 | Have one level-3 hammer; Water Tower and Depot both want one | Only the first card ticks | Both cards tick | Low | Allocate parts to cards in order when computing ticks |
| Q6 | Short-of-coins opens a paywall for tiny shortfalls | Any Build with coins < cost | Press Build 1 coin short (store build, from source) | Message plus free ways first | Coin-pack sheet first | Low/Medium (trust) | Lead with free ways; show packs only for larger gaps |
| Q7 | Gift button reopens last sub-page | Today sheet | Open crossword from Today, close, tap gift | Today page | Crossword | Low | Always open Today |
| Q8 | Two "Open" buttons on Today | Today sheet | Start the crossword | Distinct labels | Crossword and Festival both "Open" | Low | "Crossword" / "Festival" labels |
| Q9 | Grammar | Toasts, aria | Restore Lunch Counter; select a level-1 part | "An oil drum", "Sell for 1 coin" | "A oil drum", "Sell for 1 coins" | Trivial | a/an and plural helpers |
| Q10 | Small touch targets | Top bar, town strip, order icons | Measure at 390 px | ≥44x44 pt | 19x20 to 42x36 | Medium (mobile) | Enlarge hit areas (padding, not art) |
| Q11 | Hitching on slow devices | Yard | Rapid crate taps at 4x CPU throttle | <33 ms frames | p95 55 ms | Low/Medium | Update only changed cells instead of re-rendering |
| Q12 | Timers trust the device clock | Trains | Move the clock back | Clamp to a sane maximum | "Next train · 1d 8h" | Low | Clamp nextTrain to now + max interval on load |
| Q13 | Quiet audio master | Everywhere | Measure output | about -16 LUFS | -24.5 LUFS | Low | Raise master gain / limiter |


## 10. Game identity and competitive positioning

**Identity (opinion, supported by play).** Larkspur Junction is a *merge-to-restore* game (the Merge Mansion / Travel Town / Love & Pies family) with a specific and appealing frame: a small American railway town that a reluctant "agent sent to close it down" brings back to life, building by building, with townsfolk returning one at a time. That frame is clear, cohesive and warm. The railway is more than wallpaper: freight trains are a timed order type, the Evening Express is a car-by-car late-game project, county towns send orders.

**What differentiates it:**
- **The weekly crossword**, written about the town ("He fixed the town sign", "Painted horses go round and round"), where every answer restores a house on Crossword Row. I have not seen this in a merge game; it is the most distinctive feature and fits an audience that already plays word games.
- **Honesty and calm**: rewarded ads only (no interstitials, from source), clear rules, an undoable Clear-clutter, "What's next" help, missed festival prizes granted automatically.
- **Accessibility**: line symbols for colour-blind players and a larger-text mode, which many competitors lack.
- **A cohesive illustrated world** with 48 distinct buildings.

**What feels generic or derivative:** energy-gated crate tapping, a 7-day login calendar that resets on a missed day, a lucky wheel, a battle-pass-like festival track, coin packs with "Popular / Best rate" tags, a 24-hour one-time welcome bundle. These are standard and fine, but none is improved on.

**Versus the category leaders (market knowledge, not measured):**
- *Merge Mansion*: wins on mystery-driven story and cinematic presentation; Larkspur has warmer characters but far less narrative pull after the first street.
- *Travel Town*: wins on a very large board, generator variety and frequent events; Larkspur's 7x6 board fills quickly by mid-game.
- *Love & Pies / Gossip Harbor*: win on character drama and voice; Larkspur's dialogue is charming but short (two or three lines per character arrival).
- *Township / Homescapes*-style restoration: win on a living, animated town; Larkspur's town is mostly static.

**Lessons to take without losing identity:** make the town a place (animation, ambient life, visible upgrades); give the story a question the player wants answered (who wants the town closed and why?); concentrate the many small systems into a few deep ones.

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
- **The design is fair** (no interstitials, prices plain). The value case is muddy, though: early coin balances are large (3,628 at L10) and the coin-for-energy option is easy to miss. A non-spender who does not find it feels the energy wall without seeing that their coins are the answer.

**Readiness classification:** **beta-quality product.** Gameplay is complete and stable through the levels I reached, with no crashes; it is held back from release-candidate status by the five configuration blockers above, by missing crash reporting, by under-tested native purchase/ad/notification flows, and by the balance and late-game issues below.

**What must change to compete:** finish the release configuration; fix the onboarding density; make the town feel alive; make the economy tighter so rewards and purchases mean something; give the late game a reason to exist beyond more of the same.


## 12. Scores

*In progress: the playthrough is still running.*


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

- **Problem:** in the store build, pressing Build while short of coins opens a sheet that lists coin packs first, even for a 1-coin gap at level 3 [SRC; web build shows a note]. This reads as a paywall to a new player and invites "greedy" reviews.
- **Solution:**
  - Disable Build with a "need 12 more" label when the gap is small.
  - Lead with the free ways (till, trains, sell clutter).
  - Show packs only when the gap is larger than an hour of normal income, and never before level 10.
- **Complexity:** S. **Success:** no paywall sheet in a fresh-save session to level 10; review sentiment.

### R6. Cut the opening rules carousel from nine cards to two

- **Problem:** nine rule cards before the first tap, covering locks, backup energy, the shed and selling [OBS]. The game already teaches these well in context; the up-front copy is redundant and front-loads reading.
- **Solution:**
  - Keep "tap a crate" and "drag two to merge".
  - Show the other seven when they first matter: a first locked part, first full yard, first energy-out. The game already has this mechanism (the CTX cards and the "Exact parts" tip).
  - Also hide the train card during the guided steps, which fixes the frozen "0:00 · Waiting". Make one part tick only one card.
- **Impact:** a faster first fun moment; fewer skip-throughs. **Complexity:** S–M. **Success:** time to first build under 60 s; step-funnel drop-off in analytics.

### R7. Make coins visibly mean energy (economy)

- **Problem:** coins pile up early (3,628 at L10 and 6,546 at L24 on my hand save) while energy is the only constraint. Every one of 80+ sessions ended "out of energy" [OBS].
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
- **Success:** median coin balance at L10 under ~1,500; more sessions continue past the first energy-out.

### R7b. Be upfront about 2-energy crates

- **Problem:** from L31, crates at level 5+ cost 2 energy a tap [OBS]. The upgrades the game encouraged now drain energy twice as fast, announced by one scene line and a small "2⚡" badge. With 1 energy left, taps on those crates silently do nothing except show a note.
- **Solution:**
  - Say it in the workshop *before* purchase ("from level 31, crates at level 5 and above cost 2 energy a tap").
  - Make the badge larger.
  - Let a 2-cost tap with 1 energy fall back to the cheapest crate of the same line, or grey the crate out.
- **Complexity:** S. **Success:** fewer no-op taps; no "upgrades made it worse" reviews.

### R8. Fill the pacing gaps: L20–24 and L33+

- **Problem:**
  - The first five streets (40 buildings) were finished by **L20** in both runs [OBS]. L20–24 then has no buildings at all, only county orders and Express cars. County orders were 111 of 241 claims in run A by L24.
  - New areas later arrive slowly: Silver Lake (8 buildings, L24–26), chapters (L26+), the Hill Farms (10, from L32).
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

- **Problem:** in the town view about 45% of the screen is empty sky; there is no foreground and no walking townsfolk, and upgrades are barely visible [OBS].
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

- **Problem:** at 390 px wide, targets measured 19×20 to 42×36 pt [MEASURED], below Apple's 44 pt guideline. Town labels are unreadable at 320 px wide.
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

### R14. A story question that carries the mid-game

- **Problem:** the hook ("you were sent to close us down") is never developed. Who sent the agent, and why? Townsfolk stories are three self-contained parts [OBS].
- **Solution:** a light through-line mystery revealed one line per chapter (L26+), resolved at the Express's first run and at the mayor (L50). Letters from "the Company", for example.
- **Integration:** it reuses the scene system and chapters. **Complexity:** M (writing). **Success:** chapter completion; L26→L50 retention.

### R15. Clutter in the yard

- **Problem:** by L20–24 there are 10–13 crates on 42 cells. Combo texts ("Combo ×139", "×140"…) stack on top of each other, and labels overlap the board [OBS].
- **Solution:**
  - Let players stack or "dock" crates of the same line into a crate rack once they own more than one.
  - Show combos as one updating counter rather than stacked floaters.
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

*In progress: the playthrough is still running.*


## 16. Final verdict

*In progress: the playthrough is still running.*


## Appendices

*In progress: the playthrough is still running.*


