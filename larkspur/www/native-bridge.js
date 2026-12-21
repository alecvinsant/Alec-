/*
 * Larkspur Junction: native bridge for the Capacitor app.
 *
 * This file connects the game to the phone: saving, purchases, rewarded ads,
 * vibration, reminders and the Android back button. The game itself
 * (index.html) never needs editing for a release. Everything a release needs
 * is in the SETTINGS block below.
 *
 * vendor/capacitor.js must load before this file. It is Capacitor's own
 * runtime (copied from @capacitor/core by `npm run sync`) and it is what makes
 * the plugins below reachable from the page.
 *
 * Plugins used (already installed by `npm install`):
 *   @capacitor/preferences            saving on the device
 *   @capacitor/status-bar             dark status bar text over the sky
 *   @revenuecat/purchases-capacitor   App Store and Google Play purchases
 *   @capacitor-community/admob        rewarded video ads and the EU consent form
 *   @capacitor/haptics                vibration on merges and rewards
 *   @capacitor/local-notifications    reminders, only if the player says yes
 *   @capacitor/app                    pausing, resuming, Android back button
 *   CloudSave (inside the iOS app)    a copy of the town in iCloud, see ios/App/App/CloudSavePlugin.swift
 *
 * Crash reports: errors in the game go to Sentry (vendor/sentry.min.js) once
 * sentryDsn below is filled in; until then nothing is sent. Crashes of the app
 * itself show up without any setup in Xcode (Window > Organizer > Crashes) and
 * in Google Play Console (Android vitals > Crashes and ANRs).
 *
 * Safety: while a RevenueCat key below still says REPLACE, purchases are not
 * connected, and the shop says it is unavailable (it never hands anything out
 * free in the store app). `npm run check` lists anything still to fill in.
 */
