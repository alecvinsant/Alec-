# Running playthrough log (hand play, fresh save, 390x844 touch phone viewport)

Legend: [OBS] directly observed in play. [SRC] from source inspection. [OPN] opinion.

## Session 1 — first launch
- 00:00 [OBS] Fresh launch goes straight into the game screen; no title screen, no logo. Stationmaster Hattie Bell dialogue opens over the board (3 lines). "Next train arrives in 0:19" timer runs underneath the dialogue.
- [OBS] Tone of the first line is good ("So you're the agent they sent to close us down"). It sets a premise in one sentence.
- [OBS] After the dialogue, a 9-card "how to play" carousel: Make parts, Merge, Depot/Build, Exact parts, New crates, Earn coins, Energy, Shed/Sell/Tidy, Your town grows. All before the first tap. Animated mini-illustrations on each card. Rules like "lock on a part means its crate has not arrived yet" and backup energy are taught before they matter. [OPN] Front-loaded; most players skip or forget this.
- [OBS] Board: 7x6 = 42 cells. Starting: tool crate (cabinet), wood crate (sawhorse), 2 bolts, 2 logs. Orders strip: Water Tower (wrench L2, Build 10 coins), Depot (chair L3 + hammer L3, 35 coins), Freight train (crate L2, Load +12, leaves in ~3:40).
- [OBS] First merge (bolt+bolt -> wrench) via drag is smooth. Order card flips to green "READY" with a tick. Very clear.
- [OBS] Build stage 1 costs 10 coins: scaffold flash then the tower looks almost unchanged (still grey/broken). Weak payoff for the first ever action.
- [OBS] Tapping crates: 1 energy each, parts pop into random free cells. Merging tools 1->3 (bolt, wrench, hammer), wood 1->2 (log, crate).
- [OBS] Coins went 90 -> 100 during merges with no visible explanation (later: probably a merge bonus; to confirm).
- [OBS] With one hammer L3 on the board, BOTH Water Tower and Depot cards show the hammer slot ticked. Contradicts the tutorial "each part fills one card"; could mislead a player into thinking both are covered.
- [OBS] Loaded freight +12 coins. Built Water Tower stage 2 (25 coins) -> full-screen "RESTORED Water Tower" reveal with sun rays and scaffold dropping; the tower becomes blue-painted with a flag; a dog walks across the street. Strong moment.
- [OBS] Level 2 reached on that build. New character Gus Lindqvist (mechanic) arrives with 3 dialogue lines. Level-up toast "+18 energy, +20 coins" appears only after the dialogue, small, overlapping the top pills.
- [BUG/UX] The dialogue "Next/Close" button (~337,800) sits exactly over the yard's "Tidy" button. Tapping Next one extra time after a dialogue closes triggers Tidy, which rearranges the whole board (crates moved to the top-left). Happened to me 3 times by accident.
- [OBS] A new "Hattie asks for hammer L3, Give +32" townsfolk card appeared, with an x to dismiss.
- [CORRECTION] "No title screen" was caused by my automation: the game skips the title when navigator.webdriver is true (index.html line 4391). With that flag hidden, a real player sees an illustrated title screen (logo with larkspur flowers, sunset station scene, "Merge parts. Rebuild a railway town.", Tap to play). Attractive; a large empty peach band sits between the logo and the scene.
- [OBS] Level 3 card: daily tasks unlocked, teases level 4 (building upgrades). Level 4: upgrades, teases wheel (L5). Every level-up card names the next unlock: good anticipation.
- [OBS] An "Exact parts" reminder pops up by itself when I merged a lamp past the level a card wanted. Good just-in-time teaching.
- [OBS] Menu: 13 plain rows (Workshop, Rosa's market, Collection album, How to play, Earn and grow, About and privacy, sound, music, larger text, line symbols, save now, New game). "Earn and grow" lists ~15 systems and "still to come: crate upgrades, town bank, decorations, the evening express, silver lake, seasonal events". Feature density is very high for level 4.
- [OBS] Rosa's market at L4: special order part for the Schoolhouse (30 coins), 6 shelf parts, made-to-order any part, supplies locked to L6/L8/L12/L27, restock 50 coins.
- [OBS] Album 15/72 at L4: 9 lines x 8. Silhouettes for unfound parts. Townsfolk row with hearts.
- [OBS] "What's next" button gives a ranked best next step. Good.
- [OBS] Daily gift: 7-day calendar, "missing a day starts the week again". Tasks: 3/day + chest.
- [OBS] Selecting a part shows its full 8-step ladder; Store / "Sell · 1" (aria-label "Sell for 1 coins").
- [BUG-minor] Toast text "A oil drum rolled into the yard." (should be "An oil drum").
- [SRC/OBS] Build button stays enabled when coins are 1 short. On web it shows a note; in the store build (source) it opens a "Short of coins" sheet listing coin packs first, with "Free ways to earn coins" as a small link.
- [MEASURED] Audio (recorded from the Web Audio output during ~50 s of play): integrated loudness -24.5 LUFS, peak -3.3 dBFS, LRA 4.9 LU; music continuous with effects layered. Quiet compared with typical mobile game mastering (~ -16 to -18 LUFS).
- [MEASURED] Touch targets under 44 pt at 390 px: top bar buttons 42x36, level star 32x32, street arrows 19x20, till chip 105x22, town-view button 32x32, order part icons 32x32.
- [OBS] 320x568: town labels shrink to unreadable size; rest fits. iPad 768x1024: phone column centered with blank side bars. Landscape cuts the yard, but native builds are portrait-locked (Info.plist / AndroidManifest), so not an issue.

## Session 2 — my save at level 10 (L4->L10 advanced by the autoplayer on this save; feature checks by hand)
- [OBS] On relaunch the title screen shows, then the "Today" sheet opens by itself: wheel, weekly crossword, weekly festival, daily gift, seasonal event teaser (Winter Lights from Dec 18).
- [OBS] Lucky wheel: won 50 coins while holding 3,628. Prizes are flat amounts that feel worthless once coins pile up. "Watch an ad: spin again".
- [OBS] Weekly crossword (L10): 8 clues written about the town ("He fixed the town sign", "Painted horses go round and round"). Each solved word restores a house on "Crossword Row". Hints cost 5 energy. Played CAROUSEL and ORCHARD: both accepted, houses restored. Original and charming; the strongest "identity" feature seen so far.
- [OBS-minor] After visiting the crossword, the gift button reopens the crossword instead of Today; the crossword's button label changes from Play to Open, so two "Open" buttons sit on the Today page.
- [OBS] Weekly festival ("The Harvest Fair"): passive ticket track from ordinary play (1 per merge, 5 per train/request...). Prizes auto-granted at the end. Fine, low-effort engagement.
- [OBS] Coins at L10: 3,628 on my save (autoplayer did not spend). Workshop sells crate upgrades at 100 / 300 / 800 / 2,000 coins: I bought 13 upgrades for 3,200 coins. So the sink exists, but nothing steers a new player to it and the wheel/daily coin prizes are meaningless next to the balance.
- [OBS] Building sheet (Picture House): 5 upgrades (+2.8 coins/h each; flower beds 320, street lamp 840...), paint colours 2,250 each, street goals. Flower beds are a thin strip of tiny flowers, barely visible. Payback of 114 h for +2.8/h means upgrades are really cosmetic.
- [OBS] Town view: big illustrated street, pans horizontally (scroll), till "Collect 336", green upgrade arrows over buildings, townsfolk row "0 of 6 said hello today". No walking townsfolk visible in the view in my session. ~45% of the screen is empty sky.
- [OBS] "Larger text" and "Line symbols" both work: symbols (▲ ● ■ ★ ♥ ◆) are added to level badges per line. Good colour-blind support.
- [OBS] Full yard shows "Clear N" beside Tidy: lists parts no card/train/stall/exhibition wants, sells them, offers undo. Strong QoL.
- [MEASURED] Frame times (L10 save, 16 rapid crate taps): unthrottled p50 16 / p95 19 / max 35 ms; at 4x CPU throttle p95 55 / p99 83 / max 93 ms, 15 frames >50 ms (visible hitching on low-end phones during tap bursts). Town view at 4x: p95 31 ms. JS heap ~4 MB, 2–5k DOM nodes.
- [OBS] By L10 the Fair Gate wants two level-7 parts and the freight a level-6 part: requirements jump quickly.

## QA edge cases (fresh QA save)
- [TESTED] Build button fired 3 times in one frame: charged once, advanced one stage. No double spend.
- [TESTED] Drop a part on a crate: they swap places. Drop on an order card or off the board: the part snaps back. No console errors.
- [OBS] During the guided first steps the train card reads "Next train · Arrives in 0:00 · Waiting" and stays at 0:00 until the guide ends (the tutorial holds the train). Looks broken to a new player.
- [BUG] Reload/close during a building reveal: the build and level-up persist, but the new character's arrival scene never plays (Gus's intro lost; save shows only told.intro). Source: line 1741 — play('b'+bi) and the street-complete scene play('st'+k) only run in the reveal's completion callback, after "Wonderful".

