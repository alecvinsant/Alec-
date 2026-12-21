# Larkspur Junction: App Store readiness review

Last updated 2 December 2026, after the native project arrived. The full project is now in this repo: `www/`, `ios/`, `android/`, `tools/` and `store-assets/`. **`START-HERE.md` is the step-by-step guide**; this file records what the code review found and fixed.

## Second playtest round (6 December 2026)

- **Contracts fail less.** One player lost 21 of 54 contracts: the easy job's 2-hour window was shorter than the gap
  between sessions when energy refills 1 every 2 minutes. Windows are now 6 hours (easy), 10 (fair) and 18 (bold).
  Each offer estimates the energy its missing parts cost and compares it with what the player can count on by the
  deadline: energy now, backup energy and about half the refill. If the parts cost more, the offer is marked
  "Tight" in red and Take asks "Take anyway?". The work-order card shows the clock time a contract is due (for
  example "due 11:34pm"), then the minutes left once under an hour, in red. A message and a phone reminder come an
  hour before the deadline.
- **Less yard clutter.** Parcels open by themselves: coins and energy are added at once with a small label, and a
  part parcel just drops its part. Only a parcel from an ad, which can be doubled, still waits for a tap. Energy
  flasks are gone from the yard. Energy won while the tank is full is saved as backup energy, shown as a small
  "+40" beside the counter. It holds up to one full tank and pours into the tank by itself when the tank runs dry
  (or now, from the energy screen). Old saves move every flask into backup energy.
- **Polish.** The Water Tower card no longer shows READY before the walkthrough reaches the Build step. The
  walkthrough hand is measured again whenever the layout settles, so it cannot point at a cell that has moved.
  Long messages in the bottom bar show one or two short sentences and a More link. The festival and contracts
  pills left the top bar (they are rows on the Today sheet, whose dot now also covers a festival prize or new
  contracts), so the two top rows hold eight items instead of ten.
- **What's next.** A Next pill beside the XP bar opens one recommended step with a Go button, picked from the town's
  state: a card that is ready to deliver, a storm to batten down for, a contract due within three hours, rewards
  to collect, a full till, a festival or achievement prize, or else the next building and the parts it needs. Up
  to three more steps sit below it, with the next unlock at the bottom. The pill has a dot when the top step is
  something to collect or deliver.
- **Slower early levels.** Levels 1 and 2 are unchanged. From level 3 each level asks 80% more XP than before,
  easing back to the old curve by level 30: level 10 now takes 3,790 XP in total instead of 2,145, and level 56 takes
  9% more than before.
- **Icon test, ready to run.** The station and locomotive icons are now alternate app icons in the Xcode project
  (`AppIcon-Station`, `AppIcon-Train`, with "Include all app icon assets" on). App Store Connect's Product Page
  Optimization can only test icons that are in the build, so they have to be there. To run it: App Store Connect,
  the app, Product Page Optimization, Create Test, pick both alternate icons as treatments. On Google Play, use a
  Store listing experiment with the 512-pixel versions; no build change is needed there.
- **Checked in a fresh simulated playthrough to level 57.** The first session ends at level 7 (23 minutes) instead of
  level 11; level 11 comes on the second day. 3 of 69 contracts were lost (before: 7 of 45 in the same bot, 21 of 54
  for a real player). No parcels or flasks were left in the yard, there were no page errors, and level 57 came on day
  24 instead of day 20.

## Playtest changes (6 December 2026)

A new-player playthrough to level 57 found four problems. What changed:

- **Unlocks are spread out.** Before, level 1 to 10 took about 33 minutes and about 20 features were open by
  level 12, with two or three on one card at levels 4, 5, 8, 9, 11 and 12. Now no level opens more than one
  feature, and each card is one line (name and a short description) with Show me. Six features open when they first
  matter instead of at a level: lightning rods with the first storm (that storm never strikes a building), vehicles
  after a building's first three upgrades, string lights after the first vehicle, longer and express freight with the
  first such train, and golden parts with the first one found. The progress sheet lists them under "As you play".
  `UNLOCK` is now the single source of every feature's level; the constants and the help text read from it. Saves from
  before keep everything they already had open.
- **The Grand Station wall is gone.** Stage 2 asked for a level 8 tool and a level 8 timber part at about level 10,
  while the second order (the Bandstand) needed fabric that only the Grand Station brings, so both orders were stuck.
  Stage 2 now asks for level 6 parts, and an order whose crate has not arrived yet is no longer shown, so the building
  that brings it has the player's full attention.
