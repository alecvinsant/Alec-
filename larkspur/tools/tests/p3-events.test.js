// The first storm and the first fire arrive about a minute of play after the level-up that announces them.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p3-events.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.clock.install(); await page.goto('http://localhost:8766/index.html'); await page.clock.runFor(2000);
  const hide = () => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#menu', '#help', '#title', '#confirm', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  const R = {};
  // play actively for up to `secs`, closing cards like a player, and report when an event starts
  const playUntilEvent = async (secs) => { for (let s = 0; s < secs; s += 5) { await page.evaluate(() => { lastAct = G.act = Date.now() }); await hide(); await page.clock.runFor(5000); const k = await page.evaluate(() => G.ev && G.ev.k); if (k) return { k, after: s + 5 } } return null };
  for (const [lv, want] of [[15, 'storm'], [19, 'fire']]) {
    await page.evaluate(lv => { G.tut = 9; G.ev = null; G.evT = 0; G.evPrevBad = 0; G.evSince = 0; G.lvl = lv; G.xp = need(lv) - 1;
      for (let i = 0; i < 8; i++) G.board[G.board.indexOf(null)] = { c: 'tool', l: 2 }; addXP(5) }, lv);
    R['queued' + want] = await page.evaluate(() => (G.evFirst || []).slice());
    await page.clock.runFor(1500); await hide();
    R[want] = await playUntilEvent(180);
    R[want + 'Note'] = await page.evaluate(() => note.slice(0, 90));
    await page.evaluate(() => { G.ev = null; G.evFirst = [] });
  }
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
