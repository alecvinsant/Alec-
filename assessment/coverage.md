# Coverage list

What was tested, how, and what wasn't. H = by hand (I made every tap and drag through a Playwright-driven Chromium window at phone size, deciding each move myself). A = automated player (taps and drags only, simulated clock, sessions and sleep). S = source inspection only. U = untested.

## Tested by hand (H)
- Fresh install, first launch, intro dialogue (read in full), 3-step tutorial, first restore (Water Tower, about minute 3), first train, first request.
- Levels 1-10 played entirely by hand over two simulated days (Mon 7 to Tue 8 Dec 2026, 4 sessions plus a morning), including the first energy-out (level 5), the out-of-energy shop sheet (not purchased), an app reopen after a 3 h 40 min break, overnight sleep and the till cap.
- Front Street completion and the opening of Fairground Row (level 7).
- Systems used by hand: crates and merging, building stages, trains, requests, till, daily gift, lucky wheel, daily tasks and chest, achievements (claimed), workshop crate upgrades, building upgrades, What's next, weekly festival (claimed prizes), shed (rack, take out, buy slots), sell and store, Rosa's market (bought a special order), repairs, Bank building, Winter Lights stall (made and delivered a seasonal part), Blossom Fair and River Regatta stalls (delivered one order each), Harvest Supper stall (viewed), town view and street navigation, county order, Express stage build, settings (Larger text, Line symbols).
- Spot-checks on the automated save at levels 17, 20 (plus a weekly reset), 21, 30, 33, 40, 48, 50 and 58. Each is a real session of my own taps, reported in the playthrough log.
- Weekly reset: device clock moved from Sun 13 Dec 19:10 to Mon 14 Dec 00:05 by hand. Verified the festival reset, new weekly challenges, new town notice, and wheel and task reset.
- Screen sizes: 375×667, 390×844, 430×932 (fresh start and a level 10 save), iPad 820×1180 and 1024×1366 (fresh start), plus the late-game HUD at 390×844 at levels 17, 30 and 40.
- Performance: load, tap latency, merge latency, long tasks and heap at 4× CPU throttle (level 10 save).
- Accessibility settings: Larger text, Line symbols (screenshots), aria-labels on cells (DOM).
- Store assets: listing text, 10 iPhone screenshots, 3 icon options at small sizes, Google Play materials and website, 28 s preview video (frame sheet).

## Tested by automated play (A)
- Levels 10-58, continuous on one save from Tue 8 Dec 2026 to Mon 1 Mar 2027 (including a 39-day idle gap from 12 Jan to 20 Feb caused by a bot bug, which is excluded from adjusted day counts), 4 sessions a day (07:30, 12:30, 18:00, 21:30 ±20 min, 12% chance to skip one), with sleep from about 22:00 to 07:30 and energy waits on the simulated clock. Per-level and per-session data in `automated/`.
- Daily resets (every simulated day), weekly resets (every Monday, 14 Dec 2026 to 1 Mar 2027), Winter Lights (from 18 Dec, naturally), the Evening Express, express routes, civic projects (all 8), county exhibition, and mayor's chests to level 58.
- Blossom Fair (24 Mar 2027), River Regatta (24 Jun 2027) and Harvest Supper (25 Sep 2027): one simulated day each on copies of the level 20 save, with the device date moved by hand. The stall itself was played by hand (above).
- Random yard events: Gold rush, Lucky hour, Peddler, Crows, Fire, Squall and Storm (Batten down), all handled by taps.
- Board management under pressure: sell, store, shed slots, crate rack, Express siding.

## Inspected in source only (S)
- XP curve and unlock schedule, energy regen and tank growth, seasonal date windows, native-bridge configuration (IAP, ads, crash reporting keys), web test-shop behaviour, OS reduced-motion support, audio implementation (WebAudio synthesis, two songs, about 50 effects), title-screen code path.

## Not tested (U)
- **Audio quality:** I had no speakers. Section 7 describes what exists; scored N/A.
- **In-app purchases:** the web build shows test purchases. I didn't buy anything, and the native IAP keys are placeholders.
- **Ads:** only Google's sample units exist in the build. No ad was shown or watched.
- **iCloud and Android backup / restore.**
- **Notifications** (scheduling, wording, opt-in).
- **Haptics** (a Vibration toggle exists).
- **VoiceOver and TalkBack** (aria-labels present; no screen reader used).
- **Real devices:** all play was in Chromium with phone emulation. No Safari/WebKit or Capacitor shell, and no low-end Android hardware.
- **Purchased or ad-boosted play:** all progression was free-to-play with no rewarded ads.
- **Multiple devices and cloud sync conflicts.**
- **Time-based content not fully played:** each seasonal fair was played for one day (Winter Lights for its whole window by the bot, but the bot doesn't serve the stall). No fair's 450-ribbon top prize or exclusive decoration was earned. Weekly express routes were seen as cards (3 legs filled) but not followed for many weeks. Levels past 58 weren't played.
- **The "New game" reset path** after a long save (seen only in source).
