# Working notes: findings by source (H = hand, A = automated, S = source inspection, M = store material)

## Issues found so far
1. [H] Title screen never shown to a new or returning player. [S] showTitle() is called only from New Game. The app preview video opens on that title screen, so the preview shows something a real first launch does not.
2. [H] Restore reveal: the first frame draws scaffolding planks over the finished building (Water Tower, h012).
3. [H] Lucky merges (+2 levels) can overshoot an exact-level requirement (wood 5+5 gave wood 7 when wood 6 was needed); higher parts never satisfy a card. Luck reads as bad luck.
4. [H] Exact-level requirement chips plus greedy merging destroy needed parts. There's no "reserved for order" lock. The gold border marks wanted parts, but nothing stops you merging them.
5. [H] One part is allocated to one card (Clock Tower's tool-6 chip stayed unlit because the Hotel card claimed it). Correct, but never explained.
6. [H] Achievements: claim buttons are labelled with the reward ("40 coins"), not "Claim", so they're hard to discover.
7. [H] Lucky wheel result isn't shown in the wheel sheet, only as a footer note.
8. [H] "What's next" > Go for "Collect an achievement reward" once opened the festival sheet instead.
9. [H] Workshop upgrade list reorders after each purchase.
10. [H/A] "Lucky hour" event lasts 3 minutes (the countdown starts at 3:00), so the name doesn't match the duration.
11. [S] Release config placeholders in www/native-bridge.js: RevenueCat keys "REPLACE_WITH_...", AdMob units are Google's SAMPLE test units, Sentry DSN "REPLACE_WITH_SENTRY_DSN". IAP cannot work and crash reports are off until these are filled in.
12. [S] In the web build (not in-app), purchases show "Complete test purchase" and grant the item for free (TEST_SHOP = !IN_APP). Harmless unless the web build is ever hosted publicly.
13. [H] Layout: on iPad 820x1180 the intro dialogue overlaps the tutorial bar, giving two "Skip" buttons and clipped instruction text. At 1024x1366 it's a letterboxed phone column with small text. In the 430-wide town view, the street pill overlaps the building name.
14. [H] Touch targets: board cells are 41 px at 375x667 (below the 44 pt guideline); 9 visible buttons are under 32 px at every size (street arrows 19x20, request close x 26x26, etc.).
15. [H] Daily gift ladder resets if a day is missed ("missing a day starts the week again"), a mild streak-pressure pattern.
16. [H] Festival "Harvest Fair" (weekly) vs seasonal "Harvest Supper": similar names for different systems.
17. [H, retracted] XP showing 0/400 after a level-up isn't a loss. [S] Overflow carries (G.xp -= need).
18. [H, not reproduced] Till chip "Collect 220" seemed to pay +68 once. [A] Two later collections paid exactly the chip amount (308, 344).

## Economy and source facts
- Energy: 1 per 2 min (REGEN=120000), tank starts at 100 and grows +2 per level to level 50.
- XP per level: need(l) = round((25l + 2l^2) * mul(l) / 5) * 5, where mul is 1.8 for levels 3-20 and tapers to 1.0 by level 30. Cumulative: L10 3,790; L20 19,710; L30 45,455; L40 79,700; L50 132,645; L56 175,050. Non-monotonic at 29 to 30 (2,600 then 2,550).
- Seasonal windows: Blossom Fair 20 Mar-10 Apr, River Regatta 21 Jun-12 Jul, Harvest Supper 22 Sep-13 Oct, Winter Lights 18 Dec-8 Jan.
- Content: 6 streets (Front Street, Fairground Row, Orchard Lane, Harbor Row, Summit Road, Silver Lake branch), 48 buildings, 9 townsfolk, 9 part lines x 8 levels plus 4 seasonal lines. About 3,400 words of character dialogue (SCENES about 2,170, STORY about 1,010, HELLO about 220).
- Unlock list: about 45 systems from level 3 to level 50, plus 7 "as you play" systems.
