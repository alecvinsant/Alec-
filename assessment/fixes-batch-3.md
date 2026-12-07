# Batch 3: slower levels, fewer coins, reasons to buy coins

You asked for three things:
- slow down the levelling;
- don't let players build up large piles of coins;
- give them reasons to buy coins, which they need for expensive items, upgrades and energy.

## 1. Slower levelling

The game already asked 80% more XP per level from level 3 than the original curve did. Before, this eased back to the original curve between levels 20 and 30. Now it does the opposite: from level 21 each level asks a little more, up to 2.6 times the original curve from level 30.

| Level | XP for the level, before | Now |
|---|---|---|
| 21 | 2,420 | 2,645 |
| 25 | 2,625 | 4,125 |
| 30 | 2,550 | 6,630 |
| 35 | 3,325 | 8,645 |
| 40 | 4,200 | 10,920 |

- Levels 20 to 40 now take about 2.1 times the XP. Levels 26 to 40 take about 2.5 times.
- Finishing a street chapter gives 150 XP instead of 300.
- Levels 1 to 20 are unchanged.

**Why the curve is this steep.** My first version only stopped the easing, so the 80% extra held at every level. In the bot run on that version, the bot still reached level 27 at the same in-game time as before. It got about 20% more XP from the same energy (more merges and orders), which cancelled out the extra XP needed. One bot run swings that much, so the curve now has a clear margin.

## 2. Fewer coins

A new pay dial (`payMul`) covers everything the town pays out:
- freight trains;
- townsfolk orders;
- county orders;
- the building till;
- free coin prizes (daily gift, festival and seasonal prizes).

Each pays in full up to level 12, then 2.75% less per level, down to 45% from level 32. (The first version went down to 60%; see the bot check below for why it went lower.)

Prices already rise with the level (batch 2). Together the two widen the gap:

| Level | Pay | Prices |
|---|---|---|
| 10 | 100% | 100% |
| 20 | 78% | 150% |
| 30 | 51% | 200% |
| 40 | 45% | 250% |

At level 30 a coin buys about a quarter of what it did at level 10. Coin packs aren't on the dial, so they keep their full size and grow with the level as before.

In the last bot run (levels 26 to 40), the coins came from freight trains (86k), the till (79k) and townsfolk orders (33k), so those three were the ones to reduce.

## 3. Reasons to buy coins

- **First buy doubles the coins.** The player's first purchase of any kind doubles the coins in a Pouch, Chest or Wagon of coins. The shop says so above the packs, and each pack shows the doubled amount until then.
- **Tags.** The Chest of coins is tagged "Popular" and the Wagon "Best rate" (it gives the most coins per dollar).
- **"Short of coins" offer.**
  - It opens when the player can't pay for 40 energy, or when a savings-jar build (Express cars, chapters, civic projects, routes) is waiting and the player has no coins left. The jar's "Top up" button then becomes "Get coins".
  - The smallest pack that covers the gap comes first and is marked "Covers it". If none does, the biggest is marked "Gets you closest".
  - Once the purchase arrives, the game finishes the job: it buys the energy or pays the coins into the jar.
  - A link to the free ways of earning coins stays on the sheet.
- **Energy.** The "40 energy" button used to be greyed out when the player was short of coins. It now opens the offer.

None of this applies in a copy of the game where purchases are switched off. There the player sees the old message and buttons.

Checked with `fix-checks/check-shop.js`:
- the shop text and tags;
- the energy offer, including a doubled first Pouch buying the energy;
- the jar's "Get coins" path, with a Chest paid into the jar;
- the "Covers it" and "Gets you closest" wording;
- no page errors.

## Bot check (levels 20 to 32)

I reran the automated player from my level 20 save:
- levels 20 to 27 on the first version (a gentler XP curve and a 60% pay floor);
- from level 27 on the steeper XP curve.

The comparison run is the batch 2 build.

| Level reached | Sessions, batch 2 | Sessions, now | Coins, batch 2 | Coins, now |
|---|---|---|---|---|
| 27 | 16 | 16 | 14k | 19.6k |
| 28 | 18 | 20 | 7.2k | 22.2k |
| 29 | 20 | 23 | 17.4k | 11.8k |
| 30 | 22 | 27 | 6.6k | 26k |
| 31 | 23 | 31 | 10.4k | 20.5k |
| 32 | 25 | 35 | 14.7k | 29.4k |

**Pace.** Levels 27 to 32 took 19 sessions instead of 9, so they are about twice as slow. The bot kept finishing chapters (the streetcar, then all of the balloons) and never stalled.

**Coins.** The balance was higher at most levels, not lower. Coins are now earned per session but reckoned per level, so a slower level gives more sessions of income.
- Per session, the bot earned only about 10% less than before (5.2k against 5.8k).
- It spent the extra time buying crate upgrades (68k, against 29k before). Higher crates make higher-level parts, and orders pay by the square of the part level.

So I lowered the pay floor from 60% to 45% and made it fall faster. A second bot run from level 32 checks the result.

## Bot check at the 45% floor (levels 32 to 35)

The second run went on from the level 32 save, with the lower pay.

| Level reached | Session | Coins |
|---|---|---|
| 32 | start | 29.4k |
| 33 | 6 | 21.2k |
| 34 | 11 | 43k |
| 35 | 17 | 28k |

- **Pace:** 3 levels took 17 sessions, about 6 per level. In the batch 2 build it was about 2 per level, so levels are now about three times slower here.
- **Income:** the till and orders paid 3.4k per session, against 5.2k at the 60% floor and 5.8k in the batch 2 build. That is 35–40% lower.
- **Balance:** it still swings between 20k and 45k, but the bot is a poor guide to how many coins a real player keeps.
  - It spends only on crate upgrades (21,000 to 22,000 each by now) and chapter stages. With no chapter open between levels 33 and 35, it had almost nothing to buy.
  - A real player also has decor (up to about 30,000 a piece at these levels), building upgrades, gilding (50,000 or more), the bank, the market and coin energy.
  - So the balance a real player holds should be lower than the bot's.

The raw logs are in `evidence/fix-bot-batch3/`.

## Things to keep an eye on

- A player who never pays will level more slowly and save up longer for the big items. That is the intent, but it's the main thing to watch in your analytics: how long players stay at levels 25 to 35, and whether they leave there.
- If they leave, the pay dial's floor (60%) and its slope (2% per level) are the two numbers to soften.
