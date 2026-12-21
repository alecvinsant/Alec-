# Running playthrough log (Larkspur Junction, www/ build)

Device: Chromium (Playwright), iPhone UA, touch enabled, 390x844 unless noted. Device clock is simulated via Playwright's clock API (the device's clock, not the game's), starting Mon 7 Dec 2026 09:00 local.
Legend: [H] = hand play (I chose every action after looking at the screen/board), [A] = automated player, [S] = source inspection.

## Session 1, day 1 (Mon 7 Dec), 09:00-

- [H] Launch: no title or splash; it opens straight onto the yard with Hattie Bell's dialogue box over the board. A title element exists in the DOM but is display:none on a first launch.
- [H] Intro: 3 lines from Hattie ("So you're the agent they sent to close us down... One building. Then tell me this place isn't worth saving."). The premise is clear in 15 seconds.
- [H] Tutorial is 3 coached steps: tap the cabinet, drag the twin onto it, press Build. It finished in under 60 seconds. Ending text: "That is the game: make parts, merge, build. How to play is always in the menu."
- [H] Reloading mid-tutorial (browser restart) resumed at the correct step with the board intact.
- [H] Water Tower stage 2 means the first full restore (about 3 min). Full-screen "RESTORED" reveal with sunburst; the building pops from grey to colour in the street scene. Then Gus Lindqvist (mechanic) arrives with 3 lines.
- [H] Visual glitch: in the first frame of the reveal, scaffolding planks are drawn over the finished tower (h012). Gone a moment later.
- [H] Freight train arrives about 1 minute in, wants 1 wrench (tool 2), and pays +12 coins and +10 energy. Overflow above the cap goes to "backup energy" (the +N beside the energy pill).
- [H] Character requests (Hattie asks for x, Give +17) replace the train card while it is away. Hearts (♥1) build with each character.
- [H] Level 3 reached (Depot restored). The level-up modal clearly lists +energy, +coins and the next unlock, with a "See what every level unlocks" link. Seed cart generator added.
- [H] Daily gift: 7-day ladder (20c, 20E, 40c, L3 part, 60c+20E, L4 part, 150c+L5 part), "missing a day starts the week again", plus a "Watch an ad: collect double" button (ads untested).
- [H] Daily tasks (3 a day plus a chest): Merge 25, Collect from the town till, Make a level 4 part. They reset at local midnight.
- [H] Friction: requirement chips need exact levels (e.g. wood 3), so merging a pair too far (3+3 to 4) destroys an item a card needed. That happened twice in 15 minutes. I noted it as a design issue (no "locked for order" or "reserved" marker).
- [H] Level 4 at about 12 minutes of play (General Store restored, 3/40). Rosa Delgado (shopkeeper) arrives. Building upgrades unlocked.
- [H] The "What's next" sheet (Next button) gives a ranked best next step with Go buttons. Good guidance.
- [H] In-game "Your progress" sheet lists 40+ unlocks from level 3 to 50 plus 7 "as you play" systems (saved as unlock-schedule-ingame.txt). It's very dense. Feature count is a concern.
- [H] Achievements tab: 15 achievements at tier 1. No visible claim button found from the list (the coin total didn't change). Needs follow-up.
- [H] Tapping a restored building opens its upgrades: flower beds 225c for +2c/h (112 h payback), lamp, plaque, vehicle, string lights, plus street goals.
- [H] Menu: Workshop, Rosa's market, Collection album, How to play, Earn and grow, About and privacy, SFX/Music toggles, Larger text, Line symbols (colour-blind aid), Save now, New game.
- [H] Earn and grow: energy regenerates 1 every 2 min (full 106 tank in about 3.5 h). Coin refill 40E for 50c, doubling per buy each day. 5 ads a day for 20E.
- [H] Level 5: lucky wheel. The spin result isn't stated in the sheet; it shows only as a footer toast ("Lucky wheel: a parcel").
- [H] FIRST ENERGY-OUT: level 5, 5/40 restored, 194 merges, 4 trains. About 380 generator taps in total (100 tank + 12 backup + level-up and train energy). Out-of-energy sheet: honest timer (full in 3 h 36 min), 40E for 50c, ad for 20E, Starter pack $1.99, Pouch 300c $0.99, Chest 1,800c $4.99.
- [H] Break of 3 h 40 m (to 12:57), then reopened the app. No welcome-back screen and no title screen. Energy full, till "Collect 94".
- [H] Lucky merge (+2 levels) turned wood 5+5 into wood 7 when wood 6 was needed. Higher parts don't satisfy a card. Luck felt unlucky.
- [H] Requirement chips allocate one part to one card (Clock Tower's tool-6 chip stayed unlit because the Hotel claimed it). Correct, but not explained.
- [H] Level 6: workshop crate upgrades (100c each, then 300c). Buying all four noticeably cut the taps per part. The upgrade list reorders after each purchase (minor).
- [H] Level 6-7 wall: the Clock Tower and Grand Station each needed two level-7 parts (64 base taps each). It was the first time progress felt slow.
- [H] Building "opening" requests (Gus: "The Water Tower is ready to open its doors") connect story to buildings. A nice touch.
- [H] Break of 4 h 55 m to 18:00. Dusk-tinted sky in the street scene. Tip: tap townsfolk walking in town for a daily gift.
- [H] FRONT STREET COMPLETE on day 1 at about 18:10 (level 7, 8/40). Bunting appears over the street and upgrade arrows over every building. Hattie's railway letter opens Fairground Row; a sewing box (cloth) generator is added. The new street's needs drop back to levels 2-5, which gives welcome relief.
- [H] Session 4 (day 1, 21:18). Level 8: the weekly festival "The Harvest Fair" is a ticket track (1 per merge, 5 per train or request, 10 per delivery, 20 for the daily chest) with 10 prizes over the week. It's a reward ladder, not new gameplay.
- [H] Coins began to pile up (1,000+ by level 8). The main sinks are crate upgrades (100 / 300 / 800) and building upgrades (225+). Energy is the true constraint.
- [H] Board at 30/42 cells by the end of day 1. Leftover off-spec parts (e.g. wood 7, cloth 7 from lucky merges) start to clutter it.
- [H] Overnight sleep to Tue 07:27. Till "Collect 220" (capped). Daily gift day 2 = 20 energy (went to backup). The wheel gave a level 3 part. Day 2 tasks: merge 35, help 2 townsfolk, open a parcel.
- [H] Possible till discrepancy: the chip read "Collect 220" but coins rose only 356 to 424 after tapping it. Not reproduced; the source pays the full amount unless a savings "fund" is active. Marked unverified; checked in the automated run.
- [H] Achievements: the claim buttons are labelled with the reward ("40 coins") rather than "Claim", so I missed them on first look (discoverability). Claiming 10 at level 9 gave about 800 coins and 180 XP.
- [H] The "What's next" > Go routing sometimes lands on a different sheet than its label (the "Collect an achievement reward" Go opened the festival). Minor.
- [H] Level 9 at 07:30 on day 2: "Seasonal events" unlocked, but no seasonal event was visible on 8 Dec. Its date window is checked in the source below.
- [H] LEVEL 10 at about 07:35 on day 2 (simulated clock), after 4 sessions (09:00, 12:57, 18:00, 21:18) plus a morning session. 12/40 restored. Save stats: 915 merges, 58 combos, 8 trains, 10 requests, 26 lucky merges, 31 parcels opened, 2 wheel spins, 574 coins from the till. Friend hearts: Hattie 4, Rosa 3, Gus 2, Abel 1.
- Note on the clock: Playwright's installed clock advanced much more slowly than wall time during hand play, so session lengths are measured in actions (each session = one tank, about 110-150 taps) rather than minutes. The breaks between sessions were set explicitly.

## Automated run, levels 10 to 17 (Tue 8 Dec to Fri 11 Dec), then a hand check at level 17
- [A] Trial run: level 10 to 11 in 2 sessions. Till payouts matched the chip (308, 344).
- [A] Energy income is generous mid-game. Sessions regularly hit the bot's 1,000-step cap (about 500 generator taps) with energy to spare: trains (+10E each), level-ups (+20E plus), flasks, daily chests and backup energy.
- [A] Streets: Fairground Row done and Orchard Lane opened by level 12 (day 2), Harbor Row by level 16 (day 4). After a street opens, its first stages are cheap and the bot built 6 stages in 12 minutes.
- [A] Events seen: Lucky hour (3 min), Peddler (4 min, "Have a look"), Gold rush (2 min, golden parts 6x as often).
- [A] BOT BUG (not a game bug): the HUD shows coins as "18.2k" and the bot read that as 182, so it stopped buying upgrades. Fixed.
- [A] BOT STALL: at level 17 (Fri 11 Dec) the board filled (42/42) and the bot couldn't free space. Sessions 10-12 were wasted, so the level 17 data is inflated by about 1 day.
- [H] Hand check at level 17 (Fri 11 Dec 21:50): the board is full of 9 crates, Gus's full bin and 32 parts, 15 of them golden low-level parts from the Gold rush event. As a player I found the shed: "Rack the 4 crates no order needs" (free) and shed slots at 50/100/150 coins. That's real relief, but nothing on the board points to it when the board fills; the tip line only suggests Tidy. Racked 4 crates and bought 2 slots (by hand).
- [H] LAYOUT BUG: with "132/132 +36" energy and "18.2k" coins, the top bar overflows. The Menu button spans x=362-404 on a 390-px screen, clipped by 14 px.
- [A] Bot fixed: k-suffix coin parsing; shed management (rack idle crates, buy slots under 10% of coins, take a racked crate back when an order needs its line).

## Automated run, levels 17 to 20 (Sat 12 Dec to Sun 13 Dec), then a hand check at level 20 and a weekly reset
- [A] L17→18 in 4.8 h (1 session), L18→19 in 9.4 h (2 sessions, 30 sells), L19→20 in 20.1 h (3 sessions, 142 sells). The sells rise sharply: the board is congested with golden and off-spec parts, and orders now ask for level 7-9 parts.
- [A] Coins reached 33.3k by level 20. Spending (crate upgrades, shed slots, building upgrades) can't keep up.
- [A] Summit Road opened at level 19. 33/40 restored at level 20.
- [H] Hand check at level 20 (Sun 13 Dec 19:10): the board is nearly full and the 4th order card is cut off at the right edge. Repaired the Grand Station (a repair card). Weekly challenges (5 plus a chest) are visible, and the daily tasks were already done.
- [H] FESTIVAL OVERSHOOT: The Harvest Fair ticket track showed 6,002 tickets against a 2,000 final prize. Every prize was claimed by midweek, so the festival has no pull for the rest of the week at this level.
- [H] Gold parts merge with plain parts of the same line and level (verified by hand). The bot was keying them separately, which added to its congestion. Fixed in the bot from level 20 on.
- [H] Built the Bank. Each Bank tap gives level 1-3 parts, which refills the board. That's useful, but it makes congestion worse.
- [H] WEEKLY RESET (device clock set to Mon 14 Dec 00:05): the festival reset to 0 tickets as "The Lantern Festival", a new town notice "Neighbor week" appeared, the wheel and daily tasks reset, there were new weekly challenges, and the till showed "Collect 1332".
- [H] Rosa's market (menu, level 20): a special order (a window part for 480c, bought by hand), shelf parts 60-240c, made-to-order 220c, lucky charm 250c, crate grease 300c, coffee for Gus, golden polish (level 27), salvage crate 150c (odds shown) and restock for 50c. It's a sensible coin sink, but cheap against 33k coins.

## Automated run, levels 20 to 21 (Mon 14 to Tue 15 Dec), with a bot stall
- [A] L20→21 took 10.7 h (2 sessions, 799 generator taps, 19 orders). The first session after the weekly reset (Mon 14 Dec) had a fresh festival and new weekly challenges.
- [A] BOT STALL (a bot bug, not a game bug): from Mon 14 Dec 21:41 the bot tapped a ready card's button 976 times per session with nothing happening, for 4 sessions (Mon night to Tue evening). Those 4 sessions are wasted, so level 21 timing is inflated by about 1 day.
- [H] Cause, found by hand on the same save (Tue 15 Dec 21:40): the order strip shows about 2.5 cards on a 390-px screen. Six cards were active, and the ready ones ("Repair Ferris Wheel · Fix 40", "Abel asks for × 6 · Give") were scrolled out of view. The bot's tap landed off-screen. Fixing the Ferris Wheel by hand worked at once ("Ferris Wheel is repaired and earning for the till again").
- [H] UX FINDING: nothing in view signals that a card off to the right is ready (no edge glow, badge or count). With 6 cards a player could easily miss a ready reward. Screenshot: s21-stuck.png / s21-fix.png.
- [A] Bot fixed: when a ready card's button is off-screen, it scrolls the card strip first (a swipe), and it caps repeat taps on one card until XP changes. Resumed Wed 16 Dec 07:00.
- [A] SEASONAL RUN NOTE: the first blossom run started on an empty profile because of a copy-script bug, so it was effectively a fresh game in March 2027 (level 1 to 11 in one simulated day, 4 sessions). It's kept only as a second, independent fresh-start sample; the seasonal runs were redone on a copy of the level 20 save.

## Seasonal events (device date moved into each window on COPIES of the level 20 save; the save itself never edited)
- [A] Each copy was played for one simulated day by the automated player (Blossom 24 Mar 2027, Regatta 24 Jun 2027, Harvest 25 Sep 2027). The timed yard events (Gold rush, Lucky hour, Squall with "Batten down 8 energy", Fire, Crows, Peddler) all fired and were handled. The bot does NOT open the seasonal stall sheet, so it earned 0 ribbons. The seasonal stall was tested by hand below.
- [H] BLOSSOM FAIR (25 Mar 2027, level 20 copy): a "New in Larkspur" card announces it ("Rosa has a stall in town with three orders a day… until April 10"). That card appeared only after I had already opened the event from the Today sheet, a minor ordering issue. A seasonal crate ("Blossom basket") appears in the yard, but the yard was already 41/42 full, so its first part filled the last cell ("The yard is full"). The stall has 3 daily orders (a level 4 seasonal part at +24 ribbons, a level 6 garden part at +16, a level 5 lights part at +14) and 8 prizes at 20/50/90/140/200/270/350/450 ribbons. The top prize is 800 coins, a golden apple and "the blossom cart, a street decoration you can only win here". Delivered the Bell by hand: +14 ribbons, +80 coins. Unclaimed prizes are auto-granted at the end.
- [H] RIVER REGATTA (25 Jun 2027, level 21 copy): identical structure and identical ribbon numbers. The host is Ida, the parts are buoys and rowboats, and the top prize is the regatta mast. Delivered a Rowboat by hand: +16 ribbons. It's a reskin, not a new mechanic.
- [H] WINTER LIGHTS: reached naturally in the main run on Fri 18 Dec 2026 (Today sheet: "Winter Lights · 22 days left, 0 ribbons, 3 stall orders waiting").
- [H, harness note] One save copy (blossom) opened as a fresh level 1 game when I reopened it after the bot run. It could not be reproduced: a second fresh copy of the same save, opened on the same date, loaded at level 20. The regatta copy also loaded correctly. The most likely cause is a leftover process from an aborted earlier run of my seasonal script writing to the same folder. Recorded, not counted as a game bug.
- [H/A] Arithmetic: 3 orders a day pay about 54 ribbons, plus double for the seasonal-crate part. 450 ribbons takes about 8-9 days of the 21-day window, so a daily player finishes comfortably and a casual player (every other day) just about does.
- [H] HARVEST SUPPER (26 Sep 2027, level 21 copy): the same template again. The host is Pearl, the parts are a cider churn, cake and pickaxe, the same 8 ribbon thresholds, and the top prize is the harvest wagon. None of the 3 stall parts was in the yard. All three fairs I opened pay +53/+80/+113 coins per order to a player holding 33-47k coins, so the coin part of the reward is meaningless at this stage.
- Seasonal coverage summary: Blossom Fair, River Regatta and Harvest Supper were reached by moving the device date on save copies (played one day by the bot, the stall hand-checked). Winter Lights was reached naturally on 18 Dec 2026 in the main run. All four seasons were reached.

## Automated run, levels 21 to 30 (Wed 16 to Mon 21 Dec 2026)
- [A] 22 sessions over 5.5 in-game days, 7,284 generator taps, 8,161 merges, 182 orders, 70 sells. Level 30 at Mon 21 Dec 12:46, day 15 since install (install was Mon 7 Dec 09:00).
- [A] Pace: L21→22 about 0.5 day, L22-24 about 1 level per day, L24→25 boosted by Silver Lake opening, then about 1 level per day again. From level 24 the sessions are energy-bound (E0 at the end, 160-450 generator taps each).
- [A] Summit Road finished at level 24 ("40 of 40 restored"). SILVER LAKE (the 6th street, 8 buildings) opened at level 25 and was finished by level 28. All 48 buildings were restored by about level 28, day 14.
- [A] Coins: 60k at level 24, then down to 22-29k by level 30. The master workshop crate upgrades (2k, then 5k, then 10k each, three per day bought by the bot) absorbed them. So the coin glut is real from level 10 to 20, and the mid-game does have a scaling sink. I corrected my earlier reading.
- [A] Winter Lights began 18 Dec. The bot doesn't play the stall (by design, it doesn't open sheets it can't read) but did merge seasonal parts, making 8 useless Winter Lights level 8 parts that clogged the yard.
- [A] Session 8 (Thu 17 Dec 21:15) ended after 13 taps with no merges: the bot found nothing to do with 87 energy, a bot idle-exit quirk. It's harmless and counted in the data.

## Hand spot-check at level 30 (Mon 21 Dec 2026, 18:05, evening session)
- [H] Screen: Silver Lake street fully restored. Every building shows a coin bubble and a green upgrade arrow, so the street strip is a row of icons rather than a scene. The cards: "Evening Express · Baggage car next · Level 31" (locked), "County order · Copper Hill · Deliver +180", "Abel asks for × 6 · Give +113", and a freight train.
- [H] What I felt: the restore payoff (grey to colour) that carried the first 28 levels is over. There's nothing left to rebuild, and the cards are now generic orders for coins and XP. The Evening Express (one car every 3 levels from 31 to 46) is the only long goal on screen, and it's locked for the next level. Motivation dropped noticeably here. It's the clearest "content drought" in the game.
- [H] Daily tasks (3 of 3 done) and weekly challenges (4 of 5) were waiting to be collected. The Today sheet bundles daily tasks, weekly challenges, festival, contracts, town notice, wheel and daily gift on one long scroll. It's a lot, but it's one place.
- [H] Winter Lights stall (host Hattie): made a Tin Lantern (Winter Lights level 4) by hand from the lights drum (6 taps, 4 merges) and delivered it for +24 ribbons. The prizes are slightly richer than the earlier fairs (310 coins first, 65 energy). It's the same structure.
- [H] Shed at level 30 has a free "Express siding" (8 slots for level 7-8 parts for the Express) and a free crate rack. The hint text is good: "Seed cart is resting on the crate rack, and an order needs its parts. Open the shed to bring it back." Took the seed cart out and made seed 5 and seed 6 for the county order and Abel (about 60 taps).
- [H] Selling top-level seasonal parts: the info line says "Nothing left to build needs one, so it sells for 35 coins". Clear.
- [H] LAYOUT BUG still present: the Menu button spans x 362-404 on a 390 px screen.
- [H] The yard is crowded again (3 free cells at the start of the session).

## Automated run, levels 30 to 33 (Tue 22 to Mon 28 Dec), with a bot strategy failure
- [A] L30→31 in 1 day, L31→32 in 0.5 day, L32→33 in 1 day. Then level 33 lasted 4+ days (24-28 Dec): 10 sessions at 100-450 XP each, 100-186 sells per session, almost no orders.
- [H] Inspected by hand on the same save (Mon 28 Dec 21:30): the yard held 19 level 8 parts (6 tool, 5 lamp, 7 Winter Lights, post, wood), and the shed was full (28/28). The cards needed bake 7 and post 6, whose crates were racked. The bot had been merging every spare pair to the top level, then selling the small parts it needed to regrow. That's a bot strategy flaw. A person would stop at the levels the cards need and clear the level 8s.
- [H] GAME-SIDE NOTE: after the town is finished, nothing on screen tells you which high-level parts will ever be useful. The sell line says "Nothing left to build needs one" only when you select a part. A player who merges freely (as the tutorial encourages) ends up with a yard of dead top-level parts. Most players won't fall as hard as the bot, but the pattern is real.
- [A] Bot fixed: it never merges seasonal parts past level 5 unless a card needs it. When clearing space it sells top-of-line and surplus parts first, sends level 7-8 parts to the free Express siding when possible, and never stores junk in the shed. Levels 33-34 timing is inflated by about 3-4 days. Resumed Tue 29 Dec 07:00.

## Automated run, levels 33 to 40 (Tue 29 Dec 2026 to Mon 4 Jan 2027)
- [A] 21 sessions, 6,924 generator taps, 169 orders, 113 sells, 735 stores (the shed grew to 78 slots, partly via the Baggage car perk). About 1.2 levels per in-game day. Healthy sessions now: 1,000-1,500 XP each, 15-20 orders.
- [A] Level 40 at Mon 4 Jan 2027 07:52, day 27.9 since install.
- [A] Coins swing between 2.6k and 55k: the Evening Express stages cost 4k-14k coins each, a real sink at last.
- [A] Weekly resets on 28 Dec and 4 Jan passed without incident. Winter Lights was still running (ends 8 Jan).

## Hand spot-check at level 40 (Mon 4 Jan 2027, 12:30, lunch session)
- [H] Cards: "Sleeping car · Express stage 2 of 3 · cloth 8, lamp 8, bake 7 · Build 13k", "County order · Bramble Creek · bake 7, tool 6 · +255", "Hattie asks for a rowboat (river 6) · +213". The Express is now the main goal, and its stages want level 7-8 parts plus 13-14k coins.
- [H] Fifty taps on the lamp crate (with merges) made a lamp 8 for only 25 energy. Crate level 7-8 gives level 3-4 parts and many free taps, so top-level parts are cheap now and the grind is moderate.
- [H] Built Sleeping car stage 2 for 13,300 coins. NO reveal, no animation and no street change: the only feedback was the tip line "The sleeping car: curtains done, for 13,300 coins." For the game's main late-game goal, that's a very flat payoff compared with a building restore.
- [H] The county order could not be delivered because its bake 7 was allocated to the Sleeping car card (the one-part-one-card rule). There's no way to choose which card gets the part.
- [H] Town view (full-screen street): lovely art at large size, but each building carries a 90-px coin bubble and an upgrade arrow, so the art is half-covered by icons. "0 of 9 said hello today": tapping townsfolk for daily gifts is a nice touch I'd forgotten about by day 28. I couldn't find the Evening Express in the town view.
- [H] LAYOUT: with "178/178 +44" energy, "27.5k" coins and "70/78" shed, the top bar overflows further. The shed count is truncated and the Menu button is almost entirely off-screen at 390 px.
- [H] Feeling at level 40: calm, competent and a little hollow. The session routine (till, gift, tasks, a tank of energy) still works, and the Express gives a target, but nothing I did changed the town. I was playing for numbers and a train car I couldn't see.
- [A] Container restart (my environment) interrupted the run during Sat 9 Jan 2027 at level 44. Resumed from the same profile at Sat 9 Jan 18:00. Any part-session progress the browser had not yet flushed may have been lost (minutes of play at most).

## Automated run, levels 40 to 48, and a long bot stall (Mon 4 Jan to Wed 17 Feb 2027)
- [A] L40→41 1 day, then about 1 level per day to level 47. The Evening Express was finished by about level 46, and coins then climbed fast again: 60k at level 44, 120k at level 46, 415k by level 48 (with the bot idle). That's a second coin glut. Once the Express is done there's no meaningful coin sink left.
- [A] Shed at 117/125 slots by level 48. The bot bought slots freely.
- [A] BOT STALL (a bot bug): from Tue 12 Jan 17:44 (level 48) to Wed 17 Feb, about 125 sessions, the bot did nothing. Cause: (1) the new card buttons "Run · 8k" (express route leg, "To Copper Hill · Route leg 1 of 3") and "Meet it +1.6k" (the finished Evening Express, "In at 5:15 PM") weren't in its button list. (2) The yard was full and every crate was racked. Its sell routine first tried to "Store" level 8 parts on the Express siding, which was full, so nothing was freed. Screenshot: bot-stall-L48.png.
- [H] Checked by hand at Thu 18 Feb 07:30: a part sells normally. Express routes and the evening Express are new card types at this level. All 9 crates were on the rack, which the game hinted at ("Oil drum is resting on the crate rack, and an order needs its parts. Open the shed to bring it back").
- [A] Consequence: about 36.5 in-game days of the device calendar were lost to the stall. All "day since install" figures for level 48 and above are reported both raw and stall-adjusted (minus 36.5 days). Idle time did have effects: the till filled (capped), the daily gift streak reset, and Winter Lights ended unplayed by the bot. The next seasonal event shown was "Blossom Fair, from March 20". This doesn't change level pacing, because XP only comes from play.
- [A] Bot fixed: it recognises Run and Meet buttons, and if a siding Store doesn't remove the part it sells instead. Resumed Thu 18 Feb 2027 12:00.
- [A/H] The first fix wasn't enough. 8 more idle sessions (18-20 Feb). Checked by hand on Sat 20 Feb 12:30: at this stage a level 8 part has no Sell button at all. Its info reads "top of its line. Nothing left to build needs one: enter it at the county exhibition for XP and coins", with Store and **Exhibit** buttons. Exhibiting a Carousel horse by hand gave +60 XP and +60 coins. That's a sensible late-game outlet, but it's a third different verb for "get rid of this part" (Sell, Store, Exhibit). The bot now uses Exhibit. Resumed Sat 20 Feb 18:00. Stall total: about 39 in-game days (12 Jan → 20 Feb).

## Automated run, levels 48 to 50 (Sat 20 to Sun 21 Feb 2027)
- [A] Five sessions, 2,238 generator taps, 89 orders, 11 exhibits. Level 50 at Sun 21 Feb 18:31. That's day 76.4 since install on the raw calendar, and **about day 37.4 adjusted for the 39-day bot stall**.
- [A] The level 50 moment is dialogue from Cornelius Pike, the mayor: "By the authority of the county… I name you Mayor of Larkspur Junction" and "From today, every new level brings a mayor's chest." The level-up card reads: "+40 energy and +500 coins, plus a parcel. Your energy tank now holds 208. Mayor of Larkspur… Every unlock is open."

## Hand spot-check at level 50 (Sun 21 Feb 2027, 21:30, evening session)
- [H] Cards: "Fairground lights · Civic project · 2 of 8 · stage 2 of 2 · lamp 8, cloth 8, tool 7 · Build 14k", "County order · Silver Lake", "Otis asks for cloth 6". [S] The civic projects unlock once the Express is complete. There are 8: gas lamps on Front Street, Fairground lights, the orchard avenue, harbor pennants, the agent's statue, flower boxes, Saturday fireworks and the Larkspur banner. Each has a townsperson line and draws something new in a street.
- [H] I took the Sewing box off the rack and made cloth 8 in about 140 taps. Energy fell by only about 1: at this crate level nearly every tap is free. Energy has stopped being a constraint, and coins (452k) never were. The only cost left is attention.
- [H] Built Fairground lights (14,000 coins). Tip line: "Fairground lights is finished. Look at Fairground Row!" On Fairground Row at night there are now strings of bulbs across the street. It's a real, visible change, and the first since day 14, but it's small and mostly hidden behind the 90-px coin bubbles and upgrade arrows over every building. No reveal or animation. The next card was "The orchard avenue · 3 of 8".
- [H] Feeling at level 50: the civic projects are the right idea, the "second act" I was missing at level 30, with characters attached ("A thousand bulbs, partner!"). But they arrive about 20 levels (3+ weeks) too late, and they're too subtle. The mayor title is a nice line of dialogue rather than a moment. With energy and coins both effectively unlimited, nothing I chose mattered: I was tapping until a part appeared.
- [H] Yard: 7 free cells at session start, better than at levels 30-40.

## Automated run, levels 50 to 58 (Mon 22 Feb to Mon 1 Mar 2027)
- [A] 30 sessions, 13,321 generator taps, 14,819 merges, 585 orders, 0 sells, 9 exhibits. About 1.2 levels per in-game day, steady.
- [A] Level 56 on Sat 27 Feb 2027 (raw day 81.6, **about day 43 adjusted for the stall**). Level 58 on Mon 1 Mar 18:26 (raw day 83.4, about day 45 adjusted).
- [A] Orders filled: 125 county orders, 74 freight trains, 28 long freights, 24 express freights, 158 townsfolk requests, 6 evening Express meetings, 3 express-route legs, and the civic projects (2 stages each): the orchard avenue, harbor pennants, the agent's statue, flower boxes on Front Street, Saturday fireworks and the Larkspur banner. **All 8 civic projects were finished by about level 55.** After that no card type changes the town.
- [A] Coins: 380k-517k throughout. Energy: the tank never ran dry in a session (40-170 left at the end).
- [A] Level-ups past 50: "+40 energy and +850 coins, plus 2 parcels. Your mayor's chest added a level 5 part." The "mayor's chest" is a single part.

## Hand spot-check at level 58 (Mon 1 Mar 2027, 21:30, beyond level 56)
- [H] Cards: "To Silver Lake · Route leg 3 of 3 · 8/7/7 · Run 27k", "County order · Silver Lake · +480", "Rosa · RUSH 2:50 · pie × 5 · Give +200" (filled by hand). A Lucky hour was running, and its bar again covered the building names.
- [H] Front Street at night now has gas lamp posts between the buildings (a civic project): a nice detail. The street is otherwise the same as on day 1 of the restoration.
- [H] "Your progress": every unlock is open. Level 58 needs 8,180 XP for level 59, about 1.5 days of play for a single part from the mayor's chest.
- [H] Feeling beyond level 56: there's nothing left to discover. Route legs and county orders cost 27k coins from a 517k balance, energy is full, and the yard has 6 free cells. It's a calm screensaver of a game now. I wouldn't keep playing, except for a seasonal fair (Blossom Fair from 20 Mar).
