# Batch 4: the rest of the assessment's quick wins

These are the next items from the roadmap in `larkspur-junction-assessment.md`, section 15. Each one can be built and tested here without your art, accounts or devices.

| Item | Change | How it was checked |
|---|---|---|
| I-10: needed parts can be merged away | Merging away the last pair of a part an open card needs now asks first: "A card needs a window. Merging this pair uses them up. Merge again to do it anyway." Merging the same pair again within 8 seconds goes ahead. Pairs no card needs, and pairs with a spare left over, merge at once. | `fix-checks/check-guard.js`: the first merge is held, the second goes ahead. Three of a needed part merge at once. An unneeded pair merges at once. |
| I-20: civic projects and chapters have no reveal | Finishing a civic project or a street chapter opens the full-screen reveal card with the street before and after: the "before" picture fades into the "after". The fireworks and the host's line follow when the card closes. Express cars already had a reveal. | `fix-checks/check-reveal2.js` with screenshots. "Balloons over the fairground" goes from two balloons to the full flotilla. "The orchard avenue" adds trees along Orchard Lane. |
| Roadmap #8: the restore plays only on a pop-up | The building's in-street moment used to play hidden behind the reveal card. It now plays once the card closes. The building springs up from grey into colour (1.1 s instead of 0.7 s), with dust puffs at its feet. Reduced motion turns the dust off. | `check-reveal2.js`: no animation while the card is open, then the animation and 7 dust puffs once it closes. Screenshot of the Bank. |
| Roadmap #14: Gold rush clutters the yard | During a gold rush, golden parts come at the crate's best level. | `fix-checks/check-goldrush.js`, 400 taps on a level 3 lamp crate. Without a rush, golden parts came at levels 1–3. During a rush, every one was level 3. |
| I-22: three different discard verbs | Sell now stays beside Exhibit, so a selected part always offers Store and Sell, plus Exhibit when it can be entered. | `fix-checks/check-batch4.js`: the buttons read "Store", "Sell · 35", "Exhibit". |
| I-23: every crate racked with a full yard | The full-yard message spots this case: "Every crate is on the rack and the yard is full. Clear 10 unneeded parts to make room." If nothing counts as clutter, it says to sell or merge a part, then bring a crate back from the shed. | `check-batch4.js` |
| I-24: you can't choose which card gets a part | When two cards want the same part, both now show ready, and the card you tap gets it. Before, the first card in the strip silently claimed it. The list of missing parts still counts each part once, so a real shortage still shows. | `check-batch4.js`: the train and the chapter card both show ready with a single part. Loading the train makes the chapter card not ready. |
| I-3: the web build grants free test purchases | The test shop now runs only when the game is opened from a file, on `localhost`, or with `?testshop` in the address. A hosted web copy shows "Purchases are not available in this copy of the game" and grants nothing. The store app is unchanged. | My shop checks still work locally (`check-shop.js`) |

**A bug found along the way.** "Clear clutter" (batch 2) could crash if the list of wanted parts held a number. It now converts each entry to text first.

**Not done: a one-step undo for merges.** A merge also adds XP, can trigger a level-up, and counts toward festival tickets, tasks, achievements and combos. A safe undo would have to reverse all of these. The guard above covers the case the assessment flagged: losing the pair a card needed.

## Regression

- `tools/qa.js`: the same six tests pass as on the original (B7, B1, B3, B2, B5, B4). R10 and R15 fail as on the original, because my test saves don't suit them.
- Earlier checks rerun with the same results: `check-guard`, `check-shop`, `check-chapwait` and `check-clut`.
- No page errors.

## Still open from the roadmap

These need something only you can provide:
- Real purchase, ad and crash-report keys, and a test pass on real devices.
- Paint and sign style choices for buildings, which need art sign-off.
- New store video and screenshots.
- Merging the overlapping reward ladders. This changes how players are rewarded, so it needs your decision.
- Bigger content: townsfolk perks and a new mechanic per seasonal fair.
