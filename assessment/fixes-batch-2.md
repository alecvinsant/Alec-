# Batch 2: the four design decisions

All changes are in `larkspur/www/index.html`. The check scripts are in `fix-checks/`.

## 1. Event banner (your call: "do what looks best")

There were three candidate places for the banner:
- **Over the sky.** This collides with the coin bubbles over the buildings.
- **As a card in the order strip.** Each event would push the strip into scrolling mode and hide orders.
- **As a chip in the level row (chosen).** That row already holds the optional Tasks, Festival and Contracts pills.

How the chosen design works:
- The chip shows the event icon and its timer.
- When an event starts or changes, the full banner (title, explanation and its button, such as Batten down or Have a look) drops over the *top* of the street for about 5 seconds, then folds back into the chip.
- Tapping the chip opens the banner again.
- Building names are never covered.
- "What's next → Batten down" opens the banner.

Checked with `check-ev2.js` (storm, gold rush, peddler, at 375 and 390 px). The level row's 2 px overflow was there before this change.

## 2. Clearing the yard (your call: both features)

**Clear clutter.** A "Clear N" button appears beside Tidy when 3 or more parts qualify and the yard has 8 or fewer free cells.
- **Which parts qualify:** levels 1 to 5, wanted by no card, train, stall or exhibition, and with no card wanting a higher part of that line.
- **How it works:** it opens a preview of the exact parts and the coins they bring. One tap sells them all. Undo puts them all back, as long as the coins aren't spent.
- **Golden parts** are included by default, because at level 20 the clutter is mostly golden level 1–3 parts from gold rushes (9 of 10 in my test save). A "Keep golden parts" box is remembered.

**Automatic crate rack.**
- Tapping a crate on a full yard first racks the crates no order needs (never the one tapped), then makes the part.
- A racked crate comes back by itself when an order needs its parts and the yard has 3 or more free cells.
- A crate you rack by hand while an order still needs it stays on the rack until you take it out.
- A switch in the shed turns this off.

Checked with `check-clut.js` and `check-rack.js`.

## 3. Coins (your call: costs grow with the level)

**One rule for every coin price:** as before up to level 10, then 5% more per level (×1.5 at level 20, ×2 at 30, ×3 at 50).
- It applies to: building stages, house upgrades, bank, workshop, market, restock, supplies, salvage, energy, shed slots, lightning rods, gilding, decorations, repairs, peddler, museum, civic projects and routes.
- The price shown is always the price charged, because both come from the same helper.
- **The Evening Express is unchanged.** In the original run it already drew coins down to about 11k between levels 25 and 42.
- Rosa's made-to-order parts already scaled with level, so their own factor now stops at level 10 to avoid scaling twice.

**The weekly festival also scales.** Its ticket goals scale with the level, fixed for the week when it starts: ×1 at level 8, about ×2.4 at 20, ×3 from 25. At level 20 the final prize goes from 2,000 to 4,875 tickets, against about 6,000 earned in a week of play, so it lands around day 6 instead of midweek. The grand-festival tiers stay above the main track.

Checked with `check-econ.js`. A rerun of the automated player is in progress; see the note at the end.

## 4. Second act (your call: new content)

**Street chapters** open at level 26, the last free slot in the unlock list before the town is usually finished (about level 28).
- **The structure:** once a street is finished, one of its townsfolk has a bigger plan for it. There are six chapters, one per street, each with three stages.
- **Pacing:** each chapter opens at its own level (26, 29, 32, 36, 40, 44), so they run alongside the Evening Express and hand over to the civic projects (from about level 45).
- **What a stage needs:** level 6–8 parts plus coins. If coins are short, the savings jar takes over, as for the Express.
- **Crews at work:** after stage 1 the crews work for 6 hours, and after stage 2 for 10 hours. The card shows "Crews at work" and "Ready in 6h", and the game says when the next stage can start. So each chapter plays out over a day or two rather than one sitting. (See "Bot check" below for why.)

| Chapter | Host | What changes on the street | Perk when finished |
|---|---|---|---|
| The Front Street streetcar | Hattie | Rails, then the overhead wire, then a streetcar that runs along the street | Freight trains wait 25% longer |
| Balloons over the fairground | Otis | One tethered balloon, then two, then a drifting flotilla | Festival tickets come 20% faster |
| The hill farms | Tomas | Ploughed fields on the ridge, then crops, then hay bales and a tractor | Energy tank +10 |
| The trading schooner | Rosa | Masts on the water, then rigging, then full sails and cargo | Market prices 10% lower |
| The Summit cable car | Cornelius | Pylons, then the cable, then two cabins running | 5% more XP |
| The Silver Lake regatta | Ida | Two moored boats, then a fleet, then a racing fleet | Lucky merges a little more often |

