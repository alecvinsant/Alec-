# Larkspur Junction: getting it onto the App Store

This folder is the finished game as a Capacitor app project. The iPhone project is in `ios/`, the Android project
in `android/`, and the game itself in `www/`. Everything that can be done without your own accounts is done. What
is left belongs to your Apple, RevenueCat and Google accounts, so only you can do it.

Run `npm run check` at any time. It lists anything still missing and ends with "Ready to upload." when nothing is.

The project comes as two zips that unpack into the same `lj` folder: the code (everything needed to build) and the
store images (screenshots, feature graphic and icon, used only in App Store Connect and Google Play). To keep the
code zip small, it leaves out the copies of the game inside the iPhone and Android projects. Run `npm install`, then
`npm run sync`, and they are put back.

## The short list (only you can do these)

1. Join the Apple Developer Program and sign the Paid Apps Agreement (Part 1).
2. Create the app and its six purchases in App Store Connect, RevenueCat and AdMob (Part 2).
3. Paste four values into the project: the RevenueCat key, the AdMob ad unit, the AdMob app id, and (optional)
   the Sentry address for crash reports. Then `npm run sync` and `npm run check` (Part 3).
4. Build on a Mac with Xcode, try it on your iPhone, and upload (Part 4).
5. Make the help and privacy page public, fill in the store questions with the answers below, and submit (Part 5).

## What is finished

- The game: five streets, forty buildings, nine townsfolk with stories, festivals, daily tasks, weekly challenges,
  eighteen achievements, the town view, day and night, seasons, music and sound.
- **50 levels**, with at most one new feature per level: building upgrades (4), the lucky wheel (5), town events
  (11), contracts (13), storms (16), fires (20), the town museum (35), golden buildings (38), the grand festival (42)
  and the mayor at 50. Every unlock arrives as a one-line card with a Show me button. A few features open when they
  first matter instead: lightning rods with the first storm (which never strikes a building), vehicles once a
  building has its first three upgrades, string lights with the first vehicle, longer and express freight with the
  first such train, golden parts with the first one found, and Express routes when the train is finished. The level
  table (`UNLOCK` in `www/index.html`) is the one place that sets every feature's level. Levels 1 and 2 come quickly;
  from level 3 each level asks 80% more XP than the first release did, easing back to the old curve by level 30, so
  each unlock has time to sink in.
- **What's next**: the Next pill beside the XP bar opens one recommended step (a card ready to deliver, a storm, a
  contract due soon, rewards to collect, or the next building and the parts it needs) with a Go button.
- **The Evening Express**, the long goal after the town. Once all forty buildings stand (level 25 or later), the
  town builds a train of its own: eight cars, three stages each, on a work-order card above the yard. The cars open
  at levels 25, 28, 31, 34, 37, 40, 43 and 46, and each finished car gives a lasting perk (freight pays more, the till
  earns more, a bigger shed, a bigger energy tank and so on). The finished train pulls in every evening from 5:15
  with coins that grow with the till, 40 energy and a parcel. Each car has its own short scene with the townsfolk.
- **Express routes**, the endgame. Once the train is finished it runs a route to a new town every week: three legs
  on a work-order card, each wanting level 6 to 8 parts and coins: 8,000, 15,000 and 24,000 for the three legs, or
  one, one and two-thirds and two and two-thirds days of the town till's takings if that is more (about 30,000 to
  86,000 for a fully upgraded town, up to 129,000 with every building gilded).
  Finishing a route gives XP, 60 energy, two parcels, a golden level 7 part and a postcard for the album (twelve in
  all; after that the routes go round again for their prizes).
- **Coin sinks for the late game**: the town museum (level 35) takes a level 8 part of each line plus coins for each
  exhibit, from 45,000 to 450,000 at level 35 and 67,000 to 670,000 at level 57 (the price grows with the level),
  and each open exhibit adds 3% to all XP. Express liveries repaint the whole train for
  40,000 to 250,000 coins (gold leaf is free with all twelve postcards).
