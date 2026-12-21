# Batch 5: toward 70

These changes target the reassessment's open findings (N-1 to N-3) and the categories that lost the most points: economy, depth, onboarding, UI polish, animation and store assets. Everything is in `larkspur/www/index.html` unless noted.

| Item | Change | How it was checked |
|---|---|---|
| N-1: coins pile up at levels 10–20 | Pay starts easing at level 8 (was 12): 94.5% at level 10, 78% at 16, 67% at 20, and the 45% floor at 28. | `fix-checks/check-batch5a.js` prints the dial. Bot run C (below) measures coins at level 20. |
| N-1: nothing to spend on at levels 10–20 | **Paint.** From level 10, any restored building can be repainted in Rosewood, Sage, Harbor blue or Heritage, or set back to its original colors for free. Each repaint costs about 1,600–4,200 coins, depending on the building and your level. Short of coins? It opens the "Short of coins" shop sheet. The paint shows on the street and in the building's picture, and it works with gilding. It is drawn with color filters on the existing art, so no new art was needed. | `check-batch5a.js`: a repaint of the Water Tower cost 2,400 coins at level 20. With 0 coins, the shop sheet opened. Screenshots of a painted street and the paint row. |
| Townsfolk hearts change nothing in play | **Friendship perks.** At ♥6, a townsperson's daily hello also gives 3 energy. At ♥10, their requests also give 3 energy back. The friendship line shows the perk you have and the next one. Energy rather than coins, so this doesn't add to N-1. | `check-batch5a.js`: the friendship line at ♥2, ♥6 and ♥10. |
| N-3: seasonal parts can fill the yard | When a fair is on and the yard holds 3 or more seasonal parts, the full-yard message says so, and a **Stall** button appears beside Tidy and Clear to open the fair stall. | `fix-checks/check-batch5b.js`: 12 seasonal parts in a full yard. The message names them, and Stall opens the fair. |
| Onboarding: exact levels, one part per card | A new guide page, **Exact parts**: "A card wants the exact level shown. If it wants a level 3 part, a level 4 will not do, so stop merging when you reach it. Each part fills one card, so two cards that want the same part need two of them." It is shown once, the first time the merge guard stops you. It is also in the full guide, after Build, and two tips repeat it. | `check-batch5b.js` plus a screenshot |
| N-2: top bar with large numbers | Coins show as "12.3M" and "235k", not "12345.7k". Countdowns over an hour read "3h 5m" or "83d 17h", not "120591:52". The top bar was measured at 320, 360, 375, 390, 414, 430 and 768 px with 12 million coins: nothing overflows. At 320 px the shed count is still hidden on purpose. | Screenshots at each width |
| Clutter over the street art | Till coins are smaller (radius 12, was 17) and sit above the roofs. The upgrade arrows are smaller too (radius 8, was 10). Both keep a larger, invisible tap area. | Street screenshot |
| No construction stage | The in-street restore now starts with wooden scaffolding round the building, which drops away as the colour comes back. The dust puffs play as before. Reduced motion turns it off, as it does the dust. | Frames at 150, 600 and 1100 ms |
| Yard cells at 375 px | Already 45 px at 375, 390 and 430 px. No change needed. | Measured |
| Store screenshots and video | Made again from the current game with the project's own tools (`capture-screens.js`, `make-store-slides.js`, `record-preview.js`): 10 App Store slides at 1290×2796, 8 Google Play slides, and the 28 s preview video at 886×1920, 30 fps with a silent stereo track. They are now in the repository under `larkspur/store-assets/`. The raw captures are git-ignored; the capture tool rebuilds them. | Contact sheet of the slides; frames from the video |

## Regression

- `tools/qa.js`: the same six tests pass (B7, B1, B3, B2, B5, B4). R10 and R15 fail as before because the fixtures don't suit them, and the run then stops at the same place.
- Earlier checks were rerun: `check-guard`, `check-shop`, `check-goldrush`, `check-batch4`, `check-chapwait` and `check-reveal2`. All pass on the level 58 save, with no page errors. On the level 20 save, `check-batch4` and `check-chapwait` stop with an error inside the test: chapters don't open at that level. They stop the same way on the previous commit.

## Bot run C: fresh game to level 21

The same automated player as run A in the reassessment, from a fresh game on the same start date and simulated clock. It doesn't paint, visit the fair stall or buy energy, so these coin totals are what a player has who spends nothing on the new paint.

| Level reached | Run A (batch 4) coins | Run C (batch 5) coins | Run C game day |
|---|---|---|---|
| 12 | 8,313 | 7,684 | 2 |
| 14 | 16,800 | 16,800 | 3 |
| 16 | 23,800 | 21,100 | 4 |
| 18 | 33,700 | 27,700 | 6 |
| 20 | 45,400 | **37,100** | 8 |

At level 20 the player has 18% fewer coins than after batch 4, and fewer than the original game's 39,400. Repainting one building at that level costs about 2,400 coins, so a player who repaints a street spends most of what they have saved. Level 20 now comes on day 8 (day 7 in run A): pay is lower, so builds wait longer for coins. There were 0 forced sells, as in run A, and 0 page errors in 26 sessions. Logs are in `evidence/fix-bot-batch5/`.

## Still open

- Real purchase, ad and crash-report keys, and a device test pass.
- Paint colours are colour filters on the existing art. If you want hand-painted variants, they need new art.
- A new mechanic for each seasonal fair.
- Merging the overlapping reward ladders, which needs your decision.
