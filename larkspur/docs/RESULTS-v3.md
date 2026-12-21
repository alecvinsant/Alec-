# Larkspur Junction: P2 and P3 from the v2 assessment

*Implementation of the P2 and P3 recommendations in `docs/ASSESSMENT-v2.md` (R7, R10, R5, R9), on top of the P0 and P1 work in `docs/RESULTS-v2.md`. With tests, a fresh-save run to level 62 on the same seed, and a list of what still needs an artist or a device.*

## What changed

| Rec | Change | Where | Verified by |
|---|---|---|---|
| R5 (pilot) | **The branch line to Silver Lake.** A sixth street of eight buildings (Silver Lake Halt, Boat Rental, Lakeside Inn, Bait and Tackle, Bathhouse, Lake Pavilion, Reading Room, Lake Beacon), restored with the same two-stage orders, reveal, upgrades, street goals and decorations as Larkspur. It opens once all forty Larkspur buildings stand, the Express engine is built and the player is level 25, with a scene (Hattie and Ida, whose sister lives there). Silver Lake is a county town, so one of its buildings at a time takes the county order's place; county orders come back when it is finished. Each building has its own opening line for when it opens for business, and finishing the street has its own scene. | `BLD[40..47]`, `TOWN`, `branchOpen()`, `activeOrders()`, `SCENES.br0/b40/st5` | QA `V3-R5`; probe on a level-50 save |
| R9 | **Events with new things in them.** Each of the four seasonal events (Blossom Fair, River Regatta, Harvest Supper, Winter Lights) brings its own crate and an eight-part line (for example Winter Lights: tea light, glass bulb, red bow, tin lantern, sleigh bell, light bunting, frosted fir, starburst). The crate rolls into the yard when the event starts and goes home when it ends, buying back any of its parts left over. Every day one of the stall's three orders asks for the event line, for double ribbons. The top prize is the event's own street decoration (Blossom cart, Regatta mast, Harvest wagon, Frost fountain), placed free, never sold. County orders, trains, requests and the workshop never ask for event parts. | `EVL`, `evSweep()`, `fairState()`, `fairStall()`, `fairPrize()`, `openDecor()` | QA `V3-R9`; probe across a Winter Lights start and end |
| R7 | **Fewer, clearer sheets.** Each sheet family has its own header colour and icon: Today gold, Town teal, Yard brown, Shop red, Help blue. The Today hub (the gift button) already held the seasonal event, festival, contracts, notice, wheel, daily gift and tasks; the festival, seasonal event and contracts sheets now carry a "‹ Today" link back to it. "Earn and grow" lists only what is already open, then one line naming what is still to come (at level 8, 16 rows instead of 21, and nothing greyed out). A `sheet` event records each sheet opened, so taps from opening a sheet to acting in it can be measured. | `famOf()`, `openSheet()`, `openEarn()` | QA `V3-R7`; screenshots |
| R10 (the measurable part) | Each sound and music toggle sends a `sound` event, and every `session` event carries both settings, so the share of players keeping sound on can be tracked from the soft launch. | `#sound`, `#music`, `track('session')` | QA `V3-R7` |

## Measured: same seed, fresh save, to level 62

`tools/play.js`, seed 11, starting 7 December 2026, so the run crosses Winter Lights (18 December to 8 January, run days 11 to 32). The bot acts only through taps and drags.

| Day reached | L20 | L25 | L30 | L40 | L50 | L56 | L62 |
|---|---|---|---|---|---|---|---|
| Original build (v2 assessment) | – | – | 7.15 | 10.99 | 16.13 | 19.13 | 22.03 |
| After P0 and P1 (`RESULTS-v2.md`) | 4.25 | – | 7.56 | 12.14 | 16.98 | 19.97 | 23.01 |
| After P2 and P3 (this branch) | 3.98 | 5.97 | 7.98 | 12.14 | 16.41 | 19.03 | 22.15 |

- **Silver Lake** opened at level 25 (day 6.0). The bot restored all eight buildings (16 orders) by level 27, on day 7.0: about a day of play for the bot, likely two or three for a person. County orders came back once it was finished. Levels 25 to 30 took 2.0 days, the same as 20 to 25, so the pilot street adds content without slowing the pace.
- **Winter Lights** ran from level 37 to past level 60. The bot filled the event line's stall order daily, won all eight prizes with 756 ribbons, and won the Frost fountain. When the event ended, its crate and parts went home.
- **No band is slower than the original build after level 40**, and the whole run reaches level 62 within a day of it while building 8 more buildings, the whole Express (at level 43, not 48), all eight civic projects and nine route legs.
- Zero errors. QA suite: 30 of 30 pass (`node tools/qa.js www <saves>`).