- **An endgame.** Express routes start when the train is finished: a new destination every week, three legs on the
  work-order card, prizes and a postcard for the album (twelve in all).
- **The late economy has sinks and a ceiling.** The town museum (level 35, nine exhibits, a level 8 part plus coins
  each, +3% XP per exhibit), Express liveries (40,000 to 250,000 coins), and route legs (12,000 to 40,000 coins).
  Energy won while the tank is full is capped at one full tank (now backup energy; see the second round above). With upgraded crates, county orders (a flat +25) and delivery rewards paid back
  more energy than the parts cost, so a late-game session never ran dry. County energy now pays back 25% of the
  parts' estimated cost (30% with charters), and train, contract and parcel energy tapers from level 30 to half by level 60.

## Where things stand

The project is complete apart from four things only you can do:

1. Create the accounts: Apple Developer, RevenueCat, AdMob and Sentry.
2. Paste four values: the RevenueCat iOS key and the AdMob rewarded unit in `www/native-bridge.js`, the AdMob app id in `ios/App/App/Info.plist`, and optionally the Sentry DSN.
3. Build on a Mac with Xcode 26 or later.
4. Fill in App Store Connect.

`npm run check` lists exactly what is still missing. Today it shows the account values plus `npm run sync`, which runs on the Mac.

## Checked and fine

| Area | Result |
|------|--------|
| Bridge calls | Every call in `native-bridge.js` matches the installed plugin versions: RevenueCat 14.1.2 (method names, error codes `1` cancelled and `20` pending, the listener calling style) and AdMob 8.4.2 (event names, `npa`, content rating). Nothing triggers an App Tracking Transparency prompt. |
| Purchases and ads, tested with mock plugins | A purchase is granted once, even when RevenueCat reports it again. An Ask to Buy approved later arrives once. The shop shows store prices. Starter pack, No ads, Restore purchases and ad rewards all work. |
| Bridge fails to load in the app | No test purchase or test ad is shown, and nothing is given away. |
| iOS project | Its scene setup matches Capacitor 8's own template. iPhone only (`TARGETED_DEVICE_FAMILY = 1`), iOS 16+, iCloud key-value entitlement, `ITSAppUsesNonExemptEncryption = NO`, 50 SKAdNetwork ids. |
| App icon | 1024×1024, no transparency |
| Screenshots | Eight at 1290×2796, which Apple accepts for 6.9" |
| Fonts and safe areas | Fonts are bundled and nothing loads from the internet; `viewport-fit=cover` with safe-area padding. |

## Fixed in this review

All in `www/index.html`, except the last.

1. **Endless free parcels.** A parcel from an ad no longer offers another, and parcel ads count toward the 5-a-day limit. Before, No-ads owners could chain parcels without end.
2. **The Starter pack shrank the shed.** A 20-slot shed dropped to 14 and hid items. Now it adds 2 slots on top, and loading a save never hides shed items.
3. **Test shop in a broken store build.** The free test shop and test ads now appear only in a plain browser, even if the bridge fails to load.
4. **Long-press menu.** Added `-webkit-touch-callout: none`, so long-pressing art no longer pops up iOS "Save image".
5. **Safe areas on pop-ups.** Dialogs, story scenes and bottom sheets now stay clear of the Dynamic Island and the home indicator.
6. **Sound after a phone call.** Sound now resumes; iOS reports this state as `interrupted`.
7. **Leftover code removed.** The Claude-chat account save (`window.claude`) and the old prototype "New in Larkspur" migrations are gone; neither can run in the store app.
8. **Privacy manifest.** `ios/App/App/PrivacyInfo.xcprivacy` now declares the crash data, diagnostics and product interaction that Sentry collects from inside the app. The ad and purchase SDKs declare their own.

## Still to do

- **Everything in `START-HERE.md` Parts 1–5.** Accounts, values, the Mac build, App Store Connect.
- **AdMob `app-ads.txt`.** `START-HERE.md` doesn't mention it. Host the help page on your own domain (for example nursefoundry.com) and put AdMob's `app-ads.txt` at that domain's root. Use the same domain for the store listing's website. Ads still serve without it, but with less demand.
- **App preview video: done.** `store-assets/app-preview/larkspur-preview-886x1920.mp4` was recorded from the current game: 886×1920, 30 fps, 28 s (the limit is 30 s), with a silent stereo track. It shows a merge, the General Store's delivery truck, a stroll down the street, then a tempest: the warning, parts blown away, a lightning strike, and the clean-up and repair. `tools/record-preview.js` re-records it.
- **Screenshots and feature graphic: done.** Ten screenshots for the App Store and eight for Google Play use the new artwork design, in the new order (the town view second). Their captions are set in Rye, the game's title font, and the first reads "Merge parts to / rebuild a town". The plain screens are in `store-assets/screenshots/`. `tools/capture-screens.js` re-captures them, and `tools/recaption-screenshots.py` changes the captions. `google-play-feature-graphic.png` is the new sunset panorama with the game logo.
- **On the first device run**, also check:
  - sound respects the silent switch;
  - the top bar clears the Dynamic Island.

