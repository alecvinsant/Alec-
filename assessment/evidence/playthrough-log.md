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
