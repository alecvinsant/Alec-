# Fixes, batch 1

These fixes needed no design decision. Every fix is in `larkspur/www/index.html` unless noted. Issue numbers (I-n) refer to the issue table in `larkspur-junction-assessment.md`.

## Fixed

| Issue | Change | How it was checked |
|---|---|---|
| I-5, I-21: the top bar pushes the Menu button off narrow screens | New `fitBar()` compacts the bar in steps, only as far as needed. Step 1 hides the "/max" on energy and the shed and turns the backup energy into a small badge. Step 2 also hides the "+" icons on the pills. The shed count now uses the same small "/max" style as energy. | `fix-checks/check-hud.js` with a level-58 save (energy 208/208 +208, coins 516.9k, shed 117/125). Before: Menu off-screen at 375 and 390 px. After: nothing off-screen at 375, 390 or 430 px. The full bar is kept at 430 px. |
| I-7: a ready card can sit off-screen | With 5 or more cards (the strip scrolls), ready cards go first. When a new card becomes ready, the strip scrolls back to the start. | `check-ready2.js`. Original order `..R..` (the ready card was third, past the edge). Now `R....`. Scroll reset 194 → 0. |
| I-8: no path from a full yard to the shed | The full-yard tip now reads "The yard is full. Drag a part onto the shed to store it, merge a pair, or sell one." When the shed is also full, it says so. Both fit under the tip bar's 100-character cut-off, so nothing hides behind "More". | `check-yard.js` and a screenshot at 390 px |
| I-9: a lucky merge overshoots the needed level | A lucky "jump" that would skip past a level an open card wants becomes a "twin" (two of the wanted part) instead. Jumps that don't skip a needed level are unchanged. | `check-luck.js`. Two wood 5s with a card wanting wood 6: original gave one wood 7. Now gives two wood 6s. Two wood 6s (wood 7 not wanted) still jump to wood 8. |
| I-14: in the 430 px town view, the street pill covers a building name | In the town view the street switcher sits at the top of the street, in the sky, instead of on the label row. | `check-tv.js` at 375 and 430 px. Label row and pill no longer overlap. |
| I-17: the workshop list reorders after a purchase | The workshop keeps the order it opened with: the crate it was opened for stays on top, and nothing jumps after an upgrade. | `check-ws.js`. Original moved the bought crate to the top. Now the order is unchanged. |
| I-18: "Lucky hour" lasts 3 minutes | Renamed "Lucky spell". "Lucky streak" was already an achievement name. START-HERE.md updated. | Text check |
| I-19: the wheel prize shows only in the tip line | "You won …!" now appears beside the wheel after a spin. | `check-wheel.js` and a screenshot. The prize matches the slice under the pointer. |

## Not reproduced (report updated)

- **I-4, reveal scaffolding over the finished building.** A real-time capture (`check-rv.js`) shows frame 0 as scaffolding over the ruin, which then fades while the restored art wipes in. Reduced motion hides both layers. The original screenshot was a capture-timing artefact.
- **I-16, a What's-next Go opening the wrong sheet.** `check-next.js` taps every Go button at levels 10 and 20, and each one opens the sheet it names. The festival row sits directly above the achievement row, so this was most likely a mis-tap.

## Confirmed, waiting on a design choice

- **I-13, the event bar covers building names.** Confirmed (`check-ev.js`): the bar sits on the label row. Fixing it means moving the bar. It could go above the street (over the sky, where the coin bubbles float) or into the card strip as a card. That is a layout choice.
- **I-20, I-22 to I-24**, and the roadmap's P1 to P4 design items.

## Regression

- `tools/qa.js` gives the same result before and after. B7, B1, B3, B2, B5 and B4 pass. R10 and R15 fail as on the original, because my fixtures don't fit them. The run stops at the same later test, which needs a prepared fixture.
- No page errors in any check.