## Layout and store page (6 December 2026)

- **Crate rack.** Late in the game nine crates and Gus's bin took about a quarter of the yard. Crates and the bin now
  rest on a crate rack in the shed without using a slot. Tap a crate and press Rack, or use the shed's "Rack the
  crates no order needs" button; tap one on the rack to bring it back. If an order needs a racked crate's parts, the
  hint line says so.
- **Town panorama.** The town view is no longer a list under the yard's banner. The street now fills the screen, as
  large as the building art allows while staying sharp (up to 470 px tall, about 2.5 times the banner), with
  drifting clouds by day and stars at night in the sky above. Swipe past either end of a street to walk on to the
  next one; dots show which street you are on. The summary and townsfolk sit in a drawer that peeks up from the
  bottom, and pulls up for the full building list.
- **Store screenshots, remade.** Nine App Store slides and eight for Google Play, all with the new top bar. Slide 1
  is a big before-and-after of Front Street drawn from the game's own art, with no phone. The phone slides use a
  bigger phone (the game shows at about 2.6 times instead of 2.4) that runs off the bottom of the slide. Menus and
  lists drop from five slides to two; the album and festival slides are gone, and the Evening Express and the
  panorama are in. `tools/capture-screens.js` now runs from the file (no server needed) and also captures the art
  scenes; the new `tools/make-store-slides.js` builds both sets.
- **Preview video, recut.** It opens on the title art and Tap to play, then the Hotel and the Clock Tower come back
  to life on Front Street (finishing the street), then merges, the panorama, a delivery van, and only three seconds
  of storm warning, ending on the title logo. 28 s, 886×1920, as before.
- **Icon test.** Two alternatives to the dog, cut from the title art: the station and the locomotive, in
  `store-assets/icon-tests/`. The locomotive reads best at home-screen size.

## Dragging and the late-game economy (6 December 2026)

- **Moving parts is drag-only.** Tapping a part and then an empty square no longer moves it; tapping a twin no
  longer merges. Parts move and merge only by dragging. (Keyboard players can still pick a part with Enter and drop
  it with Enter on another square.)
- **Merges land more reliably.** A drop now goes to the nearest square to where your finger is aiming, slightly
  above the touch point, so the finger does not hide the target. A matching part within reach wins over an empty
  square, and a drop on a grid line or slightly off the board still counts. The board keeps the pointer for the whole
  drag, so a quick flick no longer gets lost.
- **Coins no longer pile up late.** A no-purchase bot reached level 56 with over a million coins. It bought no
  coins: about 40% came from selling spare parts (the level-scaled sell price from the last round), and the rest
  from the town till and county orders after every coin sink was used up near level 48. Changes:
  - Selling is flat again: parts up to level 4 sell for their level, then 7, 12, 20 and 35 (golden parts triple).
  - The level 48 till bonus is 10% (was 25%). The bank holds 4 to 12 hours (was 6 to 16) and its interest tops out
    at 30% (was 50%).
  - County orders pay less (the charter adds 30%, the dining car 20%).
  - Big purchases cost much more: golden buildings 20,000 to 52,000 coins each (was 1,250 to 3,250; about 1.4 million for all forty), Evening
    Express stages about 3,300 to 23,000, street decorations 2,000 to 12,000, bank upgrades up to 20,000 and 30,000.
  These late purchases are now goals that take real saving, or a coin pack, to reach. Re-run with the same bot:
  levels 1 to 40 play as before (coins stay between 500 and 3,500), the bot has 62,500 coins at level 50 and
  391,000 at level 56 (it never buys golden buildings or decorations), against about 1.6 million still to spend on
  golden buildings and the express. At the late income of about 60,000 coins a day, finishing everything takes a
  free player about four more weeks; a $9.99 wagon (47,550 coins at level 50) buys one or two golden buildings.

## Second round of playthrough fixes (6 December 2026)

