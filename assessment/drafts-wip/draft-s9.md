## 9. Technical Performance and Quality Assurance

**Stability [H, A].** Across about 4 hours of hand play and the multi-week automated run (thousands of taps and drags, a page reload at every session, simulated breaks of up to 10 hours, and clock jumps of several months for the seasonal tests), I saw **no JavaScript errors, crashes, softlocks or save loss**. The page error listener in the automated player logged nothing. Saves survived every reload and every device-clock change I made. No progression blocker was found in the game itself. Both of my bot's stalls (level 17, full board; level 21, off-screen card) were bot limitations that a human resolves by hand in a few seconds, but each points to a real UX weakness (items 7 and 8 below).

**Performance [H, measured, 390×844, Chromium with 4× CPU throttle].** Cold load 656 ms. Tap-to-response 44-81 ms. Merge 87 ms. Longest main-thread task 142 ms (the restore reveal). JS heap 2.5 MB. The whole game is a 502 KB HTML file plus PNG art. That's excellent for a mobile WebView. I didn't test on real low-end Android hardware (untested).

**Issue list.** Severity: Critical (blocks progress or loses data), High (hurts many players), Medium (noticeable), Low (cosmetic).

| # | Issue | Where / level | Steps to reproduce | Expected | Actual | Severity | Fix | Source |
|---|---|---|---|---|---|---|---|---|
| 1 | Title screen never shown | First launch and every resume | Fresh install, or reopen the app | Branded title ("Tap to play") once per launch, as in the app preview video | Goes straight to the yard. `showTitle()` is only reached from Menu → New game | Medium (first impression, store-video mismatch) | Show the title on a cold start (skippable after day 1) | H, S |
| 2 | Release keys are placeholders | `www/native-bridge.js` | Inspect the file | Real RevenueCat keys, production AdMob units, Sentry DSN | `REPLACE_WITH_…` keys, Google sample ad units, `REPLACE_WITH_SENTRY_DSN` | Critical for release (IAP and crash reporting can't work), none for the web build | Fill in the keys and verify on a device build | S |
| 3 | Web build grants free "test purchases" | Shop, outside the native app | Open any paid pack in a browser | No purchase possible on the web | "Complete test purchase" grants the item (`TEST_SHOP = !IN_APP`) | Low (only if the web build is ever hosted publicly) | Gate on an explicit dev flag, not `!IN_APP` | S |
| 4 | Restore reveal first frame shows scaffolding over the finished building | Every restore, first seen at the Water Tower (minute 3) | Restore any building and watch the first reveal frame | The restored art, or a clean ruin → restored transition | Scaffolding planks are drawn on top of the restored building (h012) | Low | Hide the scaffold layer when the reveal starts | H |
| 5 | Top bar overflows | Level 17+ (large numbers) | Have energy "132/132 +36" and coins "18.2k" at 390 px width | All HUD buttons visible | Menu button clipped by 14 px (x 362-404 on a 390 viewport) | Medium | Shrink the pills, drop the "+36" backup into a badge, or allow two rows | H |
| 6 | iPad dialogue overlaps the tutorial coach | 820×1180, first minute | Fresh start at iPad size | One dialogue card | Two "Skip" buttons, clipped coach text (ipad820-dialog-crop) | Medium (iPad is a store requirement for universal apps) | Position the coach relative to the board, not the viewport | H |
| 7 | Ready cards can be off-screen with no signal | Level 15+ (5-6 cards) | Have more cards than fit, with the ready one at the end | Some indicator (glow at the edge, count, or ready cards sorted first) | Nothing visible. Repair income and requests sat uncollected (s21-stuck) | High | Sort ready cards to the front and/or add an edge badge | H, A |
| 8 | No path from a full board to the shed | Level 15-20 | Fill all 42 cells | The tip or a prompt points to the shed and selling | The tip suggests only "Tidy", which can't free cells | Medium | When full, show "Board full: store crates in the shed / sell" | H, A |
| 9 | Lucky merge overshoots the needed level | Any level | Merge two level-5 parts when a card needs level 6 | Luck should never hurt, or should be optional | A +2 lucky merge gives level 7. Higher parts don't satisfy the card | Medium | Cap the lucky bonus at the highest level any card needs, or let higher parts satisfy | H |
| 10 | Needed parts can be merged away with no protection | Any level | Merge the two level-3 parts a card needs | Warning, lock or undo | They become a level 4 and the card is unmet | Medium | Long-press to lock, or a one-step undo | H |
| 11 | Festival track overshoots | Level 20, weekly festival | Play normally through a week | The final prize near the end of the week | 6,002 tickets vs the 2,000 final prize. Finished midweek | Medium (balance) | Scale the ticket goals by level, or add repeatable tiers | H |
| 12 | Coin glut | Level 15+ | Play normally | Coins a meaningful choice | 33k by level 20, 53k by level 22 (A). The sinks (market, upgrades, shed) cost hundreds | High (balance) | Add level-scaled sinks or scale coin rewards down | A, H |
| 13 | Event bar covers building names | Any timed event | Trigger Gold rush or Lucky hour | Names readable | The bar overlaps the street labels | Low | Move the bar to the card strip or shrink it | H |
| 14 | Town view at 430 px: street pill overlaps a label | 430×932 town view | Open town view | No overlap | The street pill covers the first building's name | Low | Layout tweak | H |
| 15 | Small touch targets | All sizes | Measure | ≥ 44 pt | Cells 41 px at 375; 9 controls under 32 px | Medium | Raise the minimum hit areas | H |
| 16 | "What's next" Go opened the wrong sheet | Level 9 | "Collect an achievement reward" → Go | Achievements | The festival opened | Low | Fix the route | H |
| 17 | Workshop upgrade list reorders after a purchase | Level 6+ | Buy an upgrade | Stable order | The list jumps | Low | Keep a stable order | H |
| 18 | "Lucky hour" lasts 3 minutes | Random event | Trigger it | The name matches the duration | 3:00 countdown | Low | Rename it ("Lucky minutes") or lengthen it | H, A |
| 19 | Lucky wheel result is shown only in the footer | Level 5+ | Spin the wheel | The prize shown in the wheel | It appears in the tip bar only | Low | Prize pop-up | H |

**Checked and not a bug.**
- XP shows 0/N after a level-up, but overflow XP carries over [S]. Retracted.
- One till payout looked smaller than its chip once [H]. It wasn't reproduced in 10+ later collections [A].
- Transparent elements in some screenshots were a capture artefact from CSS fades on real time.

**Economic exploits [S, H].**
- Moving the device clock forward fills energy and the till and advances daily and weekly content. This is common to the genre. There's no server time check because the game is offline.
- I found no duplication or infinite-reward exploits in play.