## Autoplayer runs (UI-only input; waiting simulated). Run A = fresh save L1+. Run B = my save from L10.
- [RUN A] L1->10 in 1 simulated day+ (sessions at ~9:00/12:30/17:00/21:00): L5->6 needed a 210 min wait; L8->9 overnight. Taps per level grow from ~4 (L1) to ~236 (L9).
- [RUN B] L10->15 over sim days 1-3. Orchard Lane completed at L13 (Tomas the orchard farmer), Harbor Row opens (Ida Marsh, riverboat captain). Coins 2,736 at L15.
- [STORY] Arrivals are 2-3 lines each and land well ("Trees don't care that the town left"; "She hasn't forgiven the railway yet"). Abel fixes the misspelled sign at L14: a small payoff for a L4 setup. Nice.
- [OBS] Unlock cadence L11-14: town events, night shift + golden parts, contracts (deposit you can lose), salvage crates (odds shown).
- [RUN B, L20, sim day 6] "40 of 40 restored": the whole five-street town is finished by level 20. From here the work cards are Evening Express cars (from L21), county orders (Silver Lake), townsfolk story requests (STORY 1/3). XP to L21: 2,340.
- [RUN B, L20 screenshot] 13 crates occupy 13 of 42 yard cells; floating "Combo ×139 +3 / ×140 / ×141" texts stack on top of each other; "Parcel!" label overlaps the board. Busy.
- [STORY] L15 "civic order means a mayor" -> Summit Road; L17 the Evening Express plot (the Larkspur Belle under a tarp; Cornelius the mayor returns, Ida needles him). Best writing in the game; gives the mid-game a goal.
- [BOTH RUNS] Every session ended "out of energy" (29 of 29). No part/coin blockers through L20. Coins swing 300 -> 3,600 within a level (big builds vs freight/till income).
- [RUN A] L15 on sim day 3, L18 day 5. Errors: none from the game.