- **Top-level parts are worth keeping, or worth selling.** Tapping a level 6, 7 or 8 part now says which building or
  express car still needs one ("Needed later by Fair Gate"), or that nothing left to build needs it. Parts from level
  5 up sell for half the energy that went into them, and the price grows with level like other rewards: a level 8
  part sold for 8 coins and now sells for 70 at level 10 and 330 at level 30 (golden parts triple). Parts up to level
  4 still sell for their level.
- **First launch at night.** A new player's first session (until the tutorial is done or skipped) now stays in
  daylight, whatever the clock says. The night scene is also lighter for everyone: the street tint and the building
  dimming are both eased, so restored buildings read clearly with their lamps lit.
- **Tutorial merges.** Steps 2 and 3 now point at a pair that works toward the missing part (the two bolts), never at
  parts the Water Tower itself needs.
- **Golden touch** counts golden parts found, not every merge of one. A golden bolt merged to level 8 counts once.
- **Quick hands** paid 990 coins over its four tiers, often by level 5. The tiers are now combos of 6, 12, 20 and 30,
  paying 250 coins in all. In simulated play coins at level 4 drop from about 1,080 to about 330.
- **A quieter top bar.** The Tasks chip is gone, and the collection album moved into the menu, so the top bar holds
  energy, coins, shed, Today and the menu. Today now has two tabs: Today (seasonal event, town notice, wheel, daily
  gift) and Tasks (daily tasks with their count, and weekly challenges). The gift button opens whichever tab has
  something to collect.

## After the town, and rewards that grow (6 December 2026)

A playthrough to level 30 found two gaps: the main goal ran out at level 25, when the last building was restored, and
rewards stayed the same size while costs kept climbing (a 20-coin daily gift at level 30, a $0.99 pouch of 300 coins
against stages costing thousands).

**The Evening Express.** Once all forty buildings stand (level 25 or later), Hattie's scene opens a new project: a
train of eight cars, three stages each, built from a work-order card above the yard like any other order. Cars open
at levels 25 to 46, every three levels. Each stage needs level 6 to 8 parts and coins, and gives experience. Each
finished car has a short scene and a lasting perk: freight pays 25% more, the till 10% more, requests 25% more, the
shed four more slots, county orders 25% more, the energy tank 10 more, lucky merges one point likelier. The last car
makes the Evening Express run every evening from 5:15: meet it for coins that grow with the till, 40 energy and a
parcel. It has a menu button, a sheet showing the whole train, rows in How to play and in Earn and grow, and three
new level-card unlocks. Tested with the playtest bot from a new town to level 56 (cars arrive at a steady pace, one
about every three levels) and by building the last stage directly to check the finale scene and the first evening
run. No errors.

**Rewards that grow.** Daily gifts, the weekly festival, the grand festival, seasonal prizes, the Starter pack, the
Welcome bundle and the three coin packs now grow with level from level 9: ×1.7 at 15, ×2.7 at 20, ×5.1 at 30 and
×11.9 at 50. Energy rewards in packs grow with the tank, and prize parts get one level better at 20 and at 35. The
shop says so under Coins. In App Store Connect, pack descriptions no longer name a number of coins (START-HERE.md,
Part 3).

## Review and polish (5 December 2026)

**Energy and coins: the sweet spot.** Before, a player first ran dry around level 8 (about 19 minutes in), but cheap coin-bought energy covered it, and the real wall came at level 11 (about 42 minutes). Now the level-up gift starts smaller and grows: 18 energy at level 2, 26 at level 10, then 2 more per level up to 40 at level 17 (`lvGift`). An efficient player now runs truly dry at level 9–10, about 30 minutes in; most real players will get there at 35–45 minutes. The one-time Welcome bundle now appears from level 8 (`WELCOME_LV`, was 10), so it is on offer right when energy runs out. Coins stay tight (about 150–600) through levels 6–11, so the shop's coin packs matter too. Ads (20 energy each) still give free players a way through.

**Fixes.**
- The town till, the town view and the earnings lines now all show the same rate. Before, some lines left out Tomás's story bonus and the Open Till rule.
- Pip's peddler sold 30 energy for 45 coins, dearer than the shop. He now sells 40 for 35, and his note says what the shop charges.
- Hattie's hello line said "the 4:15"; her story says the 5:15.
- A help sentence was broken ("bonus coins. and from level 20").
- The General Store tip no longer shows before the store opens.
- Selecting a part now clears the old message in the info bar.
- The storm banner, the storm warning and the storm report were cut off in the info bar. All three are shorter and now fit.
- The Today screen's town notice wrapped "h." onto a line by itself. The next-notice time now has its own line.
- The shed count and the "/100" on the energy counter now hide only below 360 px wide, so the iPhone SE shows them.
- The shop's "Free" heading is now "No money needed", since it holds ads and gifts.

