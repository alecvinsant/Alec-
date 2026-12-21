# Larkspur Junction: reassessment (v5)

*21 December 2026 · Build: branch `claude/jolly-johnson-134tgc`, commit 05f8802 (the v4 fixes) · I made no changes to the game during this assessment. This is a shorter follow-up to `ASSESSMENT-v4.md`: it rescores every category and says what changed, what did not, and what must happen before launch.*

## Summary

| | |
|---|---|
| **Overall score** | **69 / 100** (68.6 weighted; v4 was 66) |
| **Personal enjoyment** | **7.5 / 10** (v4: 7) |
| **Classification** | **Release candidate as a game. Not yet uploadable** (8 release-check failures across iOS and Android, all configuration, the same 8 as in v4). |
| **Potential** | About **72** once the release work, device test and safe saves are done; about **76–78** with faster late-game pacing, recorded music and more motion. |

**Verdict:** the v4 fixes landed. The first day is calmer, the dog on the icon is now a character you meet in the first minute and see every day, the late game has things to look at, the county towns are drawn and the rough edges a reviewer would screenshot are gone. Nothing broke: 15 test suites pass, a fresh bot run matches the last one level for level with no game errors, and frame times are unchanged.

What holds the score below 70 is the same as before, minus the polish: the **late game is still slow** (a level every 1.5–1.8 days of play from level 30, unchanged by this round), **removing the crossword cost the game its most original daily feature**, and **the store build has never run on a phone**.

### Is there anything major to change before launch?

Yes, five things. The first three are must-dos; the other two are strongly recommended. None of them is game design.

