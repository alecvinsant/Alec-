# Batch 6: fair twists, weekly crossword, repainted buildings, late energy

You chose:
- my four fair twists;
- no speed-up after level 30;
- weekly challenge streets built around a crossword;
- tints unless I could make real repaints, which I could, within limits (below).

Everything is in `larkspur/www/index.html` unless noted.

## 1. A twist for each seasonal fair

Each fair keeps its stall, ribbons and eight prizes, and adds a section, "This year's twist", to the fair sheet. Parts a twist wants get a gold border in the yard, like stall orders.

| Fair | Twist | Rewards |
|---|---|---|
| Blossom Fair | **Flower beds.** Three beds. Plant a Blossom basket part (level 6 or lower). After 3 hours it has grown two levels and is ready to pick. | The grown part, plus 6 ribbons per pick |
| River Regatta | **The river race.** Start one race a day. The boat reaches the bridge in 2 hours, and three gates each want a part. Fill all three in time to win. | 8 ribbons per gate. A win adds 25 ribbons and a golden Regatta part |
| Harvest Supper | **The long table.** Up to five townsfolk who are home (not the host) each bring a dish request. Fill every seat for the feast. A new table is laid each day. | 6 ribbons per seat. The feast adds 30 ribbons, coins (about 400 at level 58) and energy |
| Winter Lights | **Light Front Street.** Eight lamps, each wanting a part, from level 2 up to your level. Each lit lamp stands glowing between the buildings on Front Street. | 6 ribbons per lamp. All eight add 40 ribbons, a golden Frosted fir and a line from Hattie |

Checked by `fix-checks/check-twists.js`. It moves the clock into each season, plays the whole twist on the level 58 save, and checks the ribbons, prizes and street lamps. There were no page errors.

## 2. Weekly challenge: the Larkspur crossword

- **Where:** the Today sheet (gift button), under "Weekly challenge", from level 8.
- **The puzzle:** every Monday the game builds an 8-word crossword on a board of up to 10×10. The words come from a bank of 80 words about the town and the railway, such as townsfolk ("Larkspur's stationmaster": HATTIE), buildings and railway words. The same seed gives everyone the same puzzle that week.
- **How to play:** tap a cell or a clue, then type on the on-screen keyboard (a hardware keyboard also works). Tapping a cell again switches between across and down. When you type a whole word, letters you've already solved are typed through.
- **The street:** above the grid is **Crossword Row**, a row of eight houses drawn from the game's own art. Each solved word restores one, from ruin to restored.
- **Rewards:** each word pays a few coins (15, scaled with level). Restoring the whole row pays the weekly prize: about 30 energy and a golden level 5 part, both scaled with level.
- **Hints:** "Reveal a letter" costs 5 energy, which gives energy another use.
- **Progress:** the sheet shows weeks completed and the streak of weeks in a row.
- **No leaderboard.** There is no server for one. The game records your own result for the week ("solved with N hints"), so a leaderboard can be added if you get one later.

Checked by `fix-checks/check-crossword.js`:
- 30 test seeds all give 8 words, with no clashing crossing letters, on boards of at most 10×10;
- this week's puzzle was solved by typing, with one hint costing 5 energy;
- the weekly prize was paid.

## 3. Paint now repaints the art

Instead of tinting the whole picture, `tools/art/make_paint_variants.py` repaints each building:
- it finds the building's two main colour families (usually walls, then roof or trim) and moves only those to the scheme's colours;
- it keeps the shading and texture;
- it leaves lit windows, greenery and outlines alone.

That made 192 images (48 buildings × 4 schemes, 2.6 MB) in `www/art/paint/`. Each paint button now shows a small picture of the building in that colour, so you see what you're buying.

Limits:
- These are repaints of the existing drawings, not new hand-painted art.
- A scheme close to a building's own colour changes it only a little (Rosewood on a red barn, for example). The preview shows that before you buy.
- The close-up view uses the same 256×320 images, so painted buildings are slightly softer there.

## 4. Energy after level 30

No change to XP or level speed. Three energy sources now taper after level 30:
- **Level-up energy:** down from 40 to 30 at level 40 and to 20 at level 50.
- **Energy prizes:** they stop growing at level 30 (×1.58 instead of up to ×1.98).
- **Backup energy:** its size goes down from the full tank at level 30 to 70% at level 40 and 40% from level 50.

The aim is that energy runs out late in the game, so the energy offers (coins or purchase) matter, as you asked. Bot comparison: see below.

## Regression

- `tools/qa.js`: the same six tests pass as before. R10 and R15 fail as before because the fixtures don't suit them.
- Every earlier check passes on the level 58 save with no page errors: `check-guard`, `check-shop`, `check-goldrush`, `check-batch4`, `check-chapwait`, `check-batch5b`, `check-reveal2`.

## Late-game energy: bot comparison

The same automated player ran 3 game days from my level 58 save twice, once on the batch 5 build and once on this one. Logs are in `evidence/fix-bot-batch6/`.

| | Batch 5 | Batch 6 |
|---|---|---|
| Sessions | 10 | 10 |
| Minutes played | 241 | 240 |
| Taps | 5,480 | 5,514 |
| Sessions that ended out of energy | 0 | 0 |

**No measurable difference for this player.** The taper only changes what is *added* (level-ups, prizes, backup room). Late in the game most energy comes from the refill (1 every 2 minutes, about 720 a day). The bot plays about 80 minutes a day and never uses that much. A player who plays longer each day will feel the smaller backup and smaller prizes; a casual player won't.

To make energy truly scarce late in the game, the refill or the tap cost has to change, for example 2 energy per tap on crates at level 5 and above. That slows progress, which you asked me not to do after level 30, so I've left it for your decision.

## Follow-up: 2 energy a tap on big crates (your go-ahead)

From level 31, crates at level 5 and up take **2 energy a tap**. Free taps from crate upgrades are still free. Lower crates and the seasonal crate still take 1.
- Those crates show a small "2⚡" badge.
- Gus explains it the first time it applies.
- The workshop says so from level 25.
- With 1 energy left, the game says the crate needs 2. If no 1-energy crate is left, it opens the energy offers.
- Levels 1–30 are unchanged. Checked by `fix-checks/check-heavy.js`: 2 energy on the level 58 save, 1 on the level 20 save, no page errors.

The same 3-day bot run from my level 58 save, now with three builds:

| | Batch 5 | Batch 6 taper | **2-energy taps** |
|---|---|---|---|
| Minutes played | 241 | 240 | **178** |
| Parts made | 4,806 | 4,826 | **3,520 (−27%)** |
| Orders filled | 210 | 207 | **150 (−29%)** |
| Sessions that ended out of energy | 0 of 10 | 0 of 10 | **9 of 10** |

Late in the game energy now runs out in almost every session, so the energy offers (coins, ads or purchase) come up where they matter. The cost is about 27% less progress per day for a player who doesn't buy energy. That is the trade-off you accepted; watch it in the soft launch (finding N-4).
