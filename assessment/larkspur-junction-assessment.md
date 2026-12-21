# Larkspur Junction: Independent Playthrough, Quality Assessment and Improvement Strategy

*Build evaluated: the `www/` folder supplied (single-file HTML game), played at phone size in Chromium. Device dates: Mon 7 Dec 2026 to Mon 1 Mar 2027 (simulated clock). Store assets: the App Store screenshots, Google Play icons and website, and the app preview video supplied.*

**Source labels used throughout:**
- **[H]** observed by hand
- **[A]** automated playthrough
- **[S]** source inspection
- **[M]** store material reviewed
- **[U]** untested
- *opinion* for subjective design judgement
- *prediction* for market predictions

---

> **Corrections (made after the assessment, while starting the fixes).** Three findings were wrong and are retracted. Scores are updated; the original wording is struck through where it appears.
> 1. **The title screen is shown** on every launch on a real device. The boot code skips it only when `navigator.webdriver` is true, i.e. under browser automation such as my test harness. My "title never shown" finding was a harness artefact.
> 2. **Small touch targets.** The small HUD controls (street arrows, request close, Next, till) have invisible padding (`::before` with a negative inset) that makes their real hit areas at least 44×44 px. The developer's own QA test confirms this at 375×667. I had measured only the visible size. Board cells are 41 px at 375 width with a small gap. That remains a minor note, not an issue.
> 3. **The iPad layout problems don't apply.** The app is configured as iPhone-only, so an iPad runs it in an iPhone-sized window. The overlap I saw at 820×1180 in a browser won't occur on an iPad.
>
> Effect on scores: First impressions 6 → 7, Mobile usability 5 → 6. Overall 53.3 → **54.1** (rounded to 54).

## One-page summary

| | |
|---|---|
| **Overall score** | **54 / 100** (weighted, section 12; music N/A) |
| **Personal enjoyment** | **6 / 10** (about 8 in week 1, about 4 from day 14 on) |
| **Release readiness** | **Beta (late beta).** It's feature-complete and technically very stable. It isn't a release candidate: IAP, ad and crash-report keys are placeholders, the native features are untested, and the late-game UI overflows. |
| **Potential after P0 and P1 work** | **about 62 / 100** (section 16) |
| **Played** | Levels 1-10 by hand; 10-58 by an automated player (taps and drags only, 4 sessions a day); hand spot-checks at levels 17, 20, 21, 30, 33, 40, 48, 50 and 58; all four seasonal fairs; weekly resets; 4 screen sizes plus iPad |

**In one paragraph.** Larkspur Junction is a warm, well-made merge-2 restoration game with a genuinely good premise: you're the agent sent to close a dying railway town, and you restore it instead. The first two weeks are its best. A new street opens every two or three days, each grey building turns to colour above the board, and the townsfolk's lines give it meaning. Technically it's excellent: fast, light, and with no errors in about 12 weeks of simulated play. Its problem is what happens after the last of its 48 buildings is restored, at about level 28 (day 14). For the next 20 levels nothing on screen changes, and coins and energy become effectively unlimited. Civic projects, the right idea, arrive only around level 49 and are over by level 55. Along the way the yard becomes a sorting chore. The game "spends" its one great idea in a fortnight and fills the rest with reward ladders.

**Top 5 strengths**
1. **The before/after living street.** A grey building turning to colour above the board, with time-of-day lighting, weather, walkers and trains, is a real emotional payoff [H].
2. **Premise and writing.** "So you're the agent they sent to close us down" and a cast of 9 distinct townsfolk [H].
3. **Guidance.** Always-visible cards, gold borders on wanted parts, and a What's-next sheet that keeps about 45 systems navigable [H].
4. **Respectful monetisation and tone.** An honest energy timer, odds shown on salvage crates, auto-granted unclaimed prizes, no pressure to pay [H, S; IAP untested].
5. **Technical quality.** A 656 ms load at 4× CPU throttle, 2.5 MB heap, and zero errors across hundreds of reloads and multi-month clock jumps [H, A].

**Top 10 changes** (section 15)
1. **A second act after the last restoration.** Move the civic projects to level 28-30 and expand them, so the street keeps changing [A, H].
2. **Board decongestion.** One-tap "clear clutter", auto-rack idle crates, and a full-yard prompt that points to the shed [A, H].
3. **Protect needed parts.** Lucky merges must never overshoot a needed level, plus a confirm or one-step undo [H].
4. **Make restores and builds a moment in the street.** Express and civic builds currently get a single line of text. Add 2-3 style choices per building [H].
5. **Economy tuning.** Coins glut at levels 10-20 and again after 46 (450k at level 50). Energy is free at high crate levels. The festival overshoots 3× [A, H].
6. **Fold overlapping reward ladders and till-boost systems together** (5 ladders and 5 income add-ons) [S, H].
7. **Surface off-screen ready cards** and sort ready cards first [H, A].
8. **Fix the HUD overflow** (Menu off-screen from about level 17), ~~the iPad tutorial overlap, and the missing title screen~~ (retracted, see Corrections) [H].
9. **Store assets.** Open the preview video on a merge and a restore, and declutter the screenshots [M].
10. **Release configuration and a device test pass** (IAP, ads, backup, notifications, VoiceOver/TalkBack) [S, U].