One finding from the run: once the civic projects are done, **level-8 parts have almost nothing left to do** (only the third leg of a route asks for one). The bot kept them all, the board filled, and levels 56 to 62 took 11.3 days. With the bot changed to sell surplus level-8s first, as a person would, the same save from level 56 took 3.1 days (the L62 figure above). The game itself could do more here: see "Still open".

## Art and device work still needed

**Art: done.** The 73 paintings (8 Silver Lake buildings, ruined and restored, in both sizes; the Silver Lake backdrop; the 4 event crates and 32 event parts; the 4 event decorations) are in `www/art/`, compressed to 256-colour PNGs like the rest of the art (11 MB as delivered, 2.4 MB in the game, no visible difference). Silver Lake now uses its own sprites and backdrop (`CODE[40..47]`, `STREETS[5].sc`), its roof points (`ROOF`, for lightning rods and the like) were measured from the new sprites, and the blue tint on the stand-ins is gone. The store screenshots with Silver Lake and Winter Lights were retaken.

| Still needed | Who |
|---|---|
| R10 listening pass | Someone listens on an iPhone; replace the weakest sounds if needed |

## Added after the store remake: the county exhibition (a use for level 8 parts)

The run above found that once the civic projects are done, level 8 parts have almost nothing to do. The fix builds on the town museum (which already took one level 8 part per line, once, to open its exhibit):

- **When:** once the Evening Express is finished (about level 43) and the museum is open (level 35). A short scene with Cornelius and Otis introduces it.
- **Weekly classes:** each week three classes each ask for one level 8 part of a line the player has (+200 XP, +300 coins each). Entering all three wins **Best in show**: +40 energy, a parcel, a golden level 7 part and a rosette. The classes' parts get gold "needed" borders like any order. New classes every Monday.
- **Open class:** any other spare level 8 part can be entered at any time. In the yard, **Exhibit** replaces Sell for a level 8 part that no order needs (+60 XP and +60 coins, against 35 coins for selling it).
- **Where:** in the town museum (menu), above the exhibits. Code: `exhNow()`, `exhibit()`, `exhEnter()`, `exhHtml()`; patch `tools/patches/p6_exhibition.py`; analytics event `exh`.
- **Tests:** new QA test `V3-EXH` (classes, open class, Best in show, weekly reset, no Exhibit on lower parts); 32 of 32 pass.

**Measured** (same level-50 save, same seed, to level 62; the old build against the new one, with the shed entries):

| | Old build | With the exhibition |
|---|---|---|
| Days from 50 to 62 | 6.57 | 6.57 |
| Level 8 parts sold | 20 | 5 |
| Level 8 parts entered (classes + open class) | – | 25 (7 in classes, 18 in the open class) |
| Best in show won | – | 1 by level 60 (2 in a run without the shed entries) |
| Level 8 parts sitting unused in the shed at level 60 | 8 | 0 |

The pace is unchanged, as intended: the exhibition gives level 8 parts somewhere to go instead of speeding up levelling. Zero errors in either run. The first version only took parts from the yard, and the bot (like many players) kept its spare top parts in the shed, where they sat unused; the classes and the open class now also take them from the shed, from the museum.

## Still open

- **R5, the other four county towns.** The pilot is built so a town is eight `BLD` entries, a `STREETS` entry, names, lines and scenes. Pinewood, Eastfield, Cedar Falls and Millbrook can follow the same pattern once the soft launch shows whether Silver Lake lifts day-30 retention.
- **R7 usability test** with five new players, as the assessment proposed. The `sheet` events give the before/after measure.
- From `RESULTS-v2.md`: the soft launch itself. (The portrait lock turned out to be set already in both native projects, now in this repository.)
- **Before the next store build:** run `npx cap sync` so both native apps get the updated `www/`, and remake the store screenshots and preview video (`tools/capture-screens.js`, `tools/make-store-slides.js`, `tools/record-preview.js`): the ones in the store-asset zips show the game before these changes.
