# Device test checklist (before App Store / Play submission)

These are the native features that cannot be tested in a browser. The v3 assessment marks all of them **untested**. Run the whole list on:

- one small iPhone (SE or mini);
- one large iPhone (Pro Max);
- one mid-range Android phone.

Use a fresh install each time. Tick each box only when you have seen the result yourself.

## 0. Set-up (once)

- [ ] `www/native-bridge.js`: `revenueCatKeyIOS` (`appl_…`) and `revenueCatKeyAndroid` (`goog_…`) filled in.
- [ ] `www/native-bridge.js`: `rewardedUnitIOS` and `rewardedUnitAndroid` set to **your** AdMob rewarded units, not the `3940256099942544` samples.
- [ ] `ios/App/App/Info.plist` → `GADApplicationIdentifier`, and `AndroidManifest.xml` → the AdMob app id: your ids.
- [ ] `www/native-bridge.js` → `sentryDsn` filled in.
- [ ] Your iPhone and Android test devices registered as AdMob **test devices** (AdMob → Settings → Test devices), so your own taps never count as real ad traffic.
- [ ] Xcode → Signing & Capabilities → Team set; iCloud capability on.
- [ ] `npm run sync`, then `npm run check` (and `npm run check android`): **no FIX lines**.

## 1. Purchases (StoreKit sandbox / Play test track)

- [ ] Shop opens and shows local prices for all six products.
- [ ] Buy **coins1**. Coins arrive once, with the amount shown in the shop.
- [ ] Buy **noads**. Ad buttons change to "Collect"; a rewarded action gives the reward with no video.
- [ ] Kill the app during a purchase sheet, then reopen. There is no double charge and no lost coins.
- [ ] Cancel a purchase. Nothing is granted and no error toast appears.
- [ ] Settings → **Restore purchases** on a fresh install restores **noads** only. Consumables are not re-granted.
- [ ] Airplane mode, then open the shop. A clear "not available" state, no crash.

## 2. Rewarded ads (AdMob test device)

- [ ] "Watch" for 20 energy: the ad plays, then energy +20, and the daily count goes down by 1.
- [ ] Close the ad early: no reward, and a clear message.
- [ ] No fill (airplane mode): a clear message, and the button stays usable later.
- [ ] Double daily gift and wheel re-spin each grant exactly once.
- [ ] No ad ever shows without a tap on a "Watch" button.

## 3. Notifications

- [ ] The game's own "Remind me?" card appears after an energy-out tap (not at launch). Only "Yes" triggers the system permission prompt.
- [ ] "Energy full" arrives at about the time the out-of-energy sheet said.
- [ ] Background the app with reminders on: notifications are scheduled. Reopen: they are cleared.
- [ ] Turn reminders off in the menu: no further notifications.
- [ ] No notification arrives between 21:30 and 8:30 local time (the game shifts them to 8:30).

## 4. Saving

- [ ] Play to level 3, force-quit, reopen: same level, coins, yard.
- [ ] **New in this branch:** finish a building's last stage and force-quit during the "RESTORED" reveal. On reopen, the new townsperson's arrival scene plays once.
- [ ] iCloud: play on iPhone A, then install on iPhone B with the same Apple ID. The town comes back (or the cloud prompt offers it).
- [ ] Change the device date back a day, then reopen. Timers stay sensible, with no "1d 8h" train.
- [ ] **Safe saves:** connect Safari's Web Inspector (iPhone) or Chrome's remote DevTools (Android) to the app and run `localStorage.setItem('larkspur-save','{broken')` in the console, then force-quit and reopen. The town comes back at the same level, from the app's own copy (no message). The broken save is kept under a `larkspur-save-bad-…` key.

## 5. Device and OS behaviour

- [ ] Haptics on merge and build (iPhone); none when the system setting is off.
- [ ] Silent switch on: the game is silent. Music resumes after a phone call.
- [ ] Background for 10 minutes, return: energy has refilled correctly and music resumes.
- [ ] Dynamic Island / notch / home indicator: nothing important is hidden.
- [ ] Largest system text size: the game's own "Larger text" option still fits.
- [ ] VoiceOver / TalkBack: order cards read their parts ("Flashlight, Lights level 2, still needed").

## 6. Performance

- [ ] On the oldest supported phone, 20 fast crate taps feel smooth. Note any visible hitch.
- [ ] Cold start to playable in under 3 s.
- [ ] Ten minutes of play: the phone is not hot and battery drain is reasonable.

## 7. Store

- [ ] Screenshots match the current build (no removed features).
- [ ] The store-listing text (`store-assets/store-listing.md`) is pasted in, and every claim is true on the device.
- [ ] Privacy answers match Xcode's **Generate Privacy Report**.

Record the date, build number and device for each pass at the bottom of this file.

| Date | Build | Device | Pass/fail notes |
|---|---|---|---|
| | | | |