1. **Finish the release configuration (blocker).** 8 items fail `node tools/check-release.js android`: the RevenueCat keys, AdMob app ids and rewarded-ad units on both platforms, and `npm run sync` (iOS has no copy of the game; Android's copy is out of date). Choose the Xcode signing team. Owner's accounts; under a day.
2. **Test every native flow on a real iPhone and Android phone (blocker).** Purchases, restore purchases, rewarded ads, iCloud and Android backup, notifications and haptics have never run on a device. Use `docs/DEVICE-TEST-CHECKLIST.md`, then a TestFlight / internal-testing round with 10–20 players. Lost purchases and lost saves are the reviews that sink a new game.
3. **Never overwrite an unreadable save (code, small).** Confirmed again in this pass: when the save cannot be read, the game silently starts a new game at level 1 and overwrites it, and no backup is kept. Keep two save slots, fall back to the previous one and tell the player. About half a day. **Done on 21 December, after this assessment:** see "Safe saves" in `RESULTS-v4.md`.
4. **Add analytics and crash reports before launch (strongly recommended).** The game records events (`track()`), but they stay on the phone: the native bridge has no analytics hook and the Sentry DSN is empty. At launch you would not know day-1 or day-7 retention, where players stop, or what sells, so you could not tune the late game (item 5 in section 6) from evidence. Add a privacy-friendly analytics SDK and the crash DSN, and update the privacy labels to match.
5. **Soft-launch first (strongly recommended).** Release in one or two smaller English-speaking countries for 2–4 weeks, watch retention and purchases, fix, then launch everywhere. The genre's leaders all do this; it protects your store rating from launch-week problems.

Everything else in this report can wait until after launch.

---

## 1. How I assessed it

| Part | How | Covers |
|---|---|---|
| **Hand play** | A fresh save at phone size (390 × 844, touch). I read every screen and dialog; a helper made obvious merges and crate taps while I watched and logged. Seven short sessions, 4 hours apart on the game clock. | Title to level 10, including Biscuit's first fetch and the first wheel spin (screenshots and the log from level 4: `evidence/v5/hand/`) |
| **Bot run H** | The same on-screen bot as run G in v4 (it acts only by taps and drags; waiting is simulated by moving the clock), from a fresh save on this build. | Level 1 to 31, 11 simulated days, 45 sessions (`evidence/v5/run-h/`) |
| **Late-game review** | The level 57 save used in v4: town view and County Line view, civic projects on all streets, county towns, Town Board one-tap collecting, settings. | Levels 35–57 content |
| **QA probes** | The v4 probe, re-run unchanged (`evidence/v5/probe/`): six screen sizes, tap targets, accessibility names, save round trip, a corrupted save, network traffic. Plus tap frame times at 4× CPU slowdown, loudness and the release check. | Section 5 |
| **Test suites** | The project's 15 Playwright suites. | All pass, no page errors |

**Limits:** no real phone; I measured the audio but did not listen to it; levels 31–57 were not replayed (the economy did not change in this round, so run G's late pacing from v4 stands); the bot plays efficiently and does not tap Biscuit.

## 2. What changed since v4, and whether it worked

| v4 item | Status | What I saw |
|---|---|---|
| R4 Biscuit | **Done, works** | Biscuit appears in the second line of the opening scene. After the tutorial he sits at the corner of the street with a dot. On my first tap he "fetched a level 5 pickaxe. Merge it once more for the Hotel." That is exactly the right gift at the right moment. The icon now matches the game. |
| R6 Calmer first day | **Done, works** | Unlock cards before level 14: **11 → 7**. Levels 8 and 9 arrived as short banners. One tip per session: the line under the yard held one tip for a whole session instead of cycling. The first session felt noticeably less busy than in v4. |
| R7 Something to see at 35–57 | **Done, partly solves it** | The civic projects now visibly change the streets (lamps, bulbs, blossom, bunting, statue), and the town view opens on all eight county towns on the hills. Late progress is now *visible*. It is not *faster*: see section 3. |
| R9 One-tap collecting | **Done, works** | Gift, till, achievements and This week collect from the Town Board row; the board stays open with a summary. |
| R11 County town art | **Done** | Each town has its own sky, landmark and five buildings that go from ruin to restored. No placeholders remain. |
| R12 Small fixes | **Done** | "1 coin", rounded rates, achievement counts, Silver Lake seam faded, county town renamed Ashford, free first wheel spin (it was waiting for me when I came back for session 2). |
| R13 Warmer music | **Partly done** | New instruments (fiddle, electric piano, upright bass) and a warm tone stage, at the same loudness as before; Music, Effects and Town sounds sliders. Still synthesized: the report's first choice was recorded tracks. |
| R5 Crossword payoff | **Replaced: crossword removed** at the owner's request | The game is simpler, and one Town Board row shorter. It also lost its most original feature and a daily ritual aimed at adult word-game players (section 4). |
| R1–R3 Release, device test, safe saves | **Not done** (not in this round) | Still the launch blockers. |
| R8 One weekly track, R10 scaled rewards, R14 more motion, R15 content | **Not done** | Achievement coin rewards still do not grow with level. |

## 3. Pacing (bot run H against run G)

Same driver, same rules, fresh saves; run G is the v4 build, run H this build.

| Level | Run G (v4 build) | Run H (this build) |
|---|---|---|
| 10 | day 1 | day 0 |
| 15 | day 2 | day 2 |
| 20 | day 4 | day 4 |
| 24 | day 7 | day 7 |
| 25 | day 7 | day 8 |
| 30 | day 10 | day 10 |
| 31 | day 11 | day 11 |
| 40 | day 25 | not replayed |
| 57 | day 53 | not replayed |

**Reading:** the first 30 levels play the same as before, which was the intent: this round changed what you see, not the economy. Run H took 45 sessions and 16,050 simulated minutes to level 31, with **no game errors**. Its log has 105 notes from the bot itself: its Town Board routine still expects the old two-step collecting, so after each one-tap collect it looked for a page that no longer opens. The rewards were collected; this is the bot's script, not the game.

**What this means for the late game:** from level 30 to 57 a level still takes 1.4–1.8 days of play in run G, and nothing in this round changed that. The new civic art and County Line view mean each project now *looks* like progress, which helps. But a player at level 45 still mostly waits for energy and collects a percent perk at each level. This is the biggest remaining design weakness. It is not a launch blocker: tune it with real retention data (launch item 4), for example a 15–20% XP trim from level 35, or a new yard action near level 35.

## 4. The crossword decision

Removing the crossword was a reasonable product call: it was a second game inside the game, its rules had to be taught, and it did not fit a quick merge session. The cost, stated plainly:

- **Originality.** In v4 the crossword was the first thing I listed as distinctive. Without it, Larkspur's identity rests on the railway systems, the townsfolk, the agent's story and Biscuit. That is still a clear identity, but a more familiar one for the genre. Originality drops from 6 to 5.
- **A daily reason to open the game.** The daily hooks are now the gift, the till, Biscuit's fetch, the night shift and daily tasks. That is enough for the genre, and Biscuit's fetch partly replaces the crossword as a small daily ritual.
- **Store pitch.** The listing no longer has a word-game angle. It now leans on the cozy town, the story and the dog, which is the genre's mainstream pitch.

If you want a distinctive daily feature back later, add something smaller that fits a merge session, such as a daily "Hattie's telegram" puzzle (one riddle, solved by delivering a part), rather than a full crossword.

## 5. Technical QA

| Check | Result |
|---|---|
| Test suites | **15 of 15 pass**, no page errors |
| Screen sizes (320, 375, 390, 430, 820 wide; landscape) | No sideways overflow; the yard fits on every portrait size. Landscape on a phone still does not fit the yard (unchanged; the app is portrait-only) |
| Accessibility | 127 buttons, **0 without a name**; 0 images without alt text; all 42 yard cells labelled; new controls (Biscuit, three sliders) named |
| Save round trip | Exact (level, coins, XP) |
| **Corrupted save** | **Starts a new game at level 1, with no backup kept. Unchanged from v4. Launch item 3.** |
| Network | **No network requests** on a fresh start or a level 57 save |
| Frame times, rapid taps at 4× CPU slowdown | Median 16.7 ms, 95th percentile 16.8 ms (same as before this round) |
| Loudness (60 s, music and effects) | Day −15.5 LUFS, evening −15.6 LUFS (v4: −15.8 / −15.6) |
| Release check (iOS and Android) | **8 to fix** (keys, ad ids, `npm run sync` on both platforms), 2 to check (signing team, Sentry DSN) |

**Minor issues found:**

- On phones 375 px wide or less, the street strip is short and Biscuit's 38 px button covers part of the first building.
- On narrow screens the green READY badge sits over the first letters of the order card titles ("Evening Express", "County order").
- In the first session, before the first tip is chosen, the line under the yard repeats the opening instruction ("Tap a crate to make parts…") until level 4. It is correct but a little stale.

## 6. Scores

Scored as in v4, against commercial games in the same category. A 7 means "competitive with good commercial games"; 9–10 means "category-leading".

| Category | Weight | v4 | **v5** | Why it changed (or did not) |
|---|---|---|---|---|
| First impressions | 4 | 8 | **8** | Biscuit's line in the opening scene adds warmth; the flat band on the title screen is unchanged. |
| Onboarding and tutorials | 4 | 7 | **8** | 7 unlock cards before level 14 instead of 11; one tip a session; crate info on first tap only. The first day felt calm in hand play. |
| Ease of learning | 3 | 8 | **8** | Unchanged. |
| Core gameplay | 8 | 7 | **7** | Unchanged loop. |
| Gameplay depth | 4 | 6 | **6** | Unchanged. |
| Gameplay variety | 4 | 6 | **6** | Biscuit's fetch added, crossword removed. |
| Progression and pacing | 7 | 6 | **6** | Early pacing identical (run H = run G). Late progress is now visible but not faster. |
| Difficulty balancing | 2 | 6 | **6** | Unchanged. |
| Resource and economic balancing | 5 | 6 | **6** | Unchanged; achievement rewards still do not scale. |
| Visual quality | 5 | 7 | **8** | Seam fixed, eight county towns drawn, civic projects drawn large. |
| Artistic direction | 4 | 8 | **8** | Unchanged; the new art matches it. |
| Animation quality | 3 | 6 | **6** | Biscuit bobs and jumps; bulbs twinkle. The yard is still static between taps. |
| UI/UX design | 5 | 7 | **8** | One-tap collecting, steadier message line, clearer level-ups, volume sliders. Still many reward surfaces. |
| Mobile usability | 4 | 7 | **7** | Unchanged; small-screen overlaps noted above. |
| Music and sound design | 3 | 6 | **7** | Three volume sliders; warmer instruments at the same loudness. Still synthesized, and not listened to by me. |
| Atmosphere and immersion | 3 | 7 | **8** | A dog that lives in the town, and streets that change with civic projects. |
| Originality | 4 | 6 | **5** | The crossword was the most distinctive feature. |
| Player engagement | 5 | 7 | **7** | Calmer start, Biscuit; crossword gone. |
| Player retention potential | 6 | 6 | **6** | Biscuit's daily fetch replaces the crossword's daily pull; late pacing unchanged. |
| Replayability | 1 | 3 | **3** | Unchanged; normal for the genre. |
| Content depth | 3 | 8 | **8** | Two crosswords out; drawn county towns and civic art in. |
| Technical stability | 4 | 8 | **8** | Clean again; still the unreadable-save reset and untested native code. |
| Professional polish | 3 | 6 | **8** | The seam, name clash, plurals, placeholders and icon mismatch are fixed. |
| App Store competitiveness | 3 | 5 | **6** | The icon's dog is now in the game; still cannot be uploaded. |
| Commercial potential | 3 | 5 | **5** | Fair monetization; no analytics; the word-game angle is gone. |
| **Overall (weighted)** | **100** | **66** | **69** (68.6) | |
| Personal enjoyment (not weighted) | — | 7 | **7.5** | The first week is better: quieter, with a dog. The late stretch is better to look at, no faster. |

## 7. After launch (in order)

1. **Late-game pace** (from level 35): an XP trim or a new yard action, decided from real retention data.
2. **Recorded music:** two or three short licensed tracks (fiddle, piano, harmonica) for day, evening and morning. The music channel and sliders are ready.
3. **Scaled achievement rewards** (R10): coins that grow with level.
4. **More motion** (R14): idle motion in the yard, birds or the Express in the town view's sky.
5. **Content cadence** (R15): new fair art each season, chapters for the late townsfolk, then a seventh area.
6. **Small-screen layout:** a smaller Biscuit on phones 375 px wide or less; move the READY badge off the card titles.

## 8. Final verdict

The game is better than at v4 in every way the v4 fixes targeted, and no worse anywhere except originality. It looks finished. The first week is as good as the genre gets, and the late game now has something to show, though it is still slow to earn. **It is ready to launch as a game once the release configuration, a real-device test and safe saves are done**, ideally as a soft launch with analytics, so you can tune the late game from real players rather than from a bot.