**What's included:**
- An opening scene for each chapter.
- A line from its host after every stage, and confetti, fireworks and 25 energy at the end of each chapter.
- An order card. Tapping its title opens the "Street chapters" sheet, with progress and perks.
- An entry in "What's next".
- The unlock entry at level 26.
- The street drawing changes at every stage.

**The art:**
- It's drawn in SVG to match the outlined house style.
- Each landmark sits behind the buildings, rising above the roofs, so no building name is covered. The streetcar is the exception: it runs in front, along the road.
- Animations stop with reduced motion.
- It reuses no existing building: the Ferris wheel, windmill, lighthouse and clock tower are already buildings.

Checked with `check-chap.js` (all six chapters, with the crew wait skipped, the savings-jar path, the sheet, no page errors) and `chapshots.js` (every street at every stage). `check-chapwait.js` checks the wait: the card is locked, the parts stop being asked for in the yard, and the card unlocks with a note when the wait ends.

**Perks and old saves.** The perks hook into the existing multipliers: train timer, `festTickets`, `maxE`, `mktCost`, `addXP` and `luckBase`. A save already past level 26 starts chapter 1 straight away.

## Bot check (levels 20 to 40)

I reran the automated player on the new build from my level 20 save, with the clock moving as before. It played 42 sessions and stopped at level 40 as planned. It didn't stall or hit a page error.

Coins are the balance when the bot reached each level. They are single snapshots, so they swing with whatever the bot just bought.

| Level | Coins, new build | Coins, original run |
|---|---|---|
| 21 | 31.6k | 47k |
| 22 | 29k | 52.6k |
| 23 | 40.2k | 55.4k |
| 24 | 39.3k | 45.5k |
| 25 | 42.2k | 44.6k |
| 26 | 9.7k | 46.7k |
| 27 | 14k | 40.1k |
| 28 | 7.2k | 17.5k |
| 29 | 17.4k | 24.6k |
| 30 | 6.6k | 14.7k |
| 31 | 10.4k | 21.8k |
| 32 | 14.7k | 18.7k |
| 33 | 24.6k | 22.7k |
| 34 | 19.8k | 49.7k |
| 35 | 36.3k | 25.2k |
| 36 | 36.8k | 19.1k |
| 37 | 24.8k | 22.4k |
| 38 | 36k | 21.5k |
| 39 | 11.9k | 27.5k |
| 40 | 37.5k | 17.7k |

**Coins**
- From levels 21 to 32 the balance is clearly lower than in the original run, often half or less. This is the stretch where the original piled up coins with nothing to spend them on.
- From level 33 the two runs are about level, with big swings both ways. The bot's coins now go on things that matter: chapter stages (1.1k–7.2k), Evening Express cars (7.5k–9.3k) and crate upgrades (8,750 at level 26, rising to 23,000 at level 37).

**Chapters**
- The first four chapters (streetcar, balloons, hill farms, schooner) each opened at their level, and the bot finished all three stages of each, crew waits included.
- Each host's lines played.
- The cable-car chapter opens at level 40, where the run ended.

**Pace**
- From level 26 to 40 the new build took 28 sessions, against 37 in the original run.
- The new build levels up somewhat faster. That is probably the XP from chapter stages, plus the batch 1 change that puts ready cards first, which the bot also benefits from.
- A real player might reach the civic projects (level 45) a little sooner. If you'd rather keep the old pace, chapter XP is one number (300 per chapter) to lower.

**Change made after the first bot pass:** at first the bot finished the whole first chapter within minutes of reaching level 26, with level 5–6 parts. That was too fast for a gap of about 20 levels, so I raised the parts by one level and added the crew wait above.

## Regression

- `tools/qa.js`: the same six tests pass as on the original (B7, B1, B3, B2, B5, B4). R10 and R15 fail as on the original, because my fixtures don't fit them.
- No page errors in any check.

## Note on the automated player

The bot read energy with `innerText`. The compact top bar hides the "/max" part on narrow screens, so the bot read 0 and never played. Its copy for this rerun (`fix-checks/bot2.js`) reads `textContent` instead. The game itself shows energy correctly.
