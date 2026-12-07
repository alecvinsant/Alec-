#!/usr/bin/env node
/*
 * Release check: `npm run check`. Lists what is ready and what is still missing before an upload to the
 * App Store or Google Play. It changes nothing. It ends with an error when something required is missing,
 * so nothing with test settings or sample ids can be shipped by accident.
 *
 *   node tools/check-release.js          checks iOS (the default)
 *   node tools/check-release.js android  checks Android too
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (p) => { try { return fs.readFileSync(path.join(root, p), 'utf8'); } catch (e) { return null; } };
const android = process.argv.includes('android');
let bad = 0, warn = 0;
const ok = (m) => console.log('  ok     ' + m);
const fail = (m) => { bad++; console.log('  FIX    ' + m); };
const note = (m) => { warn++; console.log('  check  ' + m); };
const SAMPLE = 'ca-app-pub-3940256099942544';

const bridge = read('www/native-bridge.js') || '';
const setting = (k) => { const m = bridge.match(new RegExp(k + "\\s*:\\s*'([^']*)'")); return m ? m[1] : null; };
const flag = (k) => { const m = bridge.match(new RegExp(k + '\\s*:\\s*(true|false)')); return m ? m[1] === 'true' : null; };

console.log('\nLarkspur Junction release check' + (android ? ' (iOS and Android)' : ' (iOS)') + '\n');

console.log('Purchases');
const rcI = setting('revenueCatKeyIOS'), rcA = setting('revenueCatKeyAndroid');
if (!rcI || /^REPLACE/.test(rcI)) fail('www/native-bridge.js: revenueCatKeyIOS is not filled in (RevenueCat > Project settings > API keys). Until it is, the shop says it is unavailable.');
else if (!/^appl_/.test(rcI)) note('www/native-bridge.js: revenueCatKeyIOS does not start with appl_, which RevenueCat iOS keys do. Check it is the public iOS key.');
else ok('RevenueCat iOS key is in place');
if (android) {
  if (!rcA || /^REPLACE/.test(rcA)) fail('www/native-bridge.js: revenueCatKeyAndroid is not filled in.');
  else if (!/^goog_/.test(rcA)) note('www/native-bridge.js: revenueCatKeyAndroid does not start with goog_, which RevenueCat Google keys do.');
  else ok('RevenueCat Android key is in place');
}

console.log('Ads');
const uI = setting('rewardedUnitIOS'), uA = setting('rewardedUnitAndroid');
if (!uI || uI.startsWith(SAMPLE)) fail("www/native-bridge.js: rewardedUnitIOS is still Google's sample unit. Paste your own rewarded ad unit id from AdMob.");
else ok('AdMob iOS rewarded unit is your own');
if (android) {
  if (!uA || uA.startsWith(SAMPLE)) fail("www/native-bridge.js: rewardedUnitAndroid is still Google's sample unit.");
  else ok('AdMob Android rewarded unit is your own');
}
if (flag('testAds')) fail('www/native-bridge.js: testAds is true. Set it to false for the release build.');
else ok('test ads are off');
const plist = read('ios/App/App/Info.plist') || '';
const gad = (plist.match(/<key>GADApplicationIdentifier<\/key>\s*<string>([^<]*)<\/string>/) || [])[1];
if (!gad || gad.startsWith(SAMPLE)) fail("ios/App/App/Info.plist: GADApplicationIdentifier is still Google's sample app id. Paste your AdMob iOS app id (it contains a ~).");
else if (!/^ca-app-pub-\d+~\d+$/.test(gad)) fail('ios/App/App/Info.plist: GADApplicationIdentifier does not look like an AdMob app id (ca-app-pub-...~...).');
else ok('AdMob iOS app id is your own');
if (android) {
  const man = read('android/app/src/main/AndroidManifest.xml') || '';
  const aid = (man.match(/APPLICATION_ID"\s+android:value="([^"]*)"/) || [])[1];
  if (!aid || aid.startsWith(SAMPLE)) fail("android/app/src/main/AndroidManifest.xml: the AdMob APPLICATION_ID is still Google's sample app id.");
  else ok('AdMob Android app id is your own');
}

console.log('Crash reports');
const dsn = setting('sentryDsn');
if (!dsn || /^REPLACE/.test(dsn)) note('www/native-bridge.js: sentryDsn is not filled in, so crash reports stay off. Optional, but recommended.');
else if (!/^https:\/\/[^@]+@[^/]+\/\d+$/.test(dsn)) fail('www/native-bridge.js: sentryDsn does not look like a Sentry DSN (https://key@host/number).');
else ok('Sentry crash reports are on');

console.log('App files');
const www = read('www/index.html'), pub = read('ios/App/App/public/index.html');
if (!www) fail('www/index.html is missing.');
else if (!pub) fail('ios/App/App/public/index.html is missing. Run: npm run sync');
else if (pub !== www || read('ios/App/App/public/native-bridge.js') !== bridge) fail('The iOS project has an older copy of the game or of native-bridge.js. Run: npm run sync');
else ok('the iOS project has the current game');
if (android) {
  const apub = read('android/app/src/main/assets/public/index.html');
  if (!apub || apub !== www || read('android/app/src/main/assets/public/native-bridge.js') !== bridge) fail('The Android project has an older copy of the game. Run: npm run sync');
  else ok('the Android project has the current game');
}
if (!read('ios/App/App/PrivacyInfo.xcprivacy')) fail('ios/App/App/PrivacyInfo.xcprivacy (the privacy manifest) is missing.'); else ok('privacy manifest is in place');
if (!/ubiquity-kvstore-identifier/.test(read('ios/App/App/App.entitlements') || '')) fail('ios/App/App/App.entitlements is missing the iCloud key-value storage entitlement.'); else ok('iCloud save entitlement is in place');
const pbx = read('ios/App/App.xcodeproj/project.pbxproj') || '';
const ver = (pbx.match(/MARKETING_VERSION = ([^;]+);/) || [])[1], build = (pbx.match(/CURRENT_PROJECT_VERSION = ([^;]+);/) || [])[1];
ok('iOS version ' + ver + ', build ' + build + ' (raise the build number for every new upload)');
if (!/DEVELOPMENT_TEAM = [A-Z0-9]{10};/.test(pbx)) note('No signing team chosen yet. In Xcode: App target > Signing & Capabilities > Team.');
else ok('a signing team is chosen');

console.log('Store pages');
for (const f of ['PRIVACY-POLICY.md', 'SUPPORT.md', 'store-assets/store-listing.md']) {
  const t = read(f);
  if (!t) fail(f + ' is missing.');
  else if (/REPLACE|TODO|\bTBD\b|\[your/i.test(t)) fail(f + ' still has something to fill in.');
  else ok(f + ' is complete');
}

console.log('\n' + (bad ? bad + ' thing' + (bad > 1 ? 's' : '') + ' to fix before uploading.' : 'Ready to upload.') + (warn ? ' ' + warn + ' to check.' : '') + '\n');
process.exit(bad ? 1 : 0);