**Deliverables in this folder**
- this document;
- `evidence/` (playthrough log, screenshots, per-level and per-session automated data, the automated player's source);
- `coverage.md` (what was tested by hand, by automation, or not at all).

---

## 1. Complete Independent Playthrough

**Method (section 0 compliance).**
- I evaluated only `www/` (served locally, opened in Chromium at a 390×844 phone viewport with touch emulation).
- I didn't open `docs/` or `tools/`, any earlier assessment, or the repository's own test scripts.
- I didn't modify the game.
- Time was simulated by installing a controllable clock in the page (Playwright `clock`). The game reads normal `Date` and timers, exactly as on a device whose clock moves forward. The game's internal clock rate, save and resources were never touched.

| Phase | Levels | How | Device dates |
|---|---|---|---|
| Opening | 1-10 | **Hand**: every tap and drag mine, 4 sessions plus a morning session over 2 days, with real breaks between them | Mon 7 Dec 09:00 → Tue 8 Dec 07:35, 2026 |
| Automated | 10-58 | **Automated player** I wrote (source in `evidence/autoplayer/`). Taps and drags only, 4 sessions a day at about 07:30, 12:30, 18:00 and 21:30 (±20 min, 12% chance of a skipped session), sleep overnight, energy refilling on the clock | Tue 8 Dec 2026 → Mon 1 Mar 2027 (a 39-day idle gap from a bot bug, 12 Jan-20 Feb, is excluded from adjusted day counts) |
| Spot-checks | 17, 20, 21, 30, 33, 40, 48, 50, 58 | **Hand**, on the automated save, as a normal session | at the matching dates |
| Seasons | 20-21 | Automated day + **hand** stall check, on copies of the level 20 save with the device date moved | 24-26 Mar, 24-25 Jun, 25-26 Sep 2027 |

**The playthrough as I experienced it.**
- **Day 1, morning (levels 1-5, hand).** The game opens straight into Hattie Bell's line, "So you're the agent they sent to close us down", over a grey, ruined street. Three coached steps later I'd built the Water Tower's first stage, and at about minute 3 it turned to full colour with a reveal and Gus's line about seeing steam from the county road. That's a fast, confident opening. The first trains and requests followed. Energy ran out at level 5 after about 380 taps, with an honest "full in 3 h 36 min" timer.
- **Day 1, afternoon and evening (levels 6-8, hand).** The first wall: the Clock Tower and Grand Station each wanted two level 7 parts. I made the two mistakes the game doesn't teach. I merged a needed pair into the next level, and a lucky +2 merge skipped the wood 6 I needed. Front Street was finished at about 18:10 with bunting and a letter from Hattie. Fairground Row opened with easy needs, and the relief was palpable. The weekly festival appeared at level 8, coins started piling up, and the yard started filling with off-spec parts.
- **Day 2 morning (levels 9-10, hand).** The till (capped overnight), the daily gift, the wheel, three daily tasks and achievements with reward-labelled buttons I'd overlooked. Level 10 at 07:35.
- **Days 2-7 (levels 10-20, automated plus hand checks).** About one level per half day, with a new system nearly every level, and a new street every 2-3 days (Orchard Lane, Harbor Row, Summit Road). The automated player exposed the mid-game's real problem: board congestion. By level 17 the yard was full of crates and golden low-level parts. The shed fixes it, but nothing on screen points to it. My level 17 hand check also found the HUD overflowing. At level 20 (Sunday evening) the weekly festival was already over-complete (6,002 of 2,000 tickets). I tested the weekly reset by moving the clock to Monday 00:05: everything reset correctly, with a new festival and a new town notice.
- **Days 7-14 (levels 20-30).**
  - Summit Road's last buildings made level 24 the slowest level (1.8 days).
  - Winter Lights began on 18 Dec, on schedule.
  - Silver Lake, the sixth and last street, opened at level 25. By about level 28 (day 14) every one of the 48 buildings was restored.
  - My level 30 hand check felt the change at once: nothing left to rebuild, and the street a row of coin bubbles and upgrade arrows.
- **Days 14-28 (levels 30-40).**
  - County orders, requests, trains and the Evening Express (one car every 3 levels, bought with level 7-8 parts and 4k-14k coins).
  - My bot fell into a level 8 merging trap at level 33 (fixed in the bot; the game-side lesson is recorded).
  - At level 40 I built a Sleeping car stage for 13,300 coins and got a one-line message. It was the flattest payoff in the game, for its main late-game goal.
- **Days 28-45, stall-adjusted (levels 40-58).**
  - The Express was finished at about level 46. After that:
    - coins exploded (450k by level 50);
    - nearly every crate tap became free;
    - new card types appeared: express-route legs, a daily "Meet the Evening Express", and Exhibit for level 8 parts.
  - My bot stalled for 39 in-game days at level 48 on two of these late changes. Exhibit replaces Sell for level 8 parts, and there's a new "Run" button.
  - At level 50 the mayor named me Mayor of Larkspur. The civic projects began: Fairground lights, an orchard avenue, a statue of the agent, Saturday fireworks and more. They're the first visible town changes since day 14, but they're quiet overlays, and all 8 were done by level 55.
  - Level 56 came on about day 43 (stall-adjusted) and level 58 on day 45. At level 58 there was nothing left to unlock or build. A mayor's chest of one part per level is the endgame.

**How my engagement changed.**
- High for the first day.
- Steady through the street restorations (days 2-14), dented by board chores.
- Clearly lower once the town was complete (day 14 onward).
- A small lift at the civic projects (levels 49-55).
- Flat beyond level 56.

The game became more repetitive and less rewarding as it went on. It never became harder in a frustrating way, except at levels 6-7 and 24.

## 2. First Impressions and Onboarding

**Title screen and initial presentation [H, S].** *(Corrected: on a real device the title screen is shown at launch. It's skipped only under browser automation, which is how I saw the game. The rest of this paragraph describes what my harness showed.)* No title screen. A fresh install opens straight onto the yard with Hattie Bell's dialogue card over the board. The game has a polished animated title (logo, train, steam, "Tap to play"), but `showTitle()` runs only after *New game*. A new player never sees the best piece of art in the build, and the app preview video opens on a screen the player will never get. The upside: the player is in the game in under two seconds.

**First 30 seconds [H].** Three lines from Hattie set up the premise and the stakes better than most merge games manage: "So you're the agent they sent to close us down… One building. Then tell me this place isn't worth saving." The muted grey street above the yard reads instantly as "fix this". The HUD (energy, coins, shed, gift, menu, level, XP, Next) is busy but legible at 390×844.

**First five minutes [H].** The coached tutorial is three steps (tap the cabinet, drag a twin onto its twin, press Build) and done in under a minute. About 3 minutes in, the Water Tower turns from grey to full colour behind a full-screen "RESTORED" reveal, and Gus arrives with a line that makes it matter ("Saw steam over the tower from the county road. Thought I was dreaming."). Then the first freight train rolls in. By minute 10 I had restored 2 buildings, loaded 2 trains, filled 2 requests and reached level 3. That is a fast, well-ordered opening.

**Tutorial effectiveness [H].** It teaches by doing, not by text walls, which is good. What it doesn't teach, and I had to discover myself:
- Requirements are exact-level. Merging a needed level-3 pair into a level 4 destroys what the card wanted. It happened to me twice in the first 15 minutes.
- One part counts for only one card. The Clock Tower's chip stayed unlit while a tool 6 sat on the board, because the Hotel had claimed it.
- Lucky merges can skip past the level you need (wood 5+5 gave wood 7 when the Hotel needed wood 6).
- Achievements are claimed by tapping a button labelled "40 coins".
- The till is collected by tapping the coins over the town or the "Collect N" chip.

**Information load [H].** The level-up modal is excellent: what you got, what opened, what's next. The "See what every level unlocks" list is much less so. It shows about 45 systems between levels 3 and 50, plus 7 more "as you play". The game introduces about one new system per level from level 3 to 25, and from level 5 to 10 that's the wheel, workshop, rush orders, weekly festival, seasonal events and the town bank in six levels. The "What's next" sheet (Next button) ranks the best next step with a Go button and keeps the player oriented. It's one of the best UX decisions in the build.

**Does the player know what to do next? [H]** Almost always. The three cards above the yard (two buildings plus a train or request) are always visible, gold borders mark wanted parts, and "Next" fills the gaps.

**How quickly it becomes enjoyable [H].** Within two minutes. The first restore is the hook. It stays enjoyable through level 5 (first energy-out after about 380 taps). The first dip is at levels 6–7, when the Clock Tower and Grand Station each want two level-7 parts (64 base taps each). The new street at level 7 (Fairground Row, back to level 2–5 requirements) restores the momentum.

**Risks of abandonment in onboarding.** (1) Destroying a needed part by merging it, with no undo, and not understanding why the card still says "needed". (2) The level-6 wall. (3) Feature-unlock fatigue from level 8 onwards (festival, seasons, bank and events in four levels).

## 3. Core Gameplay and Mechanics

**Core loop [H].** Tap a crate (1 energy) → a level 1-3 part drops into the 7×6 yard → drag two identical parts together to make the next level (8 levels per line, 9 lines) → cards above the yard ask for specific parts at specific levels → fill a card to build a building stage, load a train or answer a townsperson → restored buildings pay coins into a till. This is the standard merge-2 loop (genre: Merge Mansion, Travel Town, Gossip Harbor, Love & Pies), executed cleanly. Two things make it feel better than the median clone:
1. **Every card is visible and the yard highlights what it needs** (gold borders). You rarely wonder what a part is for.
2. **Restoring a building changes the street you look at.** The payoff is spatial and permanent, not a counter.

**Depth and decisions [H, A].** Real decisions exist but are shallow:
- which crate to tap (energy is the budget);
- which part to keep or sell when the yard fills;
- whether to merge now or hold a pair for a card;
- coins for crate upgrades vs building upgrades vs shed slots.

The exact-level rule creates the only genuinely interesting tension (merging greedily destroys parts you need), but the game punishes it rather than teaching it (section 9, items 9-10). There's no spatial puzzle (position doesn't matter), no resource conversion between lines and no risk/reward choice in the core loop. Contracts (level 13, pay a deposit, deliver in time) and Bold contracts (level 22) are the first optional risk, and they're good, but they arrive late.

**Systems inventory and verdict.** About 45 systems unlock between levels 3 and 50 (in-game list in the evidence folder). Grouped:

| Group | Systems | Verdict |
|---|---|---|
| Core | Crates, merging, building stages, trains, requests, till | Solid; the heart of the game. |
| Board management | Sell, Tidy, shed (racks crates and parts, slots bought with coins), warehouse, bigger shed | Needed. The shed is good relief but hidden; selling is one at a time (A: 172 sells by level 20). |
| Daily routine | Daily gift (7-day ladder), wheel, daily tasks (3, then 4), Gus's night bin, till | Standard and well tuned. Together they make a 3-minute "check-in" worth doing. |
| Weekly | Weekly festival (ticket track, 10 prizes), weekly challenges (5 plus a chest), town notice (one rule per week), contracts, express routes | The festival overshoots at mid levels (6,002 of 2,000 tickets by midweek at level 20). The town notice is a nice light touch. |
| Random yard events | Gold rush, Lucky hour, Peddler, Crows, Fire, Storms/Squalls with Batten down, lightning rods | The best "variety" in the game: they create short active moments. But Gold rush floods the yard with golden low-level parts and adds to congestion. |
| Seasonal | Four seasonal fairs (stall, ribbons, 8 prizes, exclusive decoration) | Fine, but each is the same template; reskins rather than new play. |
| Meta | Building upgrades, decorations, vehicles, string lights, golden buildings, museum, Evening Express (multi-car train build), mayor's chest at 50+ | Lots of "spend coins, number goes up". The Evening Express and museum are the most interesting long goals. |
| Story | 9 townsfolk with hearts, request lines, 3-part stories from level 15, street-completion letters | Charming writing, light integration (below). |

**Redundancy [opinion].**
- Daily tasks, weekly challenges, festival tickets, achievements and the What's-next list all reward the same actions (merge, fill orders). Five progress bars track one behaviour.
- Building upgrades, decorations, vehicles, string lights and golden buildings are five ways to add till income to a building.
- Each is fine alone. Together they are the "systems bloat" pattern of the genre: many menus, little new play. I'd cut or merge at least three of these rather than add more.

**Economy [A, H, S].**
- **Energy:** 1 per 2 min, tank 100 + 2 per level. Generous to level 20, because trains, level-ups and chests refill it. The first energy-out was at level 5 after about 380 taps. From about level 24 energy is the binding constraint: 160-230 generator taps per session, about 1 level per in-game day.
- **Coins:** a glut. 33k at level 20, 53k at level 22, 60k at level 24 (A). Coin sinks are priced in the hundreds (market 50-480, shed slots 50-150, crate upgrades 100-800). Coins stop being a decision by about level 15. The master workshop (2k, 5k, 10k upgrades) and Evening Express stages (4k-14k) soak them up from about level 18 to 45. Once the Express is finished they pile up again: 120k at level 46, 450k at level 50 [A, H]. That removes a whole layer of trade-offs and makes coin rewards (festival, achievements, the till) feel worthless.
- **Energy late:** at crate levels 8+ nearly every tap is free. At my level 50 hand check about 140 taps cost about 1 energy [H]. Energy, the genre's core constraint, effectively disappears.
- **XP:** need(l) grows smoothly (L10→11: 930; L20→21: 2,420; L30→31: about 2,550, a small dip at 29→30 [S]).

**Characters and story fit [H].**
- The premise ("you're the agent sent to close us down") gives the restore loop a reason. Hattie, Gus, Rosa, Abel and the others have distinct voices, and request cards carry their portraits and friendship hearts.
- Restorations trigger short, specific lines ("Saw steam over the tower from the county road"). Street completion brings a letter that opens the next street. That's well done.
- But the story sits beside the loop more than inside it:
  - Requests are the same "give me × 6" mechanic as trains.
  - Hearts unlock little I could feel.
  - The three-part townsfolk stories (level 15) are short text.
  - Nothing in the yard changes because of a character.
- The about 3,400 words of dialogue are good quality and under-used. Players will skip most of it by level 10 because it doesn't change what they do.

**Exploration and discovery [H].** Discovery is mainly "what's the next building or street". Six streets (Front Street → Fairground Row → Orchard Lane → Harbor Row → Summit Road → Silver Lake) give five strong "new place" moments by about level 25. After that, discovery is mostly new menu systems.

**Missing or underdeveloped.**
1. A way to protect or undo needed parts.
2. Bulk board management.
3. Coin sinks that scale.
4. Any reason to care where things are on the board.
5. Character-driven goals that change play (e.g. a townsperson's story unlocking a new crate line or a building interior).

## 4. Level Progression and Pacing

Day counts are in-game days from first launch (Mon 7 Dec 2026, 09:00 device time), playing 4 sessions a day. The full per-level table is in `evidence/automated/per-level.csv` and Appendix A. Bot stalls (level 17, about 1 day; level 21, about 1 day; level 33, about 3-4 days; level 48, 39 days) inflate those levels. The 39-day stall is subtracted in the "stall-adjusted" day column. The others are left in, and they're excluded from the "typical" figures below.

| Stage | Reached (day) | Typical time per level | Generator taps per level | Source |
|---|---|---|---|---|
| 1-5 | 0 → 0.1 | minutes | about 75 | H |
| 6-10 | 0.1 → 0.95 | 2-6 h | about 150-250 | H |
| 11-20 | 0.95 → 7.4 | 0.5 day | 410-930 | A + H at 17, 20 |
| 21-30 | 7.4 → 14.2 | 0.5-1 day (level 24: 1.8 days) | 640-980 | A + H at 21, 30 |
| 31-40 | 14.2 → 27.9 | about 0.8-1 day (excl. the level 33 stall) | 900-1,400 | A + H at 33, 40 |
| 41-50 | 27.9 → 37.4 (adj.) | about 1 day | 1,150-1,620 | A + H at 50 |
| 51-56 | 37.4 → 42.9 (adj.) | about 0.8-1 day | 1,470-1,860 | A |
| 56-58 | 42.9 → 45.4 (adj.) | about 1.2 days | 1,820-2,060 | A + H at 58 |

### Levels 1-5 [H]: enjoyment 8/10
- **Difficulty:** trivial. Cards ask for level 2-4 parts.
- **Speed:** about 75 generator taps per level. Level 5 at the first energy-out, about 380 taps and roughly 1 hour of active play on day 1.
- **New content:** crates, merging, building stages, trains, requests, the till, daily tasks (level 3), building upgrades (level 4), the wheel (level 5).
- **Rewards:** the Water Tower and Depot restores are the best moments in the game. Level-up modals with energy refills.
- **Repetition:** none yet.
- **Motivation and accomplishment:** high. Each restore visibly changes the street.
- **Abandonment risk:** the first energy-out at level 5 with a 3 h 36 min wait. It's honestly presented, but it's the first stop.
- **Opportunities:** teach exact-level needs and one-part-per-card here, not by failure.

### Levels 6-10 [H]: enjoyment 7/10
- **Difficulty:** the first wall at levels 6-7. The Clock Tower and Grand Station each need two level 7 parts (64 base taps each). It's the first time progress felt slow.
- **Speed:** level 7 at day 0.4, level 10 at day 0.95 (morning of day 2). 915 merges total by level 10.
- **New content:** workshop (6), rush orders (7), weekly festival (8), seasonal events (9), town bank (10). Front Street complete at level 7, and Fairground Row opens with easy level 2-5 needs, which is a perfectly placed relief.
- **Rewards:** good. The street completion with bunting and a letter is a highlight.
- **Repetition:** low.
- **Abandonment risk:** the level 6-7 wall, plus feature-unlock fatigue (5 systems in 5 levels).
- **Opportunities:** stagger the unlocks; the bank, festival and seasons could wait until 12-15.

### Levels 11-20 [A, H]: enjoyment 6/10
- **Difficulty:** moderate. Needs climb to level 6-8 parts.
- **Speed:** about 0.5 day per level (410-930 generator taps). Energy was generous: sessions often ended at the bot's step cap with energy left, because trains, level-ups and chests refill it.
- **New content:** almost one system per level (town events, night shift, contracts, salvage, stories, storms, town notice, master workshop, weekly challenges, fires). Streets: Orchard Lane (12), Harbor Row (16), Summit Road (19).
- **Rewards:** coins lose meaning (33k by level 20). The festival finished midweek (6,002 tickets of 2,000).
- **Repetition:** rising. The yard becomes the problem: 172 sells by level 20, the yard full at the level 17 and 20 hand checks, Gold rush flooding it with golden level 1-3 parts.
- **Motivation:** new streets carry it.
- **Abandonment risk:** board-management chores and too many menus.
- **Opportunities:** recommendations 2, 6, 7 and 9.

### Levels 21-30 [A, H]: enjoyment 6/10, falling to 4 at the end
- **Difficulty:** moderate, with one spike. Level 24 took 1.8 days (7 sessions, only 5 orders): finishing Summit Road's last buildings needs several level 8 parts at once.
- **Speed:** otherwise about 1 level per day. From level 24 sessions are energy-bound (the tank empties).
- **New content:** warehouse, bold contracts, bigger market, street decorations, the Evening Express (25), golden polish, express tender, a fourth daily task, county orders (30). Silver Lake, the sixth and last street, opens at level 25 and is finished by level 28.
- **Rewards:** the master workshop upgrades (2k, 5k, 10k coins) finally soak up the coin surplus.
- **Repetition:** high by level 28-30.
- **Motivation:** collapses after the last restore (about level 28, day 14). At the level 30 hand check, every building had a coin bubble and an upgrade arrow and nothing was left to rebuild.
- **Accomplishment:** level 30 felt like a number.
- **Abandonment risk:** **the main abandonment point of the game.**
- **Opportunities:** recommendation 1.

### Levels 31-40 [A, H]: enjoyment 4/10
- **Difficulty:** low to moderate. Crate level 7-8 makes top-level parts cheap: a lamp 8 in 50 taps for 25 energy at the level 40 hand check.
- **Speed:** about 1.2 levels per day in healthy stretches.
- **New content:** Express cars every 3 levels (perks: +25% request pay, +4 shed slots, +20% county pay, +10 energy), crate level 8, bigger shed, museum (35), golden buildings (38), second contract (39).
- **Rewards:** Express stages cost 4k-14k coins plus level 7-8 parts, a real sink. But building a stage gives only a tip-line message ("curtains done, for 13,300 coins"), with no reveal and no change in the street.
- **Repetition:** very high. County orders, requests and trains, the same three card types every session.
- **Motivation:** the Express and the museum are the only long goals.
- **Abandonment risk:** high for anyone who came for the town.
- **Opportunities:** recommendations 1, 4 and 10. Make the Express visible and its stages a spectacle.

### Levels 41-50 [A, H]: enjoyment 4/10, lifting to 5 at the civic projects
- **Difficulty:** none to speak of. At crate level 8+ nearly every tap is free (at the level 50 hand check, about 140 taps for about 1 energy). Coins balloon once the Express is finished: 60k at level 44, 120k at 46, about 450k at 50.
- **Speed:** about 1 level per day (1,150-1,620 generator taps).
- **New content:** Express cars (parlor 43, observation 46, after which the Express "pulls in every evening" as a daily card), luckier merges (44), county charters (45), a richer till (48), express routes (3-leg delivery chains, from about level 47), and level 8 parts going to the county exhibition (Exhibit: +60 XP, +60 coins). Then, once the Express is complete (about level 48-49), **civic projects**: 8 town improvements with character lines that draw something new in a street.
- **Rewards:** the level 50 "Mayor of Larkspur" dialogue is warm ("By the authority of the county… I name you Mayor"), but the level-up itself is just +40 energy, +500 coins and a parcel.
- **Repetition:** very high until the civic projects.
- **Motivation:** the civic projects are the first visible change to the town since day 14, and they're the right idea, but small. The Fairground lights are a string of bulbs over the night street, with no reveal.
- **Abandonment risk:** most players who reached level 40 would already have left.

### Levels 51-56 and beyond [A, H]: enjoyment 3/10
- **Speed:** about 1 level per 0.8-1.2 days (XP need rises to 7,670 at 56 and 8,180 at 58).
- **New content:** none. Every unlock is open at 50.
- **Rewards:** the "mayor's chest" at each level is a single level 5 part, plus +40 energy, +850 coins and 2 parcels.
- **Late content:** all 8 civic projects were finished by about level 55 (A). After that, cards are county orders, trains, requests, express-route legs and the evening Express. At the level 58 hand check, Front Street had gas lamp posts between the buildings, and the balance was 517k coins against 27k route costs. Energy was full.
- **Motivation and accomplishment:** levels are numbers. There's no endgame activity with stakes, goals or choices.
- **Abandonment:** certain for me past level 56, except for returning briefly for a seasonal fair.
- **Opportunities:** recommendations 1, 4, 6 and 11. Make the post-56 game about seasonal and civic content that changes the town, with a real scarcity to plan around.

### Bottlenecks, droughts, imbalances
- **Bottleneck:** the level 6-7 wall (H); level 24, the last Summit Road buildings (A).
- **Content drought:** from about level 28 (all buildings restored) onward (H, A).
- **Economic imbalance:**
  - coins at levels 10-20 (A);
  - festival thresholds at mid levels (H);
  - seasonal stall coin rewards (53-113) at 30-47k balances (H).
- **Stale periods:**
  - mid-session board sorting from level 15 (A, H);
  - every session after level 30 (H).
- **Do higher levels feel meaningful?** To about level 28, yes, because levels arrive alongside new streets. After that, levels unlock perks (percentages, shed slots) rather than anything you can see. Level 50's "Mayor of Larkspur" is the only title-style milestone, and it's a dialogue line plus a chest of one part per level afterwards.

## 5. Visual Design and Artistic Quality

**Overall direction [H].** A warm, outlined cartoon "Americana railway town" style: thick dark outlines, flat fills with soft shading, a muted grey-blue palette for ruins and saturated warm colours for restored buildings. The before/after contrast is the core visual idea, and it works. A restored building in a grey street is instantly readable and satisfying (Water Tower at minute 3, the purple Hotel and the red Fire Hall later). Rye (display) and Bitter (body) are well chosen for the period and legible.

**Buildings and environments [H].** The buildings are the strongest asset. Each has distinct ruin and restored art (an HD set exists), with clear silhouettes (water tower, clock tower, carousel, Ferris wheel, windmill, greenhouse). Street scenes have a sky that follows the device clock (dusk tint at 18:00, night with lit windows at 21:30), seasonal snow in December, bunting when a street is finished, townsfolk and Biscuit the dog walking, and a train crossing. All of this was observed in play.

**Characters [H].** Nine portraits in the same outlined style, with "happy" and "surprised" variants. They're appealing and readable. They appear only in dialogue cards, request cards and small walkers; there's no full-body character art or animation.

**Items and icons [H].** 9 lines × 8 levels (72 parts) plus 4 seasonal lines. Most read well at 47 px. A few levels within a line look similar at board size (crate vs cabinet in Timber, the tool line's hammer vs pickaxe), and the line is identified by tile colour, which colour-blind players can't rely on unless they switch on "Line symbols". With 9 generators and up to 30+ parts, the late board becomes a dense mosaic, as the store's own merge-yard screenshots show.

**Animation and feedback [H].** Generator "TAP" pulse, part fly-out from crate to cell, merge pop with combo text, a coin burst on the till, a full-screen reveal with sunburst (long version for the first four buildings and every street, short after), level-up modal with rays, a train sliding across the street, walkers, steam and birds. Feedback is good for a web game but light compared with genre leaders: no squash-and-stretch on merges, no particle trail into the building, no camera move to the restored building.

**Issues [H].**
- The first frame of the reveal shows scaffolding planks over the finished building (h012).
- The event bar ("Gold rush 2:00…") covers the building names in the street strip (L14).
- The train sprite overlaps building labels as it passes (h015).
- In town view at 430 px wide, the street-name pill overlaps the building label.
- The store feature graphic and title art are painterly and richer than the flat in-game art, a mild promise gap.

**Professional vs indie [H].** The individual assets are near commercial quality. The UI chrome (cream cards, teal buttons) is clean and consistent but generic. What separates it from a top-tier commercial merge game is motion and spectacle: no animated building construction, no camera, few particles, a static yard background, and a small street strip (about 230 px tall on a 390×844 phone) that is the emotional payoff but gets less than a third of the screen.

**Recommendations.** (1) Make the restore a 3–4 second moment *in the street*: scaffolding drops, dust, colour sweep, character walks out; reuse the existing reveal art. (2) Give the street strip more height when the board is idle or after a build. (3) Add an idle animation per restored building (smoke, flag, turning windmill or Ferris wheel). (4) Add a subtle per-line pattern or icon on tiles so colour isn't the only cue.

## 6. User Interface and User Experience

**Layout [H].** It's a single screen with four stacked bands: a HUD (energy, coins, shed, gift, menu; then level, XP bar and Next), the street strip, the order cards, and the 7×6 yard, with a one-line tip bar at the bottom. Everything needed for the core loop is on one screen with no navigation, which suits the genre. The Menu sheet holds the secondary systems (achievements, workshop, festival, Rosa's market, town bank, the Today page, settings and help). The "What's next" sheet (Next button) is the best piece of UX in the build. It ranks the most useful next action and its Go button takes you there, which keeps a 45-system game navigable.

**Information hierarchy [H].** Good early, crowded late. At level 3 the player sees 3 cards and a few parts. By level 17-20 (hand checks) the HUD shows "132/132 +36" energy and "18.2k" coins, and the top bar overflows: the Menu button is clipped by 14 px on a 390-px screen (s17 notes). The street strip gains an event bar that covers building names. The card strip holds 6 cards, of which about 2.5 are visible. The board shows 30-40 parts, many golden. Each piece is individually clear, but together the late screen is busy and important state is easy to miss.

**Off-screen cards [H, A].** At level 21 two cards were ready ("Repair Ferris Wheel · Fix 40" and Abel's "Give") but scrolled out of view to the right. Nothing on the visible screen (no glow, count or arrow) said anything was waiting. My automated player got stuck on exactly this, which is how I found it. A human would lose rewards and till income (repaired buildings pay into the till) without knowing.

**Touch targets [H, measured].** *(Corrected: the small controls have padded hit areas of at least 44×44 px; only the visible sizes are small. See Corrections.)* At 375×667 board cells are 41 px, below Apple's 44 pt minimum. Nine visible controls are under 32 px at every phone size: street arrows (19×20), request close (26×26), the energy "+", the info "i" and others. The core drag-and-merge is forgiving. In about 900 hand merges I misdropped perhaps 1-2%, mostly at 375 width.

**Common-task cost [H].** Building a stage takes 1 tap once the parts are ready. Collecting the till takes 1 tap. Selling or storing a part takes 2 taps (select, then Sell · N or Store). Clearing a full board is the expensive one: you sell parts one at a time (2 taps each). The bot sold 142 parts at level 19 alone. "Tidy" only rearranges. There's no multi-select or "sell all golden duplicates under level N".

**Consistency and terminology [H].**
- Reward-labelled buttons ("40 coins" on achievements, "Fix 40" on repairs) mean the verb is missing. That's clear once learned but costs first-time discoverability.
- Weekly "Harvest Fair" vs seasonal "Harvest Supper" are two systems with near-identical names.
- "Lucky hour" lasts 3 minutes.
- The What's-next Go button once opened the festival instead of the achievements it named.

**Accessibility settings [H].** Settings has toggles for Music, Sound effects, Vibration, Larger text and Line symbols (a shape per part line, so colour isn't the only cue). There is no in-game reduced-motion toggle, but [S] the CSS honours the OS "Reduce motion" preference for several animations. Larger text and Line symbols both worked in my test (a11y-*.png). Cells carry aria-labels with the part name and level, which is a good base for VoiceOver, though I couldn't test with a real screen reader (untested).

**One-handed use [H].** At 390×844 and 430×932 the board sits in the lower 55% of the screen and is reachable with a thumb. The HUD (gift, menu, Next) is at the very top and is not. This is acceptable because those are occasional actions.

**Screen sizes [H].**
| Size | Result |
|---|---|
| 375×667 | Everything fits, but it's tight. Cells are 41 px and the street strip shrinks. Usable. |
| 390×844 | The reference layout. Best balance. |
| 430×932 | Good. In town view the street-name pill overlaps the building label. |
| iPad 820×1180 | The intro dialogue overlaps the tutorial coach bar, so there are two "Skip" buttons and clipped text (ipad820-dialog-crop.png). |
| iPad 1024×1366 | A letterboxed phone column with small text and large empty margins. Playable, but not an iPad layout. |

**Responsiveness [H, measured].** Very good. With 4× CPU throttling, cold load took 656 ms, taps took 44-81 ms to respond, a merge took 87 ms, the longest task was 142 ms, and the JS heap was 2.5 MB (perf-L10-4xcpu.json). No hitching during the 5 days of automated play and no page errors.

**Verdict.** The interface is clean, friendly and responsive, and its guidance (cards, gold borders, What's next) is better than average for the genre. It doesn't scale to its own late game. Card overflow, top-bar overflow, board management by single sells and small secondary targets make levels 17+ feel cluttered and fiddly. Fixing those four things would lift it to a genre-standard UI.

## 7. Audio, Music, and Immersion — score N/A (not heard)

I could not hear any audio in this environment, so everything below comes from source inspection [S]. The score is N/A. The fixed weights given for the other 24 categories already total 100, so no redistribution is needed (section 12).

**What exists [S].**
- No audio files ship with the game. All sound is synthesized at runtime with the Web Audio API: oscillator "voices", a music-box timbre, a harp, pads, filtered noise and bells, through a generated reverb tail ("a small warm room"), a master gain of 2.4 and a dynamics compressor used as a limiter.
- **Music:** two procedural songs. A daytime tune (`SONG`) and an evening tune (`EVE`, 72 bpm, music box and harp) switch automatically at dusk and night by the device clock ("the music follows the town's sky"). Each repetition varies the arrangement over three passes (harmony, octave-up melody). Music stops when the app is hidden and resumes on return. It starts only after the first tap, as browsers require.
- **Sound effects:** about 50 named effects keyed to actions, including spawn, merge, combo, lucky, gold, build, restored, street, level, deliver, train, coin, till, crow, fire/splash, storm/thunder, parcel, flask, wheel, sell, shed, and vehicles (bike, bus, car, van, tractor).
- Separate toggles for sound effects and music in the menu, plus a haptics toggle in the native build.

**Risks a listening test should check (on a real iPhone and Android phone, speaker and headphones):**
1. Loudness and clipping. The master gain is 2.4 into a compressor, so check that rapid merge combos don't pump or distort and that levels match other apps.
2. Listener fatigue. Only two songs, so check loop length and whether the day tune becomes grating after 20+ minutes. Sessions in the automated run often lasted 20–30 in-game minutes.
3. Whether synthesized timbres sound "chiptune-cheap" next to the warm painted art. This is the biggest presentation risk.
4. Spawn and merge sounds on rapid repetition. The core loop fires them hundreds of times a session.
5. Silent-switch behaviour on iOS, ducking under other audio, and resuming after a phone call.
6. Whether the dusk transition between songs is smooth.
7. Performance of the scheduler (a 120 ms interval) on low-end Android with the screen busy.

**Opportunity.** A short licensed or commissioned acoustic score (fiddle, upright piano, harmonica), with a stinger for each restored building and street, would match the period setting far better than synthesis, at a modest cost in download size.

## 8. Player Engagement, Retention, and Replayability

**Short-term goals [H].** Excellent. There are always 3 visible cards, each a few merges from done, and a train timer counting down. The What's-next sheet adds 3-4 ranked side goals. There's never a moment without an obvious next step.

**Medium-term goals [H, A].** Strong until about level 28. The next building, then the next street, is a clear, visual, motivating goal. A new street arrived every 2-3 in-game days (Fairground Row day 1, Orchard Lane day 2, Harbor Row day 4, Summit Road day 6, Silver Lake day 12). After the last building (about level 28, day 14), the medium-term goal becomes the Evening Express: one car per three levels, unlocked by level, not by play. That's a much weaker pull, because the payoff is a train car rather than a transformed street.

**Long-term goals [H, A, S].** Level 50 "Mayor of Larkspur" with a mayor's chest per level after 50, the museum (level 8 part of each line), golden buildings, express routes, four seasonal fairs a year with exclusive decorations. There's enough for a committed player, but it's mostly "more of the same loop for bigger numbers".

**Emotional investment and attachment [H].** Moderate. The town is likeable and the first restores matter. Hattie and Gus are the characters I'd remember. Hearts and three-part stories exist, but I never felt a townsperson's story change anything I did. The town is "mine" only in the sense that I restored it. I made no choices about how it looks (decorations are a coin sink with fixed art).

**Daily routine [H, A].** A real and well-designed one:
1. Collect the till (pays up to the cap while away).
2. Daily gift (7-day ladder).
3. One wheel spin.
4. Gus's night bin.
5. 3-4 daily tasks with a chest.
6. Weekly challenges.
7. The festival track.
8. A seasonal stall with 3 orders a day when one is running.
9. Then one tank of energy (about 15-25 minutes).

That's a good 20-minute session, 3-4 times a day.

**Answers to the questions:**
- *Would I continue after the first session?* Yes. The first restore and the first street are a strong hook.
- *Would I return tomorrow?* Yes. The till, gift and an unfinished street are enough.
- *Day 3:* still restoring Orchard Lane (level 13-15), with new systems arriving (contracts, salvage, stories). It's busy but still fresh.
- *Day 10:* level 22-23, finishing Summit Road. Sessions are a check-in routine plus one tank. The board is crowded and selling is chore-like, but there's a street to finish.
- *After one week?* Probably. Level 20, with Summit Road and Silver Lake still ahead.
- *After one month?* Doubtful. By day 14 every building is restored and the rest is orders for numbers. I'd expect a casual player to drift away here unless a seasonal fair is running.
- *After level 56?* No, as things stand. Every unlock and all 8 civic projects are done by about level 55. What remains is the same orders, plus a one-part mayor's chest per level, with 500k coins and full energy and nothing to spend them on.
- *Would I recommend it?* To a friend who likes cosy merge games and hates aggressive monetisation, yes, with the caveat that it runs out of story by week 3.
- *Strongest reason to continue:* the next building turning from grey to colour, and the town's warmth.
- *Strongest reason to stop:* when the town is finished there's nothing new to see. Before that, the yard turns into a sorting chore (sell, store, rack).
- *Most likely abandonment point:* around level 28-30 (day 14-15), when the last building is restored. The civic projects that could hold players don't start until about level 49 (about day 37). A secondary risk is around level 17-20, when board congestion peaks.

**Replayability [S, H].** Low by design. There's one fixed town, a fixed building order and no choices. "New game" exists in the menu but replays the same content. That's normal for the genre (players don't replay merge games), so it's weighted low.

**Retention recommendations (non-manipulative):** see section 14, items 1-4. In short: make the post-restoration game about the town (a living town with problems to solve, choice-based decoration, new seasonal streets) rather than more reward ladders.

## 9. Technical Performance and Quality Assurance

**Stability [H, A].** Across about 4 hours of hand play and the about 12-week automated run (device dates Tue 8 Dec 2026 to Mon 1 Mar 2027) (thousands of taps and drags, a page reload at every session, simulated breaks of up to 10 hours, and clock jumps of several months for the seasonal tests), I saw **no JavaScript errors, crashes, softlocks or save loss**. The page error listener in the automated player logged nothing. Saves survived every reload and every device-clock change I made. No progression blocker was found in the game itself. My bot stalled five times: level 17 (full yard), level 21 (off-screen ready card), level 33 (merged everything to level 8), and level 48 twice (a new "Run" button, and Exhibit replacing Sell for level 8 parts). Each was a bot limitation that a person resolves in seconds, and I checked each by hand on the same save. But each points to a real UX weakness (items 7, 8, 22 and 23). The game itself never blocked progress.

**Performance [H, measured, 390×844, Chromium with 4× CPU throttle].** Cold load 656 ms. Tap-to-response 44-81 ms. Merge 87 ms. Longest main-thread task 142 ms (the restore reveal). JS heap 2.5 MB. The whole game is a 502 KB HTML file plus PNG art. That's excellent for a mobile WebView. I didn't test on real low-end Android hardware (untested).

**Issue list.** Severity: Critical (blocks progress or loses data), High (hurts many players), Medium (noticeable), Low (cosmetic).

| # | Issue | Where / level | Steps to reproduce | Expected | Actual | Severity | Fix | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | ~~Title screen never shown~~ RETRACTED: a harness artefact | First launch and every resume | Fresh install, or reopen the app | Branded title ("Tap to play") once per launch, as in the app preview video | Goes straight to the yard. `showTitle()` is only reached from Menu → New game | Medium (first impression, store-video mismatch) | Show the title on a cold start (skippable after day 1) | H, S |
| 2 | Release keys are placeholders | `www/native-bridge.js` | Inspect the file | Real RevenueCat keys, production AdMob units, Sentry DSN | `REPLACE_WITH_…` keys, Google sample ad units, `REPLACE_WITH_SENTRY_DSN` | Critical for release (IAP and crash reporting can't work), none for the web build | Fill in the keys and verify on a device build | S |
| 3 | Web build grants free "test purchases" | Shop, outside the native app | Open any paid pack in a browser | No purchase possible on the web | "Complete test purchase" grants the item (`TEST_SHOP = !IN_APP`) | Low (only if the web build is ever hosted publicly) | Gate on an explicit dev flag, not `!IN_APP` | S |
| 4 | ~~Restore reveal first frame shows scaffolding over the finished building~~ NOT REPRODUCED in a real-time capture (frame 0 shows scaffolding over the ruin, as designed): a screenshot-timing artefact | Every restore, first seen at the Water Tower (minute 3) | Restore any building and watch the first reveal frame | The restored art, or a clean ruin → restored transition | Scaffolding planks are drawn on top of the restored building (h012) | Low | Hide the scaffold layer when the reveal starts | H |
| 5 | Top bar overflows | Level 17+ (large numbers) | Have energy "132/132 +36" and coins "18.2k" at 390 px width | All HUD buttons visible | Menu button clipped by 14 px (x 362-404 on a 390 viewport) | Medium | Shrink the pills, drop the "+36" backup into a badge, or allow two rows | H |
| 6 | iPad dialogue overlaps the tutorial coach | 820×1180, first minute | Fresh start at iPad size | One dialogue card | Two "Skip" buttons, clipped coach text (ipad820-dialog-crop) | Medium (iPad is a store requirement for universal apps) | Position the coach relative to the board, not the viewport | H |
| 7 | Ready cards can be off-screen with no signal | Level 15+ (5-6 cards) | Have more cards than fit, with the ready one at the end | Some indicator (glow at the edge, count, or ready cards sorted first) | Nothing visible. Repair income and requests sat uncollected (s21-stuck) | High | Sort ready cards to the front and/or add an edge badge | H, A |
| 8 | No path from a full board to the shed | Level 15-20 | Fill all 42 cells | The tip or a prompt points to the shed and selling | The tip suggests only "Tidy", which can't free cells | Medium | When full, show "Board full: store crates in the shed / sell" | H, A |
| 9 | Lucky merge overshoots the needed level | Any level | Merge two level-5 parts when a card needs level 6 | Luck should never hurt, or should be optional | A +2 lucky merge gives level 7. Higher parts don't satisfy the card | Medium | Cap the lucky bonus at the highest level any card needs, or let higher parts satisfy | H |
| 10 | Needed parts can be merged away with no protection | Any level | Merge the two level-3 parts a card needs | Warning, lock or undo | They become a level 4 and the card is unmet | Medium | Long-press to lock, or a one-step undo | H |
| 11 | Festival track overshoots | Level 20, weekly festival | Play normally through a week | The final prize near the end of the week | 6,002 tickets vs the 2,000 final prize. Finished midweek | Medium (balance) | Scale the ticket goals by level, or add repeatable tiers | H |
| 12 | Coin glut | Level 15+ | Play normally | Coins a meaningful choice | 33k by level 20, 53k by level 22 (A). The sinks (market, upgrades, shed) cost hundreds | High (balance) | Add level-scaled sinks or scale coin rewards down | A, H |
| 13 | Event bar covers building names | Any timed event | Trigger Gold rush or Lucky hour | Names readable | The bar overlaps the street labels | Low | Move the bar to the card strip or shrink it | H |
| 14 | Town view at 430 px: street pill overlaps a label | 430×932 town view | Open town view | No overlap | The street pill covers the first building's name | Low | Layout tweak | H |
| 15 | ~~Small touch targets~~ RETRACTED for controls (padded hit areas ≥ 44 px); cells 41 px at 375 remain a minor note | All sizes | Measure | ≥ 44 pt | Cells 41 px at 375; 9 controls under 32 px | Medium | Raise the minimum hit areas | H |
| 16 | ~~"What's next" Go opened the wrong sheet~~ NOT REPRODUCED: every Go button routes correctly at levels 10 and 20. Most likely a mis-tap on the festival row directly above | Level 9 | "Collect an achievement reward" → Go | Achievements | The festival opened | Low | Fix the route | H |
| 17 | Workshop upgrade list reorders after a purchase | Level 6+ | Buy an upgrade | Stable order | The list jumps | Low | Keep a stable order | H |
| 18 | "Lucky hour" lasts 3 minutes | Random event | Trigger it | The name matches the duration | 3:00 countdown | Low | Rename it ("Lucky minutes") or lengthen it | H, A |
| 19 | Lucky wheel result is shown only in the footer | Level 5+ | Spin the wheel | The prize shown in the wheel | It appears in the tip bar only | Low | Prize pop-up | H |

**Checked and not a bug.**
- XP shows 0/N after a level-up, but overflow XP carries over [S]. Retracted.
- One till payout looked smaller than its chip once [H]. It wasn't reproduced in 10+ later collections [A].
- Transparent elements in some screenshots were a capture artefact from CSS fades on real time.

**Economic exploits [S, H].**
- Moving the device clock forward fills energy and the till and advances daily and weekly content. This is common to the genre. There's no server time check because the game is offline.
- I found no duplication or infinite-reward exploits in play.

**Late-game issues added from levels 40-50 [H, A].**

| # | Issue | Where / level | Steps | Expected | Actual | Severity | Fix | Source |
|---|---|---|---|---|---|---|---|---|
| 20 | Express and civic builds have no reveal | Level 25+ (Express), 49+ (civic) | Build an Express stage or civic project | A payoff similar to a building restore | A one-line tip ("curtains done, for 13,300 coins"). Civic lights appear silently in a street | Medium (design) | Reuse the reveal; pan to the street | H |
| 21 | Top bar overflow worsens | Level 40+ | Energy "178/178 +44", coins "27.5k", shed "70/78" | All HUD visible | Shed count truncated, Menu almost entirely off-screen at 390 px | High (Menu is the only route to many features) | Compact HUD | H |
| 22 | Three different discard verbs | Level 30-48 | Select a level 8 part at different stages | One consistent action | "Sell" early, "Store" to the Express siding, then only "Store / Exhibit" (no Sell) once exhibitions open | Low | Keep Sell alongside Exhibit; explain the change once | H |
| 23 | All crates can end up on the rack with a full yard | Level 48 | Rack crates (as the shed suggests), let the yard fill | A prompt to clear space or bring a crate back | Only the tip line hints ("Oil drum is resting on the crate rack…"). Nothing can be produced until the player opens the shed | Low-Medium | Suggest Exhibit/Sell for top-level parts when the yard is full | H, A |
| 24 | The one-part-one-card rule can't be overridden | Level 40 | Have one bake 7, needed by both a civic or Express card and a county order | Choose which card gets it | It's allocated automatically to the first card; the county order stays blocked | Low | Let a tap on a chip reassign | H |

## 10. Game Identity and Competitive Positioning

**Genre and audience.** Merge-2 restoration ("merge parts, rebuild a town"), with a narrative frame and a light management layer (till, upgrades, contracts). The primary audience is adult casual players aged about 30–65 who play Merge Mansion, Travel Town, Gossip Harbor, EverMerge and Love & Pies style games. The cosy setting and the absence of interstitial ads also suit players who left those games because of aggressive monetization.

**Clear identity? Mostly yes.** "A dying railway town, an agent sent to close it, and you decide to save it" is a good, specific premise with a credible emotional arc. Railway Americana (water tower, freight trains, stationmaster, Evening Express) is a coherent theme that I didn't find in the leading merge titles. Those lean on mansions, mysteries, seaside resorts or restaurants.

**What differentiates it [H].**
1. A visible before/after street that is always on screen above the board. Most competitors hide the "home" behind a tab.
2. The real-clock living street: dusk, night, seasons, walkers, passing trains.
3. Restraint in monetization: no forced ads, optional rewarded ads, plain-language energy shop, odds shown on salvage crates.
4. Freight trains as timed bonus orders that pay energy, a neat loop that softens energy walls.
5. Accessibility: a "Line symbols" colour-blind aid, larger text, reduced motion support [S].

**Cohesion.** Strong in the first 10 levels. It weakens as systems accumulate (wheel, workshop, rush orders, festival, seasons, bank, events, night shift, contracts, salvage crates, stories, storms, notice, master workshop, weekly challenges, fires, warehouse, bold contracts, market, decorations, express, polish…). Many are standard live-ops scaffolding attached to the same loop rather than ideas that come from the railway premise. The ones that do (freight trains, Evening Express, county orders, express routes) are the most distinctive and deserve the focus.

**Generic or derivative features.** Daily gift ladder with streak reset, lucky wheel, battle-pass-style weekly festival, daily tasks plus chest, achievements, salvage loot crates, golden parts, combos. All are competent; none is memorable.

**Comparison with commercial titles [market knowledge, not measured]:**
| | Larkspur Junction | Typical genre leader |
|---|---|---|
| Narrative | 9 characters, about 3,400 words, short scenes | Continuous episodic story, cliffhangers, thousands of lines |
| Meta | 6 streets, 48 buildings, upgrades | Room-by-room decorating with choices, or a full map to explore |
| Board | 7×6 = 42 cells, 9+ generators by level 14 | Larger boards (often 7×9) plus inventory, fewer active generators |
| Player choice | Almost none (fixed order of buildings and stages) | Decoration choices, branching areas, event selection |
| Live ops | Weekly festival, seasonal fair 4× a year, all scripted locally | Rotating limited events every few days, with new items and art |
| Monetization | Gentle, optional | Aggressive energy and gem economy |
| Production | Strong static art, light animation, synthesized audio | Full animation, voiced or score audio, cinematic reveals |

**Lessons to borrow without losing identity.**
- Give players a choice inside restoration (two or three paint, sign or awning styles per building), as decorating games do. It creates ownership at low cost because the art pipeline already has ruin and done variants.
- Use the story as the order source. Competitors drive every order through a character with a line. Here the buildings are generic "Stage 1 of 2" cards and characters speak only on arrival or request.
- Fewer, bigger events with their own art and mini-story, instead of many always-on systems.

**Strongest selling points.** The railway-town premise and before/after street, no-pressure monetization, cosy real-time town, and accessibility options.

**Competitive disadvantages.** Small team production values (animation, audio), smaller content and story volume, a dense late board with exact-level frustrations, and no social or competitive features.

## 11. Apple App Store and Commercial Potential

*Verified findings are marked [H], [A], [S] or [M] (store material reviewed). Everything labelled "prediction" is opinion; no download or revenue figures are invented.*

**Store page [M].**
- **Name and subtitle:** "Larkspur Junction / Merge parts, rebuild a town" is clear and searchable. The name alone doesn't say "game" or "merge", so the subtitle does the work. Good.
- **Icon:** the dog (Biscuit) with the water tower reads cleanly at 40–60 px and is the most distinctive of the three. The station and train alternatives get muddy at small sizes. Keep the dog; A/B the train only if the data asks for it.
- **Screenshots (10 at 1290×2796):** real gameplay with consistent teal frames and short captions. Slide 1 (before/after) is the strongest and correctly placed. Slides 2, 4, 5, 6 and 9 show very dense boards, which reads as "busy" at search-result size. Slide 7 ("Meet the townsfolk") shows a small dialogue box rather than a character. Slide 10 is a menu. Slide 1's caption "Two towns · forty-eight buildings · nine friends" uses "two towns" where the game has one town plus a branch-line lake.
- **Preview video (28 s, 886×1920, H.264/AAC) [M]:** opens on the title art (which players never see; see section 2), then about 10 seconds of a nearly static yard and building reveals. The merge action, the core verb, is barely visible, and there's no tap-to-merge close-up. The first 3 seconds should show a satisfying merge and a building turning from grey to colour.
- **Description:** accurate but feature-list heavy (about 4,000 characters listing 30+ systems). It front-loads the story well, then reads like a changelog. The keywords include "puzzle" and "relax", which match the category, but "merge" isn't in the keyword field (it's in the subtitle, which Apple indexes, so that's acceptable).
- **Claims to verify before release:** "your town is kept in iCloud" and the 9+ rating with loot-box disclosure. Both are untested here.

**Release readiness of the build [S].** `www/native-bridge.js` still has placeholder RevenueCat keys (IAP will not work), Google's sample AdMob units (test ads), and no Sentry DSN (no crash reports). These are blocking configuration items, not code defects.

**Assessment by criterion (prediction unless marked):**
- *Marketability:* moderate. The railway premise is fresh in the category; the art is appealing in stills.
- *Target audience:* adult casual merge and decorate players, plus cosy-game players who are ad-averse.
- *First-impression appeal:* good in-game [H] (fast onboarding, strong first restore). The store page is average (busy screenshots, a weak video hook).
- *Visual competitiveness:* below the category leaders in motion and spectacle; comparable in static art.
- *Retention potential:* the first week is plausible [A: daily structure, streets turn over every 1–3 days early on]. The month-1 risk is repetition: one loop with stacked reward ladders.
- *Organic and word-of-mouth potential:* low to moderate. There's nothing shareable (no social, no photo mode, no player-made content), so the premise has to carry it.
- *Review risk:* likely positives are "no forced ads", "cosy", "charming town". Likely negatives are "board gets cluttered", "merged the wrong thing and lost it", "too many menus", "repetitive after the first streets". The energy wall is less likely to draw complaints, because energy income is generous mid-game [A].
- *Monetization:* gentle. Starter pack $1.99, coins $0.99 and $4.99 (and larger), coin-bought energy with daily doubling, rewarded ads (5 a day), a no-ads product. Coins piled up in my run (33k by level 20, 450k by level 50 [A]), which makes the coin packs nearly worthless to an engaged player. The best-converting merge games sell energy and time; here coins buy energy at 50c for 40E, so a coin pack is an energy pack in disguise. That's honest, but low pressure.

**Current stage: late beta.** It is feature-complete, stable across about 11 weeks of simulated device time in automated play [A], and polished in the first hour. It isn't a release candidate because of the store-config placeholders, the untested native features (IAP, ads, backup, notifications), and the design debt in board management and feature sprawl.

**What must change to compete.** A stronger first 3 seconds on the store page, more motion and spectacle in restoration, board-management relief (reserve, auto-store, a bigger board or fewer simultaneous generators), choice and ownership in the meta layer, and a narrower, deeper set of systems tied to the railway premise.

## 12. Comprehensive Scoring System

Scale: 5 = a typical released title in the genre, 8+ = genre-leading. Sources in brackets.

| Category | Weight | Score | Justification |
|---|---|---|---|
| First impressions | 4 | 7 (corrected from 6) | Strong premise line, instant play, a grey street that reads as "fix this", and a restore at minute 3 [H]. Held back by the missing title screen, a busy HUD for a first view, and a store video that shows a screen the player never sees [H, M]. |
| Onboarding and tutorials | 4 | 7 | A 3-step coached tutorial that teaches by doing. Cards, gold borders and What's next keep you oriented [H]. Doesn't teach exact-level needs, one-part-per-card or lucky overshoot, which I learned by losing parts [H]. iPad coach overlap [H]. |
| Ease of learning | 3 | 7 | The core verb is learned in 30 seconds. About 45 systems arrive at about one per level, but the What's-next sheet keeps it manageable [H]. Three different verbs for discarding a part (Sell, Store, Exhibit) appear late [H]. |
| Core gameplay | 9 | 6 | A clean, satisfying merge-2 loop with visible, purposeful orders and a strong restore payoff [H]. It's genre-standard rather than better: no spatial play, exact-level punishment, and from about level 15 a sorting chore [A, H]. |
| Gameplay depth | 5 | 4 | Few real decisions: crate choice, keep or sell, coin allocation [H]. Contracts and bold contracts add the only risk [S, A]. By level 40-50 energy and coins are both effectively unlimited (452k coins; free taps), so decisions vanish [H]. |
| Gameplay variety | 4 | 5 | The yard events (fire, crows, squalls, gold rush, peddler) are good short interruptions [A, H]. Four seasonal fairs share one template [H]. After level 28 every session is the same three card types [H]. |
| Progression and pacing | 6 | 5 | Excellent sawtooth pacing through six streets to about level 28, day 14 [A, H]. Then a 20-level drought until civic projects at about level 49, with only Express stages (no visible payoff) in between [H, A]. Walls at 6-7 and 24 [H, A]. |
| Difficulty balancing | 3 | 6 | Never frustratingly hard. The level 6-7 and level 24 walls are mild [H, A]. Late game is too easy rather than too hard (free taps, unlimited coins) [H]. |
| Resource and economic balancing | 5 | 3 | Energy is well tuned early [H] and irrelevant late [H]. Coins glut at levels 10-20 (33k), are absorbed at 18-45 by the master workshop and Express, then glut again (120k at 46, 450k at 50) [A]. Festival overshoot 3× at level 20 [H]. Stall rewards of 53-113 coins against balances of 30-450k [H]. |
| Visual quality | 4 | 6 | Appealing, consistent building and character art; a clock-driven sky, snow and night lights [H]. Late street strip covered by 90-px coin bubbles and arrows [H]. Dense late board [H]. |
| Artistic direction | 3 | 7 | Cohesive railway-Americana with a before/after colour language that carries the theme [H]. Distinctive in the category. |
| Animation quality | 3 | 4 | Functional pops, fly-outs and a reveal card [H]. No in-street construction, no squash-and-stretch, no animation at all for Express or civic builds [H]. |
| UI/UX design | 4 | 5 | Clear cards and an excellent What's-next sheet [H]. Doesn't scale to the late game: HUD overflow from level 17 (Menu off-screen by level 40), off-screen ready cards, single-part selling, several mis-named or misrouted items [H, A]. |
| Mobile usability | 4 | 6 (corrected from 5) | Portrait one-hand board, fast response (44-87 ms at 4× throttle) [H]. Cells 41 px at 375 width, 9 controls under 32 px, iPad not adapted [H]. |
| Music and sound design | — | N/A | Not heard. Synthesized music and about 50 effects exist [S]. Section 7. |
| Atmosphere and immersion | 3 | 7 | The living street (time of day, weather, walkers, trains) and the writing create a warm, specific place [H]. Undermined late by UI icons covering the art [H]. |
| Originality | 3 | 5 | The theme and premise are fresh for merge games [H]. The mechanics and meta systems (wheel, gift ladder, festival track, golden parts, salvage crates) are standard [H, S]. |
| Player engagement | 5 | 6 | Strong session-to-session hooks and a good daily routine [H, A]. Engagement falls clearly after the town is finished [H]. |
| Player retention potential | 7 | 5 | Prediction: good day-1 to day-7 shape (new streets every 2-3 days) [A]. Weak month-1 shape (nothing visible to work toward from day 14 until civic projects) [A, H]. |
| Replayability | 2 | 2 | One fixed town and build order, no choices. Normal for the genre, but low [H, S]. |
| Content depth | 5 | 5 | 48 buildings in 6 streets, 9 characters, 8 Express stages, 8 civic projects, 4 seasonal fairs, a large systems list [S, A, H]. The visible content runs out at about day 14 for a 4-session-a-day player [A]. |
| Technical stability | 4 | 8 | No errors, crashes, softlocks or save loss across 10 weeks of simulated device time, hundreds of reloads and multi-month clock jumps [A, H]. Fast and light [H]. One unreproduced harness anomaly (section 9). |
| Professional polish | 4 | 5 | The first hour looks professional [H]. Late-game layout overflow, flat payoffs, placeholder release keys and small bugs say "late beta" [H, S]. |
| App Store competitiveness | 3 | 4 | Prediction: an attractive name, icon and premise. Busy screenshots, a weak video hook, and lower production values than category leaders [M]. |
| Commercial potential | 3 | 4 | Prediction: a viable niche (cosy, ad-light merge), but retention past week 2 and low monetisation pressure limit revenue (section 11). No data invented. |
| **Personal enjoyment** | separate | **6** | I enjoyed days 1-10 (about 7-8). Days 14-40 sat around 4. Civic projects lifted it slightly. |

**Calculation.**
- The 24 weighted categories listed (all except Music) total exactly 100. So moving music's weight onto the others changes nothing: no reweighting was needed, and every weight below is the one given.
- Weighted sum = Σ(weight × score) / 10.

| Category | Weight | Score | Weight × score |
|---|---|---|---|
| First impressions | 4 | 7 | 28 |
| Onboarding and tutorials | 4 | 7 | 28 |
| Ease of learning | 3 | 7 | 21 |
| Core gameplay | 9 | 6 | 54 |
| Gameplay depth | 5 | 4 | 20 |
| Gameplay variety | 4 | 5 | 20 |
| Progression and pacing | 6 | 5 | 30 |
| Difficulty balancing | 3 | 6 | 18 |
| Resource and economic balancing | 5 | 3 | 15 |
| Visual quality | 4 | 6 | 24 |
| Artistic direction | 3 | 7 | 21 |
| Animation quality | 3 | 4 | 12 |
| UI/UX design | 4 | 5 | 20 |
| Mobile usability | 4 | 6 | 24 |
| Music and sound design | — | N/A | — |
| Atmosphere and immersion | 3 | 7 | 21 |
| Originality | 3 | 5 | 15 |
| Player engagement | 5 | 6 | 30 |
| Player retention potential | 7 | 5 | 35 |
| Replayability | 2 | 2 | 4 |
| Content depth | 5 | 5 | 25 |
| Technical stability | 4 | 8 | 32 |
| Professional polish | 4 | 5 | 20 |
| App Store competitiveness | 3 | 4 | 12 |
| Commercial potential | 3 | 4 | 12 |
| **Total** | **100** | | **541** |

**Overall = 541 / 10 = 54.1, reported as 54 / 100** (53.3 before the corrections above). Personal enjoyment (not weighted): **6 / 10**.

## 13. What the Game Does Well

Preserve these. They're the reasons the game works.

1. **The restore moment and the living street [H].** A grey building turning to full colour above the board, with a character line and a full-screen reveal, is the emotional core. Night lighting, December snow, bunting on a finished street and walkers make the street feel like a place. Nothing in the roadmap should shrink this. Several items (section 14) make it bigger.

2. **Always knowing what to do next [H].** Visible cards with exact requirements, gold borders on wanted parts, and the "What's next" sheet with a Go button. That's a better guidance system than many commercial merge games, and the reason the game is easy to learn despite about 45 systems.

3. **The writing and the premise [H].** "So you're the agent they sent to close us down" is a real hook. The townsfolk are distinct, warm and economical (about 3,400 words total, none of it padding). The tone (gentle, small-town, railway Americana) is consistent from the dialogue to the art to the event names (Neighbor week, Freight week, Winter Lights).

4. **Respectful monetisation design [S, H; IAP itself untested].**
   - The energy-out sheet is honest (an exact refill time, a coin option, an optional ad).
   - Salvage crates show their odds.
   - Prizes you reach but don't collect are granted automatically when a seasonal event ends.
   - There's no pay-to-skip pressure in the first 10 levels.
   Keep this. It will matter for reviews.

5. **Light, fast, offline [H, measured].** It loads in 656 ms on a 4× throttled CPU, uses a 2.5 MB heap and has had zero errors in weeks of simulated play. Saves survived every reload and every clock change. That's a strong technical base.

6. **Short active moments inside a calm loop [H, A].** Fires, crows, squalls (batten down for 8 energy), peddlers and gold rushes interrupt the tap-merge rhythm with something to react to, without punishing you harshly. This is the best seed for more variety. These events could grow into the game's signature.

7. **The street-by-street structure [H, A].** Six streets, each starting with easier requirements after the previous street's hardest ones, give a sawtooth difficulty curve. That gives a clear sense of moving on, five times in the first ~25 levels.

8. **Accessibility basics [H].** Line symbols (a shape per part line), Larger text and aria-labels on cells are present and work. Few small studios ship these.

**Don't change unnecessarily:** the art style and palette, the HUD layout below level 15, the tutorial length (three steps is right), the honest energy-out sheet, the dialogue voice, and the seasonal calendar structure (four fairs, 21 days each).

## 14. Recommended Improvements and New Features

Ranked by expected impact. 15 items. Complexity: S = days, M = 1-3 weeks, L = a month or more, for a small team familiar with the code.

### 1. Give the town a second act after the last restoration
- **Problem [A, H]:** all 48 buildings are restored by about level 28 (day 14 of my run). From there the cards are county orders, requests and trains for coins and XP. The Evening Express adds a car every 3 levels, with no visible payoff. The game *does* have the right idea: 8 civic projects (gas lamps, fairground lights, an orchard avenue, a statue of the agent, fireworks…) that change the streets. But they unlock only after the Express is complete (about level 49, day 35+), and each shows only as a small overlay in the street with no reveal. Levels 28-49 are the clearest abandonment window in the game.
- **Solution:** first, cheaply: move the civic projects to start at level 28-30, interleaved with Express stages, and give each one a proper reveal in the street. Then a post-restoration "Larkspur grows" layer that keeps the street as the payoff. For example, each finished street gets a second chapter: winter repairs after a storm (reusing the ruin art as a damaged state); a festival build-out (stalls, lights, a bandstand) whose art changes the street; or a new Silver Lake-style branch line every few levels, with the Evening Express as the vehicle that "opens" each. Gate the express cars on delivering parts, not on level.
- **Player experience:** the "grey to colour" moment continues past day 14.
- **Integration:** the reveal, the street scenes, the express, county orders (they become "build materials for the branch line") and the storm system already exist.
- **Expected impact:** this is the main lever on month-1 retention (prediction).
- **Complexity:** L (new art per chapter is the cost).
- **Risks:** content treadmill cost. Mitigate by reusing building art with state variants.
- **Measure:** retention past day 14 and day 30, sessions per day from levels 28-40.

### 2. Fix board congestion with one bulk action and an auto-store rule
- **Problem [A, H]:** the yard fills from about level 15. The bot sold 172 parts by level 20 (142 at level 19 alone). Hand checks at 17, 20 and 30 found 0-3 free cells. Selling is 2 taps per part. "Tidy" only rearranges. The shed exists but nothing points to it.
- **Solution:**
  - (a) A "Clear clutter" button when the yard is full or nearly full. It previews and then sells, in one tap, every part no current card, train or stall can use below the highest needed level, keeping golden ones optional.
  - (b) Auto-rack crates no card needs (the game already computes this: "Rack the 3 crates no order needs").
  - (c) When the yard is full, the tip line offers the shed and Clear clutter, not Tidy.
- **Player experience:** removes the biggest chore of the mid-game.
- **Integration:** reuses the shed logic and the "nothing left to build needs one" text.
- **Impact:** high on session satisfaction.
- **Complexity:** S-M.
- **Risks:** players selling things they wanted. Mitigate with the preview and a one-step undo.
- **Measure:** sells per session, % of sessions starting with fewer than 5 free cells, session length.

### 3. Protect needed parts and make luck never hurt
- **Problem [H]:**
  - Exact-level cards plus free merging let players destroy the pair a card needs, with no undo.
  - Lucky merges (+2 levels) can skip the level a card needs (wood 5+5 gave wood 7 when wood 6 was needed).
- **Solution:** any one of:
  - (a) A part that exactly matches an open card shows a small lock; merging it asks once ("Abel needs this. Merge anyway?"), with "don't ask again".
  - (b) A lucky merge never exceeds the highest level any open card needs in that line.
  - (c) A one-step undo for the last merge.
- **Player experience:** removes the two "the game cheated me" moments I hit in the first hour.
- **Complexity:** S.
- **Risks:** fewer "accidental" energy sinks, so a slight energy-sales impact.
- **Measure:** rate of a merge that destroys a needed part (log it), early-session churn.

### 4. Make restorations a bigger in-street moment, and let players choose a style
- **Problem [H]:** the restore reveal is a full-screen card. The street, the game's best asset, gets about 230 px and no construction animation. Players make no choices about their town.
- **Solution:**
  - Play the restore in the street: scaffolding drops, dust, a colour sweep, a townsperson walks out. Reuse the reveal art.
  - For the final stage of each building, offer 2-3 paint, awning or sign variants (palette swaps of the existing art).
- **Player experience:** ownership ("my Larkspur") and a stronger payoff.
- **Integration:** decorations and golden buildings could merge into this choice system (it replaces systems, not adds).
- **Impact:** high for attachment and for store video and screenshots.
- **Complexity:** M (palette swaps are cheap; animation is moderate).
- **Risks:** art pipeline cost per variant.
- **Measure:** share of players changing styles, day-7 retention, store conversion (video A/B).

### 5. Surface ready cards that are off-screen; sort ready cards first
- **Problem [H, A]:** at level 21 the repair (till income) and a request were ready but scrolled out of view, with no indicator. My automated player stalled on it for four sessions. A player would just lose income.
- **Solution:** ready cards move to the front, and an edge badge or glow shows "2 ready" when any are off-screen.
- **Complexity:** S.
- **Risk:** none notable.
- **Measure:** time from card-ready to claim.

### 6. Rebalance coins and give them a meaningful late sink
- **Problem [A]:** coins pile up from level 10 to 20 (33k at level 20) while sinks cost hundreds. The master workshop (2k-10k upgrades) and the Express absorb them later. Coin rewards in festivals and seasonal stalls (53-113 coins) are meaningless from about level 15.
- **Solution:** scale festival, achievement and stall coin rewards by level or replace them with energy or parts. Make building upgrades level-scaled. Tie item 4's style choices to coins.
- **Complexity:** S (tuning).
- **Risk:** players who saved coins feel nerfed; apply going forward.
- **Measure:** coin balance distribution by level, coins spent per day.

### 7. Scale the weekly festival to the player's level
- **Problem [H]:** at level 20 the track was 6,002 tickets against a 2,000 final prize. Everything was claimed midweek.
- **Solution:** scale ticket thresholds by level band, or add the "grand festival" extra prizes (currently level 42) earlier as repeatable tiers.
- **Complexity:** S.
- **Measure:** day of week the final prize is reached (target: day 5-6 for a daily player).

### 8. Show the title screen on cold start, and fix the iPad and HUD layouts
- **Problem [H, S]:**
  - The branded title (which the preview video opens on) is never shown.
  - At 820×1180 the tutorial coach overlaps the dialogue.
  - At 1024 width it's a letterboxed phone column.
  - The top bar clips the Menu button from about level 17.
- **Solution:**
  - Title on cold start, skippable after day 1.
  - Anchor the coach to the board.
  - Give the iPad layout a side panel for cards and the street.
  - Compact HUD numbers (energy backup as a badge).
- **Complexity:** S for the title and HUD, M for iPad.
- **Measure:** no clipped elements at the four tested sizes. iPad session length.

### 9. Merge overlapping reward ladders
- **Problem [S, H]:** daily tasks, weekly challenges, festival tickets, achievements and the What's-next list all reward the same actions. Building upgrades, decorations, vehicles, string lights and golden buildings all add till income. About 45 systems arrive at about 1 per level, from level 3 to level 50.
- **Solution:** fold daily tasks and weekly challenges into the festival track (tasks give tickets). Fold vehicles, string lights and golden buildings into item 4's style choices. Unlock the rest in fewer, bigger moments.
- **Impact:** less menu fatigue, clearer goals.
- **Complexity:** M.
- **Risks:** losing the "something new every level" feeling. Replace it with item 1's content beats.
- **Measure:** menu opens per session, feature-usage rates.

### 10. Let characters drive goals that change play
- **Problem [H]:** about 3,400 words of good dialogue, but requests are the same mechanic as trains, and hearts and stories don't change what you do.
- **Solution:**
  - At heart milestones, a townsperson gives something unique to the board: Gus's bin upgrades; Rosa's stall sells a rare line; Hattie's story unlocks the Express route.
  - Show a one-line reason on each building card ("Rosa wants the bakery open by the fair").
- **Complexity:** M (mostly writing and small mechanics).
- **Measure:** request completion rate, dialogue skip rate.

### 11. Seasonal fairs: one new mechanic each, not just a reskin
- **Problem [H]:** Blossom, Regatta, Harvest and Winter Lights share the same template (3 stall orders, the same ribbon thresholds, one exclusive decoration).
- **Solution:** keep the template and add one twist per season. For example:
  - Regatta: a timed "race" order chain.
  - Harvest: a shared town table that fills over the 3 weeks.
  - Winter: light-up streets that change the night scene.
  - Blossom: plant a garden on a finished street.
- **Complexity:** M per season.
- **Measure:** seasonal participation and completion rates.

### 12. Larger touch targets and a "left/right-hand" option
- **Problem [H]:** cells are 41 px at 375 width. 9 controls are under 32 px (street arrows 19×20, request close 26×26).
- **Solution:** a minimum 44 pt hit area (padding, not bigger art). Move occasional HUD actions into a bottom bar option.
- **Complexity:** S.
- **Measure:** mis-tap rate (taps landing between targets).

### 13. A store-page first 3 seconds that shows the core verb
- **Problem [M]:** the preview video opens on the unseen title screen, then about 10 s of a nearly static yard. The core merge is barely visible. Several screenshots show dense, hard-to-read boards.
- **Solution:** open on a close-up merge chain ending in a grey-to-colour restore. Use cleaner, less crowded boards in screenshots. Replace slides 7 and 10 with the street at night and a seasonal fair.
- **Complexity:** S.
- **Measure:** product-page conversion (App Store Connect / Play Console experiments).

### 14. Make Gold rush help instead of clutter
- **Problem [A, H]:** Gold rush floods the yard with golden level 1-3 parts (15 golden parts on the board at level 17).
- **Solution:** golden parts from Gold rush spawn at the crate's best level, or Gold rush raises the sell value of existing golden parts instead of adding more.
- **Complexity:** S.
- **Measure:** free cells after Gold rush.

### 15. Finish the release configuration and test native features on devices
- **Problem [S]:** placeholder RevenueCat keys, Google sample AdMob units, no Sentry DSN. Web "test purchase" grants items. IAP, ads, iCloud/Android backup, notifications, haptics and VoiceOver/TalkBack are untested.
- **Solution:** fill in the keys, gate test purchases on a dev flag, and run a device test pass (purchase, restore purchases, ads, backup restore, notification opt-in, VoiceOver walkthrough of the tutorial).
- **Complexity:** S-M.
- **Measure:** a passing device checklist.

## 15. Prioritized Development Roadmap

Effort is for a small team that knows the codebase: XS < 2 days, S = 2-5 days, M = 1-3 weeks, L = 1-2 months. Numbers in brackets refer to section 14 (recommendations) or section 9 (issues, "I-").

| # | Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Release configuration [15] | Placeholder IAP, ads and crash-report keys. Web test purchases grant items | Real keys, production ad units, Sentry DSN, test shop behind a dev flag | P0 | Blocks release | Low | XS | Store accounts | A device build buys, restores and shows production ads, and a test crash reaches Sentry |
| 2 | Device test pass [15] | IAP, ads, backup, notifications, haptics, VoiceOver/TalkBack untested | Scripted checklist on 2 iOS + 2 Android devices | P0 | Avoids launch-day failures | Low | S | #1 | All checklist items pass, defects logged |
| 3 | Off-screen ready cards [5] (I-7) | Ready repair or request invisible to the right | Sort ready cards first + edge badge | P0 | Lost income and confusion | Low | XS | — | A ready card is never fully off-screen without a badge |
| 4 | HUD overflow (I-5) and iPad coach overlap (I-6) [8] | Menu clipped from about level 17. Two "Skip" buttons on iPad | Compact HUD, anchor the coach to the board | P0 | Basic polish, store review risk | Low | S | — | No clipping at 375/390/430/820/1024 at levels 1, 20 and 40 |
| 5 | Board decongestion [2] (I-8) | Yard full from level 15. Sells one at a time. Shed not signposted | "Clear clutter" preview + one tap, auto-rack idle crates, full-yard tip → shed | P1 | Removes the main mid-game chore | Medium | M | — | Sells per session at level 15-25 down 70%. Median free cells at session start ≥ 8 |
| 6 | Protect needed parts / no harmful luck [3] (I-9, I-10) | Merging away a needed pair. Lucky +2 overshoots | Lock badge + confirm on needed parts; cap lucky level at the highest needed level; 1-step undo | P1 | Removes "cheated" moments in hour 1 | Low | S | — | No lucky merge exceeds a needed level. Confirm shown when merging a matched part |
| 7 | Second act after the town is finished [1] | All 48 buildings done by about level 28 (day 14). Then orders only | Street chapters (storm repairs, festival build-outs, new branch lines) that change the street art | P1 | Biggest month-1 retention lever (prediction) | High | L | Art pipeline | A visible street change at least every 2 levels from level 28 to 56 |
| 8 | In-street restore moment + style choice [4] | Payoff confined to a modal. No ownership | Animate the restore in the street. 2-3 palette variants per building's final stage | P1 | Attachment, better store video | Medium | M | — | Restore plays in the street in ≤ 4 s. Each building has ≥ 2 selectable styles |
| 9 | Economy tuning [6, 7] (I-11, I-12) | Coin glut at levels 10-20. Festival overshoots 3× | Level-scaled coin rewards and sinks. Level-scaled festival thresholds | P1 | Rewards feel meaningful again | Low | S | — | Festival final prize reached on day 5-6 for a daily player. Coin balance below 5 days of income at level 20 |
| 10 | Title screen on cold start (I-1) [8] | The best art is never seen. Video mismatch | Show the title on launch (skippable after day 1) | P1 | First impression | Low | XS | — | Title shows on every cold start for the first 3 days |
| 11 | Store video and screenshots [13] | Hook doesn't show merging. Busy boards | New 30 s video opening on merge → restore. Cleaner screenshots | P1 | Conversion | Low | S | #8 helps | Video shows a merge in the first 2 s. A/B test run |
| 12 | Merge overlapping reward ladders [9] | 5 ladders reward the same actions. About 45 systems | Tasks feed the festival. Vehicles, lights and gold fold into styles | P2 | Less menu fatigue | Medium | M | #8 | Menu entries reduced by ≥ 30%, with no loss of rewards |
| 13 | Touch targets [12] (I-15) | Cells 41 px at 375. 9 controls < 32 px | 44 pt hit areas | P2 | Fewer mis-taps | Low | XS | — | All interactive hit areas ≥ 44 pt at 375×667 |
| 14 | Gold rush yields useful parts [14] | Floods the yard with golden level 1-3 parts | Spawn at the crate's best level or boost sell value | P2 | Less clutter | Low | XS | — | Free cells after Gold rush ≥ before |
| 15 | Small bugs (I-4, I-13, I-14, I-16 to I-19) | Reveal scaffold frame, event bar over names, 430 px town-view overlap, Go misroute, list reorder, "Lucky hour" 3 min, wheel prize in footer | Fix each | P2 | Polish | Low | S | — | Each issue no longer reproduces |
| 16 | Characters drive goals [10] | Story beside the loop | Heart milestones give unique board perks. Card subtitles with reasons | P3 | Attachment | Medium | M | — | Each of 9 townsfolk has ≥ 1 perk that changes play |
| 17 | Seasonal twists [11] | Four identical fair templates | One new mechanic per season | P3 | Variety | Medium | M ×4 | — | Each fair has a mechanic not used elsewhere |
| 18 | iPad layout [8] | Letterboxed phone column at 1024 | Two-pane layout (street + cards beside the yard) | P3 | iPad players | Medium | M | #4 | Uses ≥ 80% of the iPad screen width |
| 19 | Social / shareable moments | Nothing to share | Postcard export of a finished street (the album exists), visit a friend's town | P4 | Organic growth | High | L | #8 | Share sheet used by ≥ 5% of players who finish a street |
| 20 | Player-designed street | No creative layer | One "free" street where players place restored buildings and decorations | P4 | Long-term ownership | High | L | #7, #8 | Prototype tested with players |

**Highest impact for the least effort:** #3 off-screen cards (XS), #6 protect needed parts (S), #9 economy tuning (S), #10 title screen (XS), #4 HUD and iPad overlap (S), #14 Gold rush (XS), #5 board decongestion (M, but the highest day-to-day impact).

**The 10 changes that together would improve the game most:**
1. A second act after the town is finished (#7).
2. Board decongestion (#5).
3. Protect needed parts, no harmful luck (#6).
4. The in-street restore moment plus style choices (#8).
5. Economy and festival tuning (#9).
6. Merge overlapping reward ladders (#12).
7. Off-screen ready cards (#3).
8. HUD, iPad and title fixes (#4, #10).
9. Store video and screenshots (#11).
10. Release configuration and the device test pass (#1, #2).

## 16. Final Verdict

1. **Is the game genuinely fun?** Yes, for its first two weeks. Restoring a grey street one building at a time, with a charming cast, is genuinely enjoyable. It isn't fun in the same way afterwards: from about day 14 it becomes a pleasant but empty routine.
2. **Easy to learn, difficult to master?** Easy to learn, yes. Difficult to master, no. There's little to master. The only skill is not merging away a needed pair, and by level 40 free taps and unlimited coins remove any resource challenge.
3. **Enough variety for long-term interest?** Not yet. The yard events and seasonal fairs help, but the card types after level 28 are always the same three, and the fairs share one template.
4. **Does progression feel meaningful and rewarding?** Through six streets, yes, strongly. Levels 28-49 mostly unlock percentages and shed slots, and the Express stages have no visible payoff. Civic projects (level 49+) restore some meaning, too late.
5. **Distinct identity?** Yes: a dying railway town you were sent to close, a living real-time street, and gentle monetisation. It's the game's biggest asset, and the systems layer dilutes it.
6. **Does it look and feel professionally developed?** The first hour does. The late game shows its seams: HUD overflow, flat payoffs, icons over the art, small bugs. Overall it's a polished late beta, not yet a commercial-grade product.
7. **Would I personally download it?** Yes, from the premise and icon.
8. **Would I voluntarily continue playing?** For about two weeks. I wouldn't have stayed for the stretch from level 30 to 49.
9. **Would I recommend it to friends?** To friends who like cosy merge games and dislike aggressive monetisation, yes, with "it's best in the first two weeks".
10. **Would I spend money on it?** Possibly the starter pack or no-ads, as a thank-you. There's no pressure to spend: energy and coins are plentiful. That's good for reviews but hard on revenue (IAP untested).
11. **Is it ready for an App Store release?** Not yet. Placeholder IAP, ad and crash-report keys, untested native features, HUD overflow in the late game, and an iPad layout bug in the first minute. Technically it's close (the P0 list is about two weeks). For competitiveness, recommendations 1-3 matter more.
12. **What's preventing it from becoming exceptional?** The game has one great idea (restore the town) and spends it by day 14. Everything after is reward scaffolding rather than new things to see or decide.
13. **Single biggest weakness:** the content cliff after the last restoration (levels 28-49), made worse by an economy where nothing is scarce.
14. **Single biggest strength:** the before/after living street with its characters. You can see that you saved the place.
15. **From good to outstanding:**
    - a second act that keeps changing the street (civic projects moved earlier and expanded, new chapters);
    - player choice in how buildings look;
    - a board that never becomes a sorting chore;
    - luck that never punishes;
    - fewer, deeper systems tied to the railway (routes, the Express as something you see arrive).
16. **Realistic commercial potential after the recommended improvements (prediction):** a credible niche title in the cosy merge-restoration space, with good reviews likely from players fleeing aggressive competitors. It's unlikely to challenge category leaders without much larger live-content production. Revenue will depend on adding a monetisable scarcity (time-limited events, cosmetic styles) without losing the gentle tone. I have no data to put numbers on this, and I don't.

**Current rating: 54/100** (corrected from 53) (weighted, section 12). **Personal enjoyment: 6/10.**

**Potential rating if the P0 and P1 items in section 15 are done well: about 62/100** (same weights). Assumed changes, each tied to a specific recommendation:
- Second act and civic projects moved earlier: progression +2, retention +1, engagement +1, content depth +1.
- Decongestion and part protection: core gameplay +1, UI/UX +1.
- Economy and festival tuning: economy +3, depth +1.
- In-street restores and style choices: animation +2, polish +1, originality +1.
- Title, HUD, iPad and touch fixes: first impressions +1, mobile usability +1.
- New store assets: App Store competitiveness +1.

Recomputed: 619 / 10 = 61.9.

This doesn't assume new art beyond palette variants and street overlays. It reaches "a good, distinctive genre title", not "genre-leading". Genre-leading would require production scale (animation, audio, live events) beyond these recommendations.

## Appendix A. Per-level automated data (levels 11-58)

"Reached next" is the device time the next level was reached. Day counts start at first launch (Mon 7 Dec 2026, 09:00). The "stall-adjusted" column removes the 39-day idle gap (12 Jan-20 Feb 2027) caused by a bug in my automated player. Levels 17, 21 and 33 also contain shorter bot stalls (see the playthrough log). Levels 1-10 were played by hand (section 4 and the playthrough log). The full CSVs are in `evidence/automated/`.

| Level | Reached next (device time) | Day since install | Day (stall-adjusted) | Hours on level | Sessions | Generator taps | Merges | Orders filled | Restored / street |
|---|---|---|---|---|---|---|---|---|---|
| 11 | 2026-12-08 22:08 | 1.5 | 1.5 | 0.3 | 0 | 412 | 389 | 9 | Collect 3 / Fairground Row |
| 12 | 2026-12-09 07:52 | 2.0 | 2.0 | 9.7 | 1 | 450 | 383 | 17 | 18 of 40 restored / Orchard Lane |
| 13 | 2026-12-09 18:16 | 2.4 | 2.4 | 10.4 | 2 | 513 | 477 | 15 | 20 of 40 restored / Orchard Lane |
| 14 | 2026-12-10 07:21 | 2.9 | 2.9 | 13.1 | 2 | 573 | 582 | 11 | 21 of 40 restored / Orchard Lane |
| 15 | 2026-12-10 18:11 | 3.4 | 3.4 | 10.8 | 2 | 596 | 624 | 15 | 23 of 40 restored / Orchard Lane |
| 16 | 2026-12-11 07:38 | 3.9 | 3.9 | 13.4 | 1 | 670 | 677 | 19 | 28 of 40 restored / Harbor Row |
| 17 | 2026-12-12 12:23 | 5.1 | 5.1 | 4.8 | 1 | 429 | 482 | 10 | 29 of 40 restored / Harbor Row |
| 18 | 2026-12-12 21:48 | 5.5 | 5.5 | 9.4 | 2 | 757 | 823 | 17 | 30 of 40 restored / Harbor Row |
| 19 | 2026-12-13 17:56 | 6.4 | 6.4 | 20.1 | 3 | 927 | 922 | 22 | Collect 6 / Summit Road |
| 20 | 2026-12-14 18:16 | 7.4 | 7.4 | 10.7 | 2 | 799 | 839 | 19 | Collect 6 / Summit Road |
| 21 | 2026-12-16 12:42 | 9.2 | 9.2 | 5.1 | 1 | 637 | 600 | 17 | Collect 4 / Summit Road |
| 22 | 2026-12-17 07:41 | 9.9 | 9.9 | 19 | 3 | 978 | 1040 | 27 | Collect 5 / Summit Road |
| 23 | 2026-12-17 13:02 | 10.2 | 10.2 | 5.3 | 1 | 816 | 886 | 27 | Collect 4 / Summit Road |
| 24 | 2026-12-19 07:35 | 11.9 | 11.9 | 42.6 | 7 | 967 | 1219 | 5 | Collect 3 / Summit Road |
| 25 | 2026-12-19 12:30 | 12.1 | 12.1 | 4.9 | 1 | 755 | 881 | 25 | Collect 5 / Silver Lake |
| 26 | 2026-12-19 21:32 | 12.5 | 12.5 | 9 | 2 | 779 | 867 | 20 | Collect 6 / Silver Lake |
| 27 | 2026-12-20 17:43 | 13.4 | 13.4 | 20.2 | 3 | 902 | 1000 | 15 | Collect 3 / Silver Lake |
| 28 | 2026-12-21 07:38 | 13.9 | 13.9 | 13.9 | 2 | 762 | 856 | 23 | Collect 9 / Silver Lake |
| 29 | 2026-12-21 12:46 | 14.2 | 14.2 | 5.1 | 1 | 688 | 812 | 23 | Collect 3 / Silver Lake |
| 30 | 2026-12-23 07:21 | 15.9 | 15.9 | 23.7 | 3 | 1083 | 999 | 4 | Collect 11 / Silver Lake |
| 31 | 2026-12-23 17:53 | 16.4 | 16.4 | 10.5 | 2 | 832 | 879 | 35 | Collect 3 / Silver Lake |
| 32 | 2026-12-24 12:47 | 17.2 | 17.2 | 18.9 | 3 | 1120 | 1059 | 12 | Collect 3 / Silver Lake |
| 33 | 2026-12-29 07:42 | 21.9 | 21.9 | 0.1 | 0 | 84 | 121 | 0 | Collect 10 / Silver Lake |
| 34 | 2026-12-29 21:45 | 22.5 | 22.5 | 14.1 | 3 | 973 | 1097 | 44 | Collect 4 / Silver Lake |
| 35 | 2026-12-30 12:59 | 23.2 | 23.2 | 15.2 | 2 | 1045 | 1112 | 35 | Collect 14 / Silver Lake |
| 36 | 2026-12-31 18:28 | 24.4 | 24.4 | 29.5 | 4 | 1142 | 1477 | 8 | Collect 8 / Silver Lake |
| 37 | 2027-01-02 07:23 | 25.9 | 25.9 | 36.9 | 6 | 1382 | 1831 | 5 | Collect 12 / Orchard Lane |
| 38 | 2027-01-03 07:41 | 26.9 | 26.9 | 24.3 | 3 | 1110 | 1352 | 34 | 40 of 40 restored / Silver Lake |
| 39 | 2027-01-04 07:52 | 28.0 | 28.0 | 24.2 | 2 | 1188 | 1325 | 43 | Collect 4 / Silver Lake |
| 40 | 2027-01-05 18:27 | 29.4 | 29.4 | 24.4 | 3 | 1296 | 1629 | 5 | Collect 7 / Silver Lake |
| 41 | 2027-01-07 12:36 | 31.2 | 31.2 | 42.2 | 6 | 1624 | 2137 | 1 | Collect 11 / Silver Lake |
| 42 | 2027-01-08 07:50 | 32.0 | 32.0 | 19.2 | 3 | 1266 | 1440 | 49 | Collect 7 / Silver Lake |
| 43 | 2027-01-08 21:47 | 32.5 | 32.5 | 13.9 | 3 | 1603 | 1568 | 57 | 40 of 40 restored / Silver Lake |
| 44 | 2027-01-09 18:19 | 33.4 | 33.4 | 0.2 | 0 | 285 | 259 | 10 | Collect 5 / Silver Lake |
| 45 | 2027-01-10 12:59 | 34.2 | 34.2 | 18.7 | 3 | 1590 | 1538 | 65 | 40 of 40 restored / Silver Lake |
| 46 | 2027-01-11 12:21 | 35.1 | 35.1 | 23.4 | 4 | 1456 | 1542 | 50 | Collect 10 / Silver Lake |
| 47 | 2027-01-12 12:29 | 36.1 | 36.1 | 24.1 | 3 | 1348 | 1626 | 49 | Collect 4 / Orchard Lane |
| 48 | 2027-02-20 21:57 | 75.5 | 36.5 | 3.9 | 1 | 861 | 874 | 41 | Collect 3 / Silver Lake |
| 49 | 2027-02-21 18:31 | 76.4 | 37.4 | 20.6 | 3 | 1377 | 1508 | 48 | Collect 3 / Front Street |
| 50 | 2027-02-22 18:18 | 77.4 | 38.4 | 10.7 | 2 | 1155 | 1186 | 43 | Collect 9 / Orchard Lane |
| 51 | 2027-02-23 13:02 | 78.2 | 39.2 | 18.7 | 3 | 1650 | 1679 | 63 | Collect 4 / Silver Lake |
| 52 | 2027-02-24 12:52 | 79.2 | 40.2 | 23.8 | 4 | 1563 | 1652 | 56 | Collect 11 / Silver Lake |
| 53 | 2027-02-25 12:59 | 80.2 | 41.2 | 24.1 | 4 | 1855 | 2092 | 85 | 40 of 40 restored / Silver Lake |
| 54 | 2027-02-26 12:40 | 81.2 | 42.2 | 23.7 | 4 | 1751 | 2110 | 85 | Collect 4 / Silver Lake |
| 55 | 2027-02-27 07:44 | 81.9 | 42.9 | 19.1 | 3 | 1472 | 1681 | 60 | Collect 4 / Silver Lake |
| 56 | 2027-02-28 12:45 | 83.2 | 44.2 | 29 | 5 | 2058 | 2265 | 92 | Collect 6 / Silver Lake |
| 57 | 2027-03-01 18:26 | 84.4 | 45.4 | 29.7 | 4 | 1817 | 2154 | 101 | Collect 9 / Silver Lake |


## Appendix B. Evidence index

- `evidence/playthrough-log.md`: the running log, hand and automated, in order of play.
- `evidence/findings-working-notes.md`, `evidence/unlock-schedule-ingame.txt`, `evidence/perf-L10-4xcpu.json`.
- `evidence/screenshots/`:
  - `h0xx` hand play, levels 1-10;
  - `s17`-`s58` hand spot-checks;
  - `blossom-*`, `regatta-*`, `harvest-*` seasonal fairs;
  - `sizes*`, `ipad820-dialog-crop` screen sizes;
  - `a11y-*` accessibility settings;
  - `store-sheet`, `icons-sheet`, `video-sheet` store assets;
  - `bot-stall-L48`;
  - `automated/` one screenshot per level and the daily Today sheet from each automated segment.
- `evidence/automated/`: `per-level.csv`, `per-session.csv`, `table.md`, and `raw/` (every JSONL log the automated player wrote, per segment and per seasonal run).
- `evidence/autoplayer/`: `autoplayer.js` (the automated player), `run-seasons.sh`, `summarize.py`.
- `coverage.md`: the coverage list.