## Session 3 — by hand on my save at L24 (sim day 9, Dec 2026)
- [OBS] Today sheet at L24 is long: Winter Lights seasonal event, weekly crossword, festival (6,858 tickets, prize ready), contracts (3 on the board), town notice ("Market week: till +25%"), wheel, gift.
- [OBS] Winter Lights event: temporary crate in the yard, Hattie's stall (3 daily orders, ribbons + coins), and "Light Front Street": 8 lamps each wanting a part. I tapped the event crate 10 times, merged, delivered a glass bulb and a tin lantern: 30 ribbons; "Lamp 1 is lit" and the lamp glows on Front Street with a dusk sky and bunting. Good: the reward is visible in the town.
- [OBS] Event orders live only inside the Today sheet, not on the order strip, so they compete with the main cards for the same energy without being visible while playing. (My autoplayer did not play event orders.)
- [OBS] Yard at L24: 10 crates, 15 parts, 17 empty cells of 42. Crates take 24% of the board.
- [OBS] Contracts: Easy/Fair/Bold with deposits 40/210/380, rewards 160/700/1,090 coins + energy/parcels, 6/10/18 h deadlines. One at a time. Clear risk/reward.
- [OBS] Coins 6,546 at L24 with 22 energy: coins are plentiful, energy is the only scarcity.