(function () {
  'use strict';

  /* ------------------------------ SETTINGS ------------------------------ */
  var SETTINGS = {
    // RevenueCat > Project settings > API keys (one public key per store).
    revenueCatKeyIOS: 'REPLACE_WITH_REVENUECAT_IOS_KEY',
    revenueCatKeyAndroid: 'REPLACE_WITH_REVENUECAT_ANDROID_KEY',

    // AdMob rewarded ad unit ids. These are Google's public SAMPLE units, which
    // always serve test ads. Replace both with your own units before release,
    // and replace the AdMob APP ids in ios/App/App/Info.plist
    // (GADApplicationIdentifier) and android/app/src/main/AndroidManifest.xml.
    // While a sample unit is in place, test ads are used automatically.
    rewardedUnitIOS: 'ca-app-pub-3940256099942544/1712485313',
    rewardedUnitAndroid: 'ca-app-pub-3940256099942544/5224354917',

    // true = request test ads even with your own units (for testing on your
    // own phone). Leave false for the release build.
    testAds: false,

    // true = non-personalised ads only, so no tracking permission prompt is
    // needed on iPhone. Turning this off means adding App Tracking Transparency.
    nonPersonalisedAds: true,

    // The strongest ad content allowed. 'ParentalGuidance' keeps ads suitable
    // for a family game; match it to the age rating you choose in the stores.
    // Other values: 'General', 'Teen', 'MatureAudience'.
    maxAdRating: 'ParentalGuidance',

    // Crash reports. Sentry > your project > Settings > Client Keys (DSN): paste the
    // DSN here, e.g. 'https://abc123@o456.ingest.us.sentry.io/789'. While it says
    // REPLACE, no reports are sent. Reports carry the error, the phone model and
    // system version, and the town's level; nothing that identifies the player.
    sentryDsn: 'REPLACE_WITH_SENTRY_DSN'
  };
  /* ---------------------------------------------------------------------- */

  var PRODUCT_IDS = ['starter', 'welcome', 'coins1', 'coins2', 'coins3', 'noads'];
  // Only No ads is a non-consumable in the stores. The Starter pack is a
  // consumable that the game offers once; what lasts from it (the shed slots)
  // is part of the saved town, which iCloud and Android's backup bring back.
  var NON_CONSUMABLE = { noads: 1 };
  var REMINDER_IDS = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];

  var cap = window.Capacitor;
  if (!cap || !(cap.isNativePlatform && cap.isNativePlatform())) return; // plain browser: test mode

  // Returns the plugin, or null when it is not built into this app.
  function plugin(name) {
    try {
      if (cap.isPluginAvailable && !cap.isPluginAvailable(name)) return null;
      if (cap.Plugins && cap.Plugins[name]) return cap.Plugins[name];
      return cap.registerPlugin ? cap.registerPlugin(name) : null;
    } catch (e) { return null; }
  }
  function quiet(p) { if (p && p.catch) p.catch(function () {}); }

  var Preferences = plugin('Preferences');
  var StatusBar = plugin('StatusBar');
  var Purchases = plugin('Purchases');
  var AdMob = plugin('AdMob');
  var Haptics = plugin('Haptics');
  var Notes = plugin('LocalNotifications');
  var App = plugin('App');
  var CloudSave = plugin('CloudSave'); // iOS only; Android keeps the save in its own backup

  var ios = cap.getPlatform && cap.getPlatform() === 'ios';
  var bridge = { prices: {}, platform: cap.getPlatform ? cap.getPlatform() : '' };
  var sampleAds = /^ca-app-pub-3940256099942544\//.test(ios ? SETTINGS.rewardedUnitIOS : SETTINGS.rewardedUnitAndroid);
  var testAds = SETTINGS.testAds === true || sampleAds;

  /* ---- crash reports, first, so that errors while the game starts are caught too ---- */
  var Sentry = window.Sentry;
  if (Sentry && Sentry.init && SETTINGS.sentryDsn && SETTINGS.sentryDsn.indexOf('REPLACE') !== 0) {
    try {
      Sentry.init({
        dsn: SETTINGS.sentryDsn,
        environment: testAds ? 'testing' : 'production',
        // nothing about the player: no user fields, cookies, headers or query strings
        dataCollection: { userInfo: false, cookies: false, httpHeaders: false, urlQueryParams: false, httpBodies: [] },
        maxBreadcrumbs: 40,
        ignoreErrors: [/ResizeObserver loop/i, /^Script error\.?$/],
        beforeSend: function (event) {
          try { if (window.larkspurCrashOff && window.larkspurCrashOff()) return null; } catch (e) {} // the player turned reports off
          delete event.user;
          if (event.request) { delete event.request.headers; delete event.request.cookies; }
          try { event.contexts = event.contexts || {}; event.contexts.town = window.larkspurCrashInfo ? window.larkspurCrashInfo() : {}; } catch (e) {}
          return event;
        }
      });
      Sentry.setTag('platform', bridge.platform);
      bridge.crash = {
        report: function (err, where) { try { Sentry.captureException(err, { tags: { where: where || 'game' } }); } catch (e) {} }
      };
    } catch (e) {}
  }

  /* ---- saving on the device (written at most every 0.4 s, and on pause) ---- */
  var unsaved = null, saveTimer = null;
  function flushSave() {
    clearTimeout(saveTimer); saveTimer = null;
    if (unsaved === null || !Preferences) return;
    var v = unsaved; unsaved = null;
    quiet(Preferences.set({ key: 'larkspur-save', value: v }));
  }
  if (Preferences) {
    bridge.save = function (json) { unsaved = json; if (!saveTimer) saveTimer = setTimeout(flushSave, 400); };
    bridge.load = function () {
      return Preferences.get({ key: 'larkspur-save' }).then(function (r) { return r && r.value ? r.value : null; });
    };
  }

  /* ---- iCloud: each town under its own key ("town.<id>"); the game decides what to keep ---- */
  if (CloudSave) {
    bridge.cloud = {
      list: function () { return CloudSave.list(); },
      set: function (key, json) { return CloudSave.set({ key: key, value: json }); },
      remove: function (key) { return CloudSave.remove({ key: key }); },
      onChange: function (fn) { try { quiet(CloudSave.addListener('change', fn)); } catch (e) {} }
    };
  }

  /* ---- status bar: dark text over the pale sky ---- */
  if (StatusBar) quiet(StatusBar.setStyle({ style: 'LIGHT' }));

  /* ---- purchases, through RevenueCat ---- */
  var rcKey = ios ? SETTINGS.revenueCatKeyIOS : SETTINGS.revenueCatKeyAndroid;
  if (Purchases && rcKey && rcKey.indexOf('REPLACE') !== 0) {
    var products = {};
    var ready = Purchases.configure({ apiKey: rcKey })
      .then(function () { return Purchases.getProducts({ productIdentifiers: PRODUCT_IDS, type: 'NON_SUBSCRIPTION' }); })
      .then(function (res) {
        ((res && res.products) || []).forEach(function (p) { products[p.identifier] = p; bridge.prices[p.identifier] = p.priceString; });
      })
      .catch(function () {});

    /*
     * Every purchase is given out exactly once, even when the normal flow breaks:
     * the app closes while the store is finishing, a parent approves an "Ask to
     * Buy" request later, or the network drops. The ids of transactions already
     * given out are kept on the phone; anything RevenueCat reports that is not
     * on that list is handed to the game through window.larkspurGrant. Purchases
     * made before this install were already given out where they were made, so
     * those only bring back what lasts (No ads, the Starter pack's shed slots).
     */
    var granted = {}, installedAt = Date.now(), busy = 0, waiting = null;
    var ledger = Preferences ? Promise.all([
      Preferences.get({ key: 'larkspur-granted' }).then(function (r) {
        try { granted = JSON.parse((r && r.value) || '{}') || {}; } catch (e) { granted = {}; }
      }),
      Preferences.get({ key: 'larkspur-installed' }).then(function (r) {
        var t = r && r.value ? +r.value : 0;
        if (t) installedAt = t;
        else quiet(Preferences.set({ key: 'larkspur-installed', value: String(installedAt) }));
      })
    ]).catch(function () {}) : Promise.resolve();
    function markGiven(tx) {
      if (!tx || granted[tx]) return;
      granted[tx] = 1;
      if (Preferences) quiet(Preferences.set({ key: 'larkspur-granted', value: JSON.stringify(granted) }));
    }
    function settle(info) {
      if (!info) return;
      if (busy) { waiting = info; return; } // a purchase is mid-flight; check once it finishes
      Promise.all([ledger, window.larkspurBoot || Promise.resolve()]).then(function () {
        if (busy) { waiting = info; return; }
        var give = window.larkspurGrant;
        if (!give) return;
        (info.nonSubscriptionTransactions || []).forEach(function (t) {
          var tx = t && t.transactionIdentifier, id = t && t.productIdentifier;
          if (!tx || granted[tx] || PRODUCT_IDS.indexOf(id) < 0) return;
          var when = Date.parse((t && t.purchaseDate) || '') || 0, fresh = when >= installedAt - 60000;
          var ok = fresh ? give(id, false) : (NON_CONSUMABLE[id] ? give(id, true) : true);
          if (ok) markGiven(tx);
        });
        (info.allPurchasedProductIdentifiers || []).forEach(function (id) { if (NON_CONSUMABLE[id]) give(id, true); });
      });
    }
    function done() { busy = Math.max(0, busy - 1); if (!busy && waiting) { var w = waiting; waiting = null; settle(w); } }

    // true: bought. false: cancelled. 'pending': waiting for approval. null: the store could not be reached.
    bridge.purchase = function (id) {
      return ready.then(function () {
        var product = products[id];
        if (!product) return null; // the store did not answer, or the product is not set up yet
        busy++;
        return Purchases.purchaseStoreProduct({ product: product })
          .then(function (r) {
            var tx = r && r.transaction && r.transaction.transactionIdentifier;
            // the game gives the item out first (its .then runs before this), then it is marked as given
            setTimeout(function () { markGiven(tx); flushSave(); done(); }, 0);
            return true;
          })
          .catch(function (e) {
            done();
            var code = String((e && e.code) || ''), msg = String((e && e.message) || '');
            if (code === '1' || (e && e.data && e.data.userCancelled) || /cancel/i.test(code + ' ' + msg)) return false;
            if (code === '20' || /pending/i.test(code + ' ' + msg)) return 'pending';
            return null;
          });
      });
    };

    bridge.restore = function () {
      return ready.then(function () { return Purchases.restorePurchases(); }).then(function (res) {
        var info = res && res.customerInfo;
        settle(info);
        var owned = (info && info.allPurchasedProductIdentifiers) || [];
        return owned.filter(function (id) { return NON_CONSUMABLE[id]; });
      });
    };

    // check for purchases that finished outside the normal flow: at start, on updates, and on coming back
    function checkPurchases() {
      ready.then(function () { return Purchases.getCustomerInfo(); }).then(function (r) { settle(r && r.customerInfo); }).catch(function () {});
    }
    ready.then(function () {
      try { quiet(Purchases.addCustomerInfoUpdateListener({}, function (info) { if (info) settle(info.customerInfo || info); })); } catch (e) {}
    });
    checkPurchases();
    bridge.checkPurchases = checkPurchases;
  }

  /* ---- rewarded ads, through AdMob, after Google's consent form where the law needs one ---- */
  if (AdMob) {
    bridge.adPrivacyNeeded = false;
    var adsReady = AdMob.initialize({ initializeForTesting: testAds, maxAdContentRating: SETTINGS.maxAdRating })
      .then(function () { return AdMob.requestConsentInfo(); })
      .then(function (info) {
        if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') {
          return AdMob.showConsentForm().then(function () { return AdMob.requestConsentInfo(); });
        }
        return info;
      })
      .then(function (info) { bridge.adPrivacyNeeded = !!(info && info.privacyOptionsRequirementStatus === 'REQUIRED'); })
      .catch(function () {});

    // The game shows an "Ad privacy choices" menu button when Google says the
    // player must be able to change their answer (EU and UK).
    bridge.adPrivacy = function () { return AdMob.showPrivacyOptionsForm(); };

    bridge.showRewardedAd = function () {
      return new Promise(function (resolve) {
        // resolves true when watched to the end, false when closed early, null when no ad could be shown
        var earned = false, failed = false, done = false, handles = [], guard = null;
        function finish() {
          if (done) return; done = true; clearTimeout(guard);
          handles.forEach(function (h) { if (h && h.remove) quiet(h.remove()); });
          resolve(earned ? true : failed ? null : false);
        }
        function fail() { failed = true; finish(); }
        function on(name, fn) { return AdMob.addListener(name, fn).then(function (h) { handles.push(h); }); }
        guard = setTimeout(fail, 90000); // never leave the game waiting
        adsReady
          .then(function () {
            return Promise.all([
              on('onRewardedVideoAdReward', function () { earned = true; }),
              on('onRewardedVideoAdDismissed', function () { setTimeout(finish, 300); }),
              on('onRewardedVideoAdFailedToLoad', fail),
              on('onRewardedVideoAdFailedToShow', fail)
            ]);
          })
          .then(function () {
            return AdMob.prepareRewardVideoAd({
              adId: ios ? SETTINGS.rewardedUnitIOS : SETTINGS.rewardedUnitAndroid,
              isTesting: testAds,
              npa: SETTINGS.nonPersonalisedAds
            });
          })
          .then(function () { return AdMob.showRewardVideoAd(); })
          .then(function (reward) { if (reward) earned = true; setTimeout(finish, 1500); })
          .catch(function (e) {
            // closing the ad early rejects with a cancel; anything else means no ad could be shown
            if (/cancel/i.test(String((e && (e.code || e.message)) || ''))) setTimeout(finish, 300); else fail();
          });
      });
    };
  }

  /* ---- vibration ---- */
  if (Haptics) {
    bridge.haptic = function (kind) {
      try {
        if (kind === 'success') quiet(Haptics.notification({ type: 'SUCCESS' }));
        else quiet(Haptics.impact({ style: kind === 'medium' ? 'MEDIUM' : 'LIGHT' }));
      } catch (e) {}
    };
  }

  /* ---- reminders: scheduled when the game goes to the background, cleared when it comes back ---- */
  function clearReminders() { return Notes ? Notes.cancel({ notifications: REMINDER_IDS }).catch(function () {}) : Promise.resolve(); }
  function planReminders() {
    if (!Notes) return Promise.resolve();
    var list = [];
    try { list = (window.larkspurReminders && window.larkspurReminders()) || []; } catch (e) { list = []; }
    return clearReminders().then(function () {
      if (!list.length) return;
      return Notes.schedule({
        notifications: list.map(function (n) {
          // isExactNotification:false keeps Android from asking for the
          // "Alarms and reminders" permission. A few minutes late is fine here.
          return { id: n.id, title: n.title, body: n.body, schedule: { at: new Date(n.at), allowWhileIdle: true }, isExactNotification: false };
        })
      });
    }).catch(function () {});
  }
  if (Notes) {
    bridge.askReminders = function () {
      return Notes.requestPermissions().then(function (r) { return !!r && r.display === 'granted'; }).catch(function () { return false; });
    };
    quiet(clearReminders());
  }

  /* ---- pausing, resuming and the Android back button ---- */
  function onPause() {
    flushSave(); quiet(planReminders());
    try { if (window.larkspurPause) window.larkspurPause(); } catch (e) {} // sends the latest town to iCloud
  }
  function onResume() { quiet(clearReminders()); if (bridge.checkPurchases) bridge.checkPurchases(); }
  if (App && App.getInfo) {
    quiet(App.getInfo().then(function (i) {
      if (!i) return;
      bridge.version = i.version + ' (' + i.build + ')'; // shown in About and privacy
      if (bridge.crash) Sentry.setTag('app_version', bridge.version);
    }));
  }
  if (App) {
    quiet(App.addListener('appStateChange', function (s) { if (s && s.isActive) onResume(); else onPause(); }));
    quiet(App.addListener('backButton', function () {
      var used = false;
      try { used = !!(window.larkspurBack && window.larkspurBack()); } catch (e) {}
      if (!used) quiet(App.minimizeApp());
    }));
  } else {
    document.addEventListener('visibilitychange', function () { if (document.hidden) onPause(); else onResume(); });
  }
  bridge.flush = flushSave;

  window.LarkspurNative = bridge;
})();