- **Rewards that grow with you.** From level 9, daily gifts, festival and seasonal prizes, and coin packs pay more
  at every level: about 1.7 times as much at level 15, 2.7 times at 20, 5 times at 30 and 12 times at 50. Energy
  rewards in packs grow with the tank, and prize parts get one level better at 20 and again at 35.
- **Energy** that runs out: the tank holds 100 at level 1 and grows by 2 at every level, to 198 at level 50. A new
  level gives a small energy gift (18 at level 2, rising to 40 by level 17) instead of a full refill. In simulated
  play, an efficient player first runs truly dry around level 9 to 10, about 30 minutes in (a typical player a
  little later), just as the Welcome bundle is offered. Energy won while the tank is full is saved as backup energy
  (the small number beside the counter), which holds at most one full tank and pours in by itself when the tank runs
  dry; anything beyond that is lost, so saved energy cannot pile up late.
  Late in the game, energy from county orders pays back only part of what their parts cost, and energy from trains,
  contracts and parcels tapers from level 30 to half by level 60, so energy stays a limit after the crates are upgraded.
- **Risk and reward without betting**: contracts (pay a deposit, deliver within 6, 10 or 18 hours, earn a big
  reward, or lose the deposit; an offer whose parts cost more energy than the player can count on is marked Tight), and town events during play: gold rushes, lucky spells, a peddler, lost freight, crows,
  storms and fires. Damaged buildings earn nothing until a repair order is filled. Nothing ever takes away a level
  or a restored building. The lucky wheel is a free spin with nothing staked, so none of this is gambling.
- **Seasonal events** on the real calendar, from level 9: Blossom Fair (March 20 to April 10), River Regatta
  (June 21 to July 12), Harvest Supper (September 22 to October 13) and Winter Lights (December 18 to January 8).
  Each has a host, a stall with three orders a day, ribbons toward eight prizes ending in a golden part, and
  seasonal bunting on every street. Prizes reached but not collected are given when the event ends.
- **Tidy**: one tap sorts the yard into crates first, then each line from its highest part down.
- **Parcels show what is inside** on a tag (coins, energy or the exact part).
- **A picture guide** to how to play: eight animated cards when the tutorial ends, and from How to
  play in the menu. During the tutorial a hand shows what to tap and what to drag.
- The title screen waits for "Tap to play". **New game** in the menu starts the whole game again from the very
  beginning (title screen, opening story, tutorial), and removes the old town's iCloud copy. Settings and anything
  bought with money stay.
- App icon and launch screen for both stores. Portrait only. iPhone only, so only iPhone screenshots are needed
  (like every iPhone app, it also runs on an iPad in an iPhone-sized window). Needs iOS 16 or later.
- **About and privacy** in the game's menu: help, the contact address, the full privacy policy and credits.
  Apple requires the privacy policy to be reachable inside the app.
- The **help and privacy web page** for the store listing: `store-assets/website/index.html`, also published in
  your Claude artifacts as "Larkspur Junction help". Its words come from `SUPPORT.md` and `PRIVACY-POLICY.md`.
- **Purchases** through RevenueCat. Every purchase is given out exactly once, even when the app closes mid-purchase,
  a parent approves an Ask to Buy request later, or the connection drops. The player is told when the store or an
  ad is not available. Restore purchases is at the bottom of the shop.
- **Safety switches.** Until the RevenueCat key is in, the shop in the app says purchases are not available and
  never hands anything out free. While Google's sample ad ids are in place, only Google's test ads are requested.
- **Rewarded ads** through AdMob, only when the player chooses one. Google's consent form runs where the law needs
  one (EU, UK, Switzerland), and the menu gets an "Ad privacy choices" button where required. Non-personalised ads
  only, so the game never asks to track anyone. Ads are limited to PG content (`maxAdRating` in
  `www/native-bridge.js`).