**Instructions.** How to play is now grouped into short sections: the basics, where parts come from, every day, grow your town, challenges. The picture guide has eight cards. Merge now explains the 8 levels, Earn coins covers the till, and two new cards cover a full yard (Shed, Sell, Tidy) and growing the town (level, Daily, Menu).

**Store images and video.** All ten plain screens were captured again from the updated game and framed into both store sets. Slide 2's caption is now "Watch your town / come back to life", which matches what it shows. The preview video was recorded again, so its storm text matches the game.

**Sharper backgrounds.** The five street scenes and the title background were upscaled with Real-ESRGAN (its anime model, made for illustrated art) from the originals. The scenes are now 3200×760 (were 1600×380, in only 128 colours, with stair-stepped edges), with clean outlines and no colour banding. The title background is now 1536×2304 (was 1024×1536). The new files are smaller than the first attempt, about 2.2 MB in total. The store screenshots and preview video were made again with the new art. A storm that blows away more than two parts now gives the count, so its report fits the info bar.

**Docs.** Achievement counts (eighteen), energy-gift numbers, screenshot counts and the video length now match the game across the store listing, help page, website and these notes.


`tools/playtest.js` played 12 hours of real time from a fresh install, spending coins on energy, crates and upgrades the way a player would. There were no errors, no stuck states and no dead ends.

| Played | Level | Buildings restored | Real time, waits included |
|---|---|---|---|
| 16 min | 8 | 5 | 16 min |
| 50 min | 12 | 7 | 50 min |
| 76 min | 14 | 12 | about 6 h |
| 87 min | 15 | 14 | about 11 h |

The first hour plays without a break. From level 12 the usual merge-game rhythm sets in: about 10 minutes of play each time energy refills. Leave the numbers as they are until TestFlight players say otherwise. `lvGift` and `REGEN` in `www/index.html` are the two dials.

Changed after the playtest:
- **First launch.** The picture guide (now eight cards) no longer opens before the first tap. A new player taps 4 times (title and story) before touching a crate, instead of 11. The guide now opens when the tutorial ends, at "Trains and townsfolk" (the first four cards were just taught by doing), or from the start if the tutorial was skipped.
- **Undo for selling.** After a sale, the info bar shows Undo while the sale message is up. One mis-tap can no longer lose a golden part.

## New features (3 December 2026)

- **Tidy.** A Tidy button in the info bar, whenever nothing is selected after the tutorial. It sorts the yard: crates first, then Gus's bin, then each line from its highest part down (golden first), then parcels and flasks. Parts glide to their new spots, and a still yard says "already tidy".
- **Seasonal events**, from level 5, by the device's calendar:

  | Event | Dates | Host | Favoured lines |
  |---|---|---|---|
  | Blossom Fair | 20 Mar – 10 Apr | Rosa | garden, fabric, timber |
  | River Regatta | 21 Jun – 12 Jul | Ida | river, fabric, lights |
  | Harvest Supper | 22 Sep – 13 Oct | Pearl | kitchen, farm, garden |
  | Winter Lights | 18 Dec – 8 Jan | Hattie | lights, fabric, timber |

  - **The stall.** Three orders a day, each paying ribbons and coins. The parts it wants get gold borders in the yard. After all three are filled, an ad (or No ads) brings three more, once a day; these count toward the daily ad limit.
  - **Prizes.** Eight, at 20 to 450 ribbons, ending with 300 coins and a golden level 6 part. Prizes reached but not collected are given when the event ends.
  - **In town.** Seasonal bunting goes up on every street, and the start is announced with a card.
  - **New achievement:** Fair champion.
  - **Between events,** the Today sheet names the next one.
  - **The code** is the block "seasonal events" in `www/index.html` (`FAIRS`, `FAIR_AT`, `FAIR_PRIZE`).
- **Docs updated:** the in-game How to play, `SUPPORT.md`, the help page (`store-assets/website/index.html`), `START-HERE.md`, and both store descriptions (under 4,000 characters).

- **Ninth App Store screenshot:** `9-winter-lights.png` shows the Winter Lights stall, captioned "Light up the town / for Winter Lights" in Rye, on slide 4's frame. It is App Store only, because Google Play takes eight phone screenshots. Re-make it with `tools/capture-screens.js … 9-winter-lights`, `tools/swap-screen.py` and `tools/recaption-screenshots.py`.
