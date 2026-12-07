# Batch 3: slower levels, fewer coins, reasons to buy coins

You asked for three things:
- slow down the levelling;
- don't let players build up large piles of coins;
- give them reasons to buy coins, which they need for expensive items, upgrades and energy.

## 1. Slower levelling

The game already asked 80% more XP per level from level 3 than the original curve did. Before, this eased back to the original curve between levels 20 and 30. Now the steeper curve holds at every level.

| Level | XP for the level, before | Now |
|---|---|---|
| 21 | 2,420 | 2,535 |
| 25 | 2,625 | 3,375 |
| 30 | 2,550 | 4,590 |
| 35 | 3,325 | 5,985 |
| 40 | 4,200 | 7,560 |

- Levels 20 to 40 now take 58% more XP in total. Levels 26 to 40 take 73% more.
- Finishing a street chapter gives 150 XP instead of 300.
- Levels 1 to 20 are unchanged.

## 2. Fewer coins

A new pay dial (`payMul`) covers everything the town pays out:
- freight trains;
- townsfolk orders;
- county orders;
- the building till;
- free coin prizes (daily gift, festival and seasonal prizes).

Each pays in full up to level 12, then 2% less per level, down to 60% from level 32.

Prices already rise with the level (batch 2). Together the two widen the gap:

| Level | Pay | Prices |
|---|---|---|
| 10 | 100% | 100% |
| 20 | 84% | 150% |
| 30 | 64% | 200% |
| 40 | 60% | 250% |

At level 30 a coin buys about a third of what it did at level 10. Coin packs aren't on the dial, so they keep their full size and grow with the level as before.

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

## Things to keep an eye on

- A player who never pays will level more slowly and save up longer for the big items. That is the intent, but it's the main thing to watch in your analytics: how long players stay at levels 25 to 35, and whether they leave there.
- If they leave, the pay dial's floor (60%) and its slope (2% per level) are the two numbers to soften.