- **Saving** on the device, plus an iCloud copy of the town on iPhone (and Android's own backup on Android), so a
  reinstall or a new phone gets the town back. A brand-new town can never replace a real one: if iCloud holds a town
  that is further along, a brand-new town is swapped for it straight away; otherwise the player is asked, once.
- **Crash reports** through Sentry once its address is pasted in. A report holds the error, the phone model, the
  system version and the town's level, never anything that identifies the player, and the menu has a switch to
  turn reports off. Crashes of the app itself also appear, with no setup, in Xcode (Window > Organizer > Crashes)
  and Play Console (Android vitals). On Android, if the system stops the game's page in the background to free
  memory, the game reloads from its save instead of the app closing.
- Apple's privacy manifest (`ios/App/App/PrivacyInfo.xcprivacy`), Google's SKAdNetwork ids in `Info.plist`, the
  iCloud entitlement (`ios/App/App/App.entitlements`), and "uses no non-exempt encryption" in `Info.plist`, so
  App Store Connect does not ask about export compliance on each upload.
- Optional reminders (only after the player says yes, never between 9:30 pm and 8:30 am), vibration, and the
  Android back button.
- Store text, the icon (plus two test alternatives in `icon-tests/`), a 28-second preview video and nine captioned screenshots for the App Store and eight for Google Play in `store-assets/`:
  `app-store-screenshots/` (1290 x 2796) and `google-play-screenshots/` (1080 x 1920), plus the Google Play feature
  graphic.

What has not been done, because it needs a Mac and your accounts: the project has never been opened in Xcode,
built, signed or run on a phone. Expect a developer to need an hour or two of small fixes the first time it is
built. That is normal for any app.

---

## Part 1. Accounts

1. **Apple Developer Program.** Enrol at developer.apple.com, $99 a year. Approval can take a few days. Enrolling
   as an organisation (it needs a D-U-N-S number, free from Apple's lookup page) shows your business as the seller
   instead of your own name, and keeps your home address off the EU store page (Part 5).
2. **Apple Small Business Program.** Enrol once the account is active. It cuts Apple's commission from 30% to 15%.
3. **Paid Apps Agreement.** In App Store Connect, open **Business**, sign the Paid Apps Agreement, and add your tax
   and bank details. Until it shows as active, in-app purchases do not load at all, not even for testing.
4. **RevenueCat.** A free account at revenuecat.com. It handles purchases for both stores and costs nothing until
   purchases pass $2,500 in a month (then 1%).
5. **AdMob.** An account at admob.google.com for the rewarded ads, with your payment details.
6. **Sentry** (crash reports, optional but worth it). A free account at sentry.io (the free Developer plan covers
   5,000 errors a month) and a project of the type **Browser JavaScript**, because the reports come from the game's
   page. In the project's **Security & Privacy** settings, turn on **Prevent Storing of IP Addresses**, as the
   privacy policy says.

## Part 2. Set up the app in the stores

1. The **bundle id** is `com.larkspurjunction.game`. It can never change after the first upload. To use a different
   one, change it before creating the app: in `capacitor.config.ts`, the two `PRODUCT_BUNDLE_IDENTIFIER` lines in
   `ios/App/App.xcodeproj/project.pbxproj`, and for Android `applicationId` and `namespace` in
   `android/app/build.gradle` plus `strings.xml`.
2. In **App Store Connect**, create the app: name **Larkspur Junction**, primary language English (U.S.), the bundle
   id above, SKU `larkspur-junction`, full access.
3. Under the app's **In-App Purchases**, create these six, with exactly these product ids:

   | Product id | Type | Price | Display name | Description |
   | --- | --- | --- | --- | --- |
   | `starter` | Consumable | $1.99 | Starter pack | Coins, energy and 2 shed slots. Grows with your level. |
   | `welcome` | Consumable | $2.99 | Welcome bundle | Coins, energy and a level 6 part. Grows with your level. |
   | `coins1` | Consumable | $0.99 | Pouch of coins | A pouch of coins. Grows with your level. |
   | `coins2` | Consumable | $4.99 | Chest of coins | A chest of coins. Grows with your level. |
   | `coins3` | Consumable | $9.99 | Wagon of coins | A wagon of coins. Grows with your level. |

   The descriptions do not name a number of coins, because the packs grow: the game shows the exact amount for the
   player's level in the shop before they buy.
   | `noads` | Non-Consumable | $3.99 | No more ads | Ad rewards at once, with no videos |

   The Starter pack is a consumable that the game offers only once. What lasts from it, the two shed slots, is part
   of the saved town, which iCloud brings back. For each product's **review screenshot**, use a screenshot of the
   game's shop (take one on your iPhone in Part 4). Leave availability at all countries and let Apple set the
   prices in other currencies.
4. In **RevenueCat**, create a project, add the iOS app with the bundle id, connect it to App Store Connect (with an
   In-App Purchase key, as RevenueCat's setup screen shows), and import the six products. Check that `noads` is the
   only non-consumable. Copy the public iOS API key (it starts with `appl_`).
5. In **AdMob**, add the iOS app (choose "not listed yet" until it is in the store) and create one **Rewarded** ad
   unit. Note the app id (it contains a `~`) and the ad unit id (it contains a `/`). Then, under **Privacy &
   messaging**, create a **European regulations** (GDPR) message for the app. Without it, Google's consent form has
   nothing to show and players in Europe get no ads. Do **not** create an "IDFA explainer" (App Tracking
   Transparency) message: the game shows non-personalised ads only, so it never asks to track anyone. If you ever
   add one, the app also needs an `NSUserTrackingUsageDescription` line in `Info.plist`, or it will crash when the
   message appears.

## Part 3. Paste your values

In `www/native-bridge.js`, the SETTINGS block at the top:

- `revenueCatKeyIOS`: the RevenueCat public iOS key (`appl_...`).
- `rewardedUnitIOS`: your AdMob rewarded ad unit id.
- `sentryDsn`: the Sentry DSN, from Sentry > Settings > Client Keys (optional; without it no reports are sent).
- Leave `testAds` as `false`. Test ads switch on by themselves only while Google's sample ids are in place.

In `ios/App/App/Info.plist`, replace the value under `GADApplicationIdentifier` with your AdMob **app** id.

Then run `npm run sync` and `npm run check`.

## Part 4. Build and try it (on a Mac with Xcode 26 or later)

Since April 28, 2026, App Store Connect only accepts apps built with Xcode 26 or later.

```
npm install
npm run ios
```

`npm run ios` copies Capacitor's page runtime into `www/vendor/`, syncs the project and opens Xcode. Use it instead
of plain `npx cap sync`. After any change in `www/`, run `npm run sync` again.

In Xcode:

1. Select the **App** target, then **Signing & Capabilities**, and choose your Team.
2. Add the **In-App Purchase** capability. Check that **iCloud** is listed with **Key-value storage** ticked. The
   project already asks for it (in `App/App.entitlements`), and Xcode turns it on for your app id when it signs. If
   Xcode shows a signing error about iCloud, remove the iCloud capability and add it again with Key-value storage
   ticked.
3. Plug in your iPhone, press Run, and play. Check that:
   - the title screen waits for "Tap to play", and the story and tutorial follow;
   - the shop shows real prices, and a test purchase works with a sandbox tester (create one in App Store Connect
     under Users and Access > Sandbox; on the iPhone, sign in to it when the purchase sheet asks, or under
     Settings > Developer > Sandbox Apple Account);
   - an ad plays when you choose "20 energy" in the shop;
   - **New game** in the menu starts again from the title screen;
   - a late approval works: turn on Ask to Buy for the sandbox account in App Store Connect, buy coins, approve,
     and the coins arrive in the game with a message;
   - reminders work: run out of energy once, say yes when the game offers reminders, allow notifications, leave the
     app, and a reminder arrives when the energy is full (or the next morning, if that falls at night);
   - the iCloud save works: with the phone signed in to iCloud, play to level 3, delete the app, run it again from
     Xcode, and within a few seconds "Welcome back. Your town was brought back from iCloud." appears.
4. Take a screenshot of the shop for the purchases' review screenshots.
5. Choose **Any iOS Device**, then **Product > Archive**, then in the Organizer **Distribute App > App Store Connect
   > Upload**. Raise the build number (App target > General > Build) for every new upload.

No Mac? A cloud build service such as Codemagic or Ionic Appflow can build and upload this project from a code
repository, or a freelance Capacitor developer can do Part 4 in an afternoon.

## Part 5. Fill in the store and submit

**Help and privacy page.** Open "Larkspur Junction help" in your Claude artifacts, share it publicly, and copy its
public link. (Or put `store-assets/website/index.html` on any website you own, such as nursefoundry.com.)

- **Support URL**: that link.
- **Privacy Policy URL**: the same link with `#privacy` at the end.
- **Marketing URL**: leave empty.

**Text and images.** Paste the text from `store-assets/store-listing.md`. Upload the ten images in
`store-assets/app-store-screenshots/` in numbered order. Copyright: `2026 Alec Vinsant`. Primary category: Games,
with the subcategories Puzzle and Casual.

**App Privacy.** Answer "Yes, we collect data from this app", then:

| Data type | Purposes | Linked to the user | Used for tracking |
| --- | --- | --- | --- |
| Purchases > Purchase History | App Functionality, Analytics | No | No |
| Location > Coarse Location | Third-Party Advertising, Analytics | No | No |
| Identifiers > Device ID | Third-Party Advertising, Analytics | No | No |
| Usage Data > Product Interaction | Third-Party Advertising, Analytics | No | No |
| Usage Data > Advertising Data | Third-Party Advertising, Analytics | No | No |
| Diagnostics > Crash Data | App Functionality, Analytics | No | No |
| Diagnostics > Performance Data | Third-Party Advertising, Analytics | No | No |
| Diagnostics > Other Diagnostic Data | App Functionality, Analytics | No | No |

Purchase history comes from RevenueCat, which only ever sees an anonymous id. Location (from the IP address), the
device id, usage and performance data come from Google's ad SDK. Crash data comes from Sentry and Google. The iCloud
copy of the town is not data you collect, because it goes to the player's own iCloud, which you cannot open. Answer
No to tracking: the game never asks for tracking permission and shows non-personalised ads only. The SDK rows
follow what Google and RevenueCat publish today. Before you submit, right-click the archive in Xcode's Organizer
and choose **Generate Privacy Report**; if it shows anything different for an SDK, use what the report says.

**Age rating** (App Information > Age Rating):

- Every content question (violence of any kind, weapons, horror and fear, sexual content, mature or suggestive
  themes, profanity or crude humour, alcohol, tobacco or drugs, medical or treatment information, health or
  wellness topics): None.
- Simulated gambling and contests: None. Gambling: No. (The lucky wheel is free, with nothing staked, and a
  contract deposit is lost only by missing a deadline, so neither is betting.)
- **Loot boxes: Yes.** The salvage crates in Rosa's market give three random parts for coins, and coins can be
  bought, so they count. The game shows the odds before each purchase, as Apple requires.
- Unrestricted web access, user-generated content, messaging and chat, social media, shared location, dating and
  relationships, parental controls, age assurance: No.
- Advertising: Yes (and in-app purchases: Yes, if it is asked).
- Made for Kids: No.

The result should be **9+**, the rating Apple gives for loot boxes. Australia also shows an extra regional rating
for games with paid loot boxes.

**Content rights.** Answer Yes, the app contains third-party content (the ads and the two open-licence fonts), and
Yes, you have the rights to it. All the art and music is the game's own.

**EU trader status.** Because the game sells purchases, you count as a trader under the EU Digital Services Act. In
App Store Connect, open Business > Agreements > Compliance and complete Digital Services Act. Apple shows the address,
phone number and email you enter there on the EU store page. Without it, the game is not available in the EU.

**Pricing and Availability.** Price: Free. All countries. Under "iPhone and iPad Apps on Apple Silicon Macs", leave
the game off Macs unless you have tried it on one.

**In-app purchases.** Attach all six to the version before you submit (the "In-App Purchases" section of the
version page).

**App Review Information.** Sign-in required: No. Contact: your name, phone and email. Notes:

> No account or login is needed. The game opens with a title screen: tap "Tap to play", watch the short story, and
> follow the tutorial (or tap Skip on the tutorial bubble). The shop opens from the coin or energy counter at the
> top of the screen. The Starter pack, the coin packs and No more ads are listed there, with Restore purchases at the bottom. The Welcome bundle is a one-time offer: it appears for 24 hours, in the shop and on the "Out of energy" screen, the first time a player who has bought nothing runs out of energy at level 8 or above. Ads are
> optional rewarded videos only: in the shop, "20 energy" plays one. Everything bought with coins is part of the
> saved town, which is kept on the device and in the player's iCloud (key-value storage), so it comes back on a
> reinstall or a new device. "No more ads" is a non-consumable and is restored with Restore purchases. The salvage
> crates show their odds before purchase. The privacy policy is in the menu under About and privacy.

Start with **TestFlight** so a few friends can play before the public launch, then submit the version for review.

## Android

The Android project is set up the same way and has not been built either.

- Values: `revenueCatKeyAndroid` (it starts with `goog_`) and `rewardedUnitAndroid` in `www/native-bridge.js`, and
  the AdMob app id in `android/app/src/main/AndroidManifest.xml`. `node tools/check-release.js android` checks them.
- Build: `npm run android`, then a signed app bundle in Android Studio.
- Products in Play Console: the same six ids and prices, as one-time in-app products. In RevenueCat, check that
  `starter`, `welcome` and `coins1` to `coins3` are consumable, so they can be bought more than once, and that `noads` is not.
- Listing: the Google Play section of `store-assets/store-listing.md`, the screenshots in
  `store-assets/google-play-screenshots/`, and `store-assets/google-play-feature-graphic.png`. Use the same help page
  link as the privacy policy.
- **Data safety form**: data is collected and shared, encrypted in transit, and players can ask for deletion by
  email. Approximate location, app interactions, crash logs, diagnostics, and device or other ids: collected and
  shared with Google by its ad SDK, for advertising or marketing, analytics, and fraud prevention, security and
  compliance. Crash logs and diagnostics are also collected by Sentry, for app functionality and analytics.
  Purchase history: collected, for app functionality, not shared.
- **Target audience**: 13 and over, matching the privacy policy. Including under-13s would bring in Google's
  Families rules for ads.
- **Content rating** (IARC questionnaire): no violence, no gambling, no user interaction; it does have in-app
  purchases and random items bought with game currency.
- Reminders use inexact alarms, so the app does not ask for Android's "Alarms and reminders" permission. Android 13
  and later show the normal notification prompt when the player taps "Yes, remind me".
- If your Google Play account is a personal account made after November 13, 2023, Google first requires a closed
  test with at least 12 testers who stay opted in for 14 days in a row before the app can go public. An
  organisation account is exempt. Plan for those two weeks.

## Prices, and why

| Product | Price | What it gives | Coins per dollar |
| --- | --- | --- | --- |
| Pouch of coins | $0.99 | 300 coins at levels 1 to 8 | 303 |
| Chest of coins | $4.99 | 1,800 coins at levels 1 to 8 | 361 (20% more) |
| Wagon of coins | $9.99 | 4,000 coins at levels 1 to 8 | 400 (33% more) |
| Starter pack | $1.99, once | 500 coins, 100 energy, 2 shed slots at levels 1 to 8 | the best value, once |
| Welcome bundle | $2.99, once, for 24 hours | 1,200 coins, 150 energy, a level 6 part at levels 1 to 8 | 401, plus the energy and part |
| No more ads | $3.99, once | every ad reward at once, no videos | |

From level 9 the coin packs grow with the player, so a dollar buys about the same share of a level's costs all the
way up. Energy in the Starter pack and the Welcome bundle grows with the energy tank.

| Level | Pouch | Chest | Wagon | Starter pack coins |
| --- | --- | --- | --- | --- |
| 1 to 8 | 300 | 1,800 | 4,000 | 500 |
| 20 | 800 | 4,800 | 10,650 | 1,350 |
| 30 | 1,550 | 9,250 | 20,500 | 2,550 |
| 50 | 3,550 | 21,400 | 47,550 | 5,950 |

These sit in the same range as similar cozy merge games on the App Store, where coin and gem packs run from $0.99 or
$1.99 up to $9.99 and $19.99, starter packs from $1.99 to $5.99, and ad removal from $1.99 to $4.99. Larkspur stays
at the gentle end on purpose: the top pack is $9.99, and energy can always be
earned free. The one timed offer is the Welcome bundle, and its timer is real: it is offered once, to players who
have bought nothing yet, and once its 24 hours end it never comes back. Running out of energy opens one screen with
every way to carry on: backup energy, coins, an ad, and the packs. No more ads costs a little more than a plain ad remover because it also hands over the ad rewards
themselves, up to 100 free energy a day. The bigger packs give more coins per dollar, so each is worth choosing. To
change a price later, change it in App Store Connect (and Play Console); the game shows whatever the store says, in
the player's own currency.

What coins are for late in the game: once the town is rebuilt (around level 40), the big purchases are:

| Purchase | Price at level 40 | Price at level 57 |
| --- | --- | --- |
| Golden building (each) | 50,000 to 130,000 (Silver Lake's up to 150,000) | 67,000 to 174,200 (Silver Lake's up to 201,000) |
| All forty Larkspur buildings gilded | 3.6 million | 4.8 million |
| Museum exhibit (nine) | 50,000 to 500,000 | 67,000 to 670,000 |
| Express route leg, fully upgraded town | 29,500 to 78,500 | 32,500 to 86,000 |
| Express livery | 40,000 to 250,000 | the same |
| Evening Express stage | 2,550 to 17,850 | the same |
| Street decoration, or gold leaf for one | 5,000 to 20,000 | the same |
| Till upgrades (till size, takings) | 400 to 30,000 | the same |

Golden buildings and museum exhibits grow with the level (5% more per level above 10), so at level 57 they cost 3.35
times their base price. Decorations cost 5,000 to 20,000 coins each from
level 40, where their price stops rising. Because a free decoration goes up at every level from 21, the spots fill
without costing anything, so from level 38 any standing decoration can also be gilded for its own price (5,000 to
20,000 coins): it glows gold and counts twice for its street, and the What's next list suggests it once coins build up.
None of these touch energy, which stays the late-game limit. For income: a fully restored town with every building
upgraded and the till upgrades bought takes about 30,000 coins a day in the till (about 48,000 with every building
gilded), if the till is emptied at least every 12 hours; orders, trains and the evening express add more. So these
take weeks of saving, and a coin pack is a real shortcut. The prices are `gildCost`, `MUSEUM_COST`, `routeCost`,
`LIVERY`, `expCost`, `DECOR` (with `decoC`), `VAULT_COST` and `LEDGER_COST` in `www/index.html`.

## Things to know

- Balance (how fast levels, coins and energy come) was tuned with simulated players and play-testing here, not yet
  by real players. TestFlight is the place to see how real players get on, and the numbers are easy to change. The
  energy gift per level is one line in `www/index.html` (`lvGift`): a bigger number means players run out later.
- `www/art/bld-bank-ruin.png` was made by weathering the restored bank's art (boarded windows, stains, weeds). Swap
  in a painted version if an artist makes one.
- Sound and music are made in code: a daytime theme and an evening waltz that takes over at dusk, each in three
  arrangements, so the same version comes back about every four minutes.
- `www/vendor/sentry.min.js` is Sentry's browser SDK (version 11.17.0, MIT licence) built into one file. To update
  it: `npm install`, then `npm run sentry`.
- `www/art/hd/` holds sharper building art (512 x 640) used only by the full-screen town view, about 2.4 MB.
- `www/vendor/capacitor.js` must load before `www/native-bridge.js`; `npm run ios`, `npm run android` and
  `npm run sync` put it in place. Without it the game cannot reach saving, purchases, ads or reminders.
- The contact address in the game, the help page and the policy is hello@nursefoundry.com, and the developer name
  is Alec Vinsant. To change either, edit `PRIVACY-POLICY.md` and `SUPPORT.md`, then ask for the game and the help
  page to be rebuilt from them.
