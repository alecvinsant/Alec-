## 15. Prioritized Development Roadmap

Effort is for a small team that knows the codebase: XS < 2 days, S = 2-5 days, M = 1-3 weeks, L = 1-2 months. Numbers in brackets refer to section 14 (recommendations) or section 9 (issues, "I-").

| # | Recommendation | Current problem | Proposed solution | Priority | Player impact | Complexity | Effort | Dependencies | Acceptance criteria |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Release configuration [15] | Placeholder IAP, ads and crash-report keys. Web test purchases grant items | Real keys, production ad units, Sentry DSN, test shop behind a dev flag | P0 | Blocks release | Low | XS | Store accounts | A device build buys, restores and shows production ads, and a test crash reaches Sentry |
| 2 | Device test pass [15] | IAP, ads, backup, notifications, haptics, VoiceOver/TalkBack untested | Scripted checklist on 2 iOS + 2 Android devices | P0 | Avoids launch-day failures | Low | S | #1 | All checklist items pass, defects logged |
| 3 | Off-screen ready cards [5] (I-7) | Ready repair or request invisible to the right | Sort ready cards first + edge badge | P0 | Lost income and confusion | Low | XS | — | A ready card is never fully off-screen without a badge |
| 4 | HUD overflow (I-5) and iPad coach overlap (I-6) [8] | Menu clipped from about level 17. Two "Skip" buttons on iPad | Compact HUD, anchor the coach to the board | P0 | Basic polish, store review risk | Low | S | — | No clipping at 375/390/430/820/1024 at levels 1, 20 and 40 |
| 5 | Board decongestion [2] (I-8) | Yard full from level 15. Sells one at a time. Shed not signposted | "Clear clutter" preview + one tap, auto-rack idle crates, full-yard tip → shed | P1 | Removes the main mid-game chore | Medium | M | — | Sells per session at level 15-25 down 70%. Median free cells at session start ≥ 8 |
| 6 | Protect needed parts / no harmful luck [3] (I-9, I-10) | Merging away a needed pair. Lucky +2 overshoots | Lock badge + confirm on needed parts; cap lucky level at the highest needed level; 1-step undo | P1 | Removes "cheated" moments in hour 1 | Low | S | — | No lucky merge exceeds a needed level. Confirm shown when merging a matched part |
| 7 | Second act after the town is finished [1] | All 48 buildings done by about level 28 (day 14). Then orders only | Street chapters (storm repairs, festival build-outs, new branch lines) that change the street art | P1 | Biggest month-1 retention lever (prediction) | High | L | Art pipeline | A visible street change at least every 2 levels from level 28 to 56 |
| 8 | In-street restore moment + style choice [4] | Payoff confined to a modal. No ownership | Animate the restore in the street. 2-3 palette variants per building's final stage | P1 | Attachment, better store video | Medium | M | — | Restore plays in the street in ≤ 4 s. Each building has ≥ 2 selectable styles |
| 9 | Economy tuning [6, 7] (I-11, I-12) | Coin glut at levels 10-20. Festival overshoots 3× | Level-scaled coin rewards and sinks. Level-scaled festival thresholds | P1 | Rewards feel meaningful again | Low | S | — | Festival final prize reached on day 5-6 for a daily player. Coin balance below 5 days of income at level 20 |
| 10 | Title screen on cold start (I-1) [8] | The best art is never seen. Video mismatch | Show the title on launch (skippable after day 1) | P1 | First impression | Low | XS | — | Title shows on every cold start for the first 3 days |
| 11 | Store video and screenshots [13] | Hook doesn't show merging. Busy boards | New 30 s video opening on merge → restore. Cleaner screenshots | P1 | Conversion | Low | S | #8 helps | Video shows a merge in the first 2 s. A/B test run |
| 12 | Merge overlapping reward ladders [9] | 5 ladders reward the same actions. About 45 systems | Tasks feed the festival. Vehicles, lights and gold fold into styles | P2 | Less menu fatigue | Medium | M | #8 | Menu entries reduced by ≥ 30%, with no loss of rewards |
| 13 | Touch targets [12] (I-15) | Cells 41 px at 375. 9 controls < 32 px | 44 pt hit areas | P2 | Fewer mis-taps | Low | XS | — | All interactive hit areas ≥ 44 pt at 375×667 |
| 14 | Gold rush yields useful parts [14] | Floods the yard with golden level 1-3 parts | Spawn at the crate's best level or boost sell value | P2 | Less clutter | Low | XS | — | Free cells after Gold rush ≥ before |
| 15 | Small bugs (I-4, I-13, I-14, I-16 to I-19) | Reveal scaffold frame, event bar over names, 430 px town-view overlap, Go misroute, list reorder, "Lucky hour" 3 min, wheel prize in footer | Fix each | P2 | Polish | Low | S | — | Each issue no longer reproduces |
| 16 | Characters drive goals [10] | Story beside the loop | Heart milestones give unique board perks. Card subtitles with reasons | P3 | Attachment | Medium | M | — | Each of 9 townsfolk has ≥ 1 perk that changes play |
| 17 | Seasonal twists [11] | Four identical fair templates | One new mechanic per season | P3 | Variety | Medium | M ×4 | — | Each fair has a mechanic not used elsewhere |
| 18 | iPad layout [8] | Letterboxed phone column at 1024 | Two-pane layout (street + cards beside the yard) | P3 | iPad players | Medium | M | #4 | Uses ≥ 80% of the iPad screen width |
| 19 | Social / shareable moments | Nothing to share | Postcard export of a finished street (the album exists), visit a friend's town | P4 | Organic growth | High | L | #8 | Share sheet used by ≥ 5% of players who finish a street |
| 20 | Player-designed street | No creative layer | One "free" street where players place restored buildings and decorations | P4 | Long-term ownership | High | L | #7, #8 | Prototype tested with players |

**Highest impact for the least effort:** #3 off-screen cards (XS), #6 protect needed parts (S), #9 economy tuning (S), #10 title screen (XS), #4 HUD and iPad overlap (S), #14 Gold rush (XS), #5 board decongestion (M, but the highest day-to-day impact).

**The 10 changes that together would improve the game most:**
1. A second act after the town is finished (#7).
2. Board decongestion (#5).
3. Protect needed parts, no harmful luck (#6).
4. The in-street restore moment plus style choices (#8).
5. Economy and festival tuning (#9).
6. Merge overlapping reward ladders (#12).
7. Off-screen ready cards (#3).
8. HUD, iPad and title fixes (#4, #10).
9. Store video and screenshots (#11).
10. Release configuration and the device test pass (#1, #2).