## Run A continued (fresh save) from L24, after fixing the bot's Today-sheet loop
- [RUN A, L24-25, sim day 9] CORRECTION to "town finished at L20": a sixth street, **Silver Lake**, opens after the first 40 buildings; run A restored Silver Lake Halt, Boat Rental, Lakeside Inn, Bait and Tackle, Bathhouse, Lake Pavilion, Reading Room during L25 (8.8 coins/h each). So there is a 1-street gap (L20-24) with no new buildings, not an end of building.
- [RUN A] Coins hit 10.4k at L25 before Silver Lake builds spent them down to ~1.2k. L25->26 took 1,867 taps and ~1.3 sim days.
- [RUN A] L25 unlock: express mail car (requests +25%).
- [RUN A, L26, day 10-11] Silver Lake complete (Lake Beacon): Hattie: "That's two towns the railway can't close now." Express car 3 (mail car). Street chapters unlock: "six chapters that change the streets for good, each with a lasting perk".
- [RUN A, L26-27] Many one-line townsfolk lines fire when building upgrades are bought ("Hives humming, honey jarred"; "Tomatoes in March! Don't ask me how. Ask the glass."). Charming, and they give the coin sink some flavour.
- [RUN A, L27, day 12] First street chapter finished: "The Front Street streetcar" (3 stages, timed "Crews at work · Ready in 6h 28m"). Reveal lists every Front Street building as OPEN (list is duplicated in the text: possible render duplication; check screenshot). Hattie: "Ding ding! The Larkspur streetcar."
- [RUN A, L27] Golden polish unlock (turn any part golden at the market). L27->28 took ~2,050 taps, ~1.5 sim days. Coins back up to 12.0k at L28.
- [RUN A, L28-30, day 13-15] Express car 4 (baggage: +4 shed slots), fourth daily task (L29), second chapter "Balloons over the fairground". The repeated OPEN list in chapter reveals is most likely a looping ticker (text doubled for a seamless scroll), not a bug; unverified visually.
- [RUN A, L30, day 15] **Coins 18.5k** with nothing worthwhile left to buy; 4 sessions/day each ending "out of energy". The coin economy has effectively stopped mattering. Each level now ~2,000-2,300 taps (~1.5-2 sim days).
- [RUN A] Work cards at L29: Evening Express (next car at L31), a county order, Hattie STORY 3/3, freight trains. Same yard loop as L1.
- [HARNESS BUG, found at L31] The player program parsed abbreviated coin counts ("18.5k") as 18, so once coins passed 10,000 (from L25) it stopped buying workshop upgrades and skipped some Builds it could afford. **The 10.4k-45.1k coin balances logged from L25 to L31 therefore overstate the surplus.** Balances below 10k (L1-24, and my hand save's 6,546 at L24) are unaffected. Fixed at L31.
- [SRC + OBS-pending] There IS a coins->energy sink: the "Out of energy" sheet (shown when you tap a crate at 0 energy) offers 40 energy for coins, price doubling each buy and resetting daily; also listed under Menu > Earn and grow. My player program stopped tapping at 0 energy, so it never saw this sheet before L31. From L31 it taps a crate when empty and buys 40 energy while the price is under a third of its coins.
- [HARNESS, L31] From L31 crates at level 5+ cost 2 energy a tap (shown by a small '2⚡' badge; SRC line 2412). The player program kept tapping with 1 energy left, which does nothing, so the L31->32 tap count (17,439) is inflated by no-op taps. Fixed at L32; use energy and sim-days for pace from L31.
- [RUN A, L31, day 17-20] Gus: "Those level 5 crates take 2 energy a tap now." Upgraded crates become a cost, not just a benefit, from L31. A one-line scene is the only warning; the badge "2⚡" is small. [OPINION] This quietly punishes players who invested in crate upgrades, the very sink the game encourages.
- [RUN A, L31] First "Out of energy" sheet seen by the player program (it now taps a crate at 0 energy). Order: Welcome offer "Welcome bundle: 6,500 coins, 240 energy and a level 6 part · $2.99 · ends in 24 h" (listed first) > "Keep going: 40 energy, paid for with coins" (100 → 200 → 410 → 820 → 1,650 → 3,300 coins, doubling each buy, reset daily) > "20 energy: watch a short ad, 5 left today" > coin packs. The coin-for-energy option is a real, effective sink: 13 buys over 3 days took coins from ~43k to ~3k.
- [RUN A, L31] Express car 5 (dining car: county orders +20%). Mayor Cornelius: "'Thank you, Larkspur.' Four words. Best speech I ever gave."
- [RUN A, L32, day 20] **A seventh area opens: the Hill Farms** (top bar "0/10 restored"; first card "Plough the hill fields · The hill farms 1 of 3 · Build 2.5k"). Tomas: "The hills above the orchard have lain fallow for twenty years. Help me bring them back." So new buildings keep arriving after L30: Silver Lake (8) at L24-26, the Hill Farms (10) from L32.
- [RUN A, L32] Crate level 8 unlock. Coins 3,173 after energy buys.
