// Safe saves (R3): an unreadable save is never replaced without a readable copy kept, and the player is told what happened.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p7-safe-saves.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const URL = 'http://localhost:8766/index.html';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m) };
const keys = page => page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('larkspur-save')).sort());
const sheet = page => page.evaluate(() => { const s = document.querySelector('#sheet'); return s && !s.hidden ? s.innerText.replace(/\s+/g, ' ') : '' });
(async () => {
  const browser = await chromium.launch(); const R = {}; const errs = [];
  // each case: a fresh browser profile, the level 57 save written once, then the storage set up as the case needs before a reload
  async function scenario(name, setup, arg) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
    const page = await ctx.newPage(); page.on('pageerror', e => errs.push(name + ': ' + e.message));
    await page.goto(URL); await sleep(1800);
    const first = await page.evaluate(s => ({ lvl: G.lvl, prev: !!localStorage.getItem('larkspur-save-prev'), same: localStorage.getItem('larkspur-save-prev') === s }), save); /* the copy is the save as it was at launch */
    if (setup) { await page.evaluate(setup, arg); await page.reload(); await sleep(3000) }
    return { ctx, page, first };
  }

  // 1. a good save is copied at launch
  { const { ctx, first } = await scenario('launch'); R.launch = first;
    ok(first.lvl === 57 && first.prev && first.same, 'launch keeps a copy: ' + JSON.stringify(first)); await ctx.close() }

  // 2. the save is broken (half-written JSON): the copy opens, the player is told, the broken save is kept
  { const { ctx, page } = await scenario('broken', () => localStorage.setItem('larkspur-save', '{"board":[null,null,{"c":"tool"'));
    R.broken = await page.evaluate(() => ({ lvl: G.lvl, coins: G.coins, warn: saveWarn }));
    R.broken.sheet = await sheet(page); R.broken.keys = await keys(page);
    R.broken.badKept = await page.evaluate(() => Object.keys(localStorage).some(k => k.startsWith('larkspur-save-bad-') && localStorage.getItem(k).startsWith('{"board":[null,null,{"c":"tool"')));
    await page.evaluate(() => persist()); R.broken.after = await page.evaluate(() => JSON.parse(localStorage.getItem('larkspur-save')).lvl);
    ok(R.broken.lvl === 57 && /could not be read, so the game opened the copy saved/.test(R.broken.sheet) && R.broken.badKept && R.broken.after === 57,
      'broken save: the copy opens and the broken one is kept: ' + JSON.stringify(R.broken));
    // the broken copy is still there after more saves and another launch
    await page.reload(); await sleep(1800); R.broken.badStill = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('larkspur-save-bad-')).length);
    R.broken.noWarn = await page.evaluate(() => saveWarn === null);
    ok(R.broken.badStill === 1 && R.broken.noWarn, 'the broken save stays kept and the next launch is normal: ' + JSON.stringify(R.broken));
    await ctx.close() }

  // 3. readable JSON this version cannot use (wrong shape) is treated the same way
  { const { ctx, page } = await scenario('shape', () => localStorage.setItem('larkspur-save', JSON.stringify({ board: [], done: 'x', lvl: 57 })));
    R.shape = await page.evaluate(() => ({ lvl: G.lvl, bad: Object.keys(localStorage).filter(k => k.startsWith('larkspur-save-bad-')).length }));
    ok(R.shape.lvl === 57 && R.shape.bad === 1, 'wrong-shape save: the copy opens: ' + JSON.stringify(R.shape)); await ctx.close() }

  // 4. no readable copy at all: a new town, the player is told, and the old save is still kept after the new town saves
  { const { ctx, page } = await scenario('none', () => { localStorage.setItem('larkspur-save', 'not a save'); localStorage.removeItem('larkspur-save-prev') });
    R.none = await page.evaluate(() => ({ lvl: G.lvl, warn: saveWarn }));
    // the opening story plays first; the message comes when the screen is quiet
    await page.evaluate(() => { sceneQ = []; document.querySelector('#scene').hidden = true; document.querySelector('#guide').hidden = true; document.querySelector('#title').hidden = true }); await sleep(2000);
    R.none.sheet = await sheet(page); await page.evaluate(() => persist());
    R.none.kept = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('larkspur-save-bad-')).map(k => localStorage.getItem(k)));
    ok(R.none.lvl === 1 && /new town has started/.test(R.none.sheet) && R.none.kept.length === 1 && R.none.kept[0] === 'not a save', 'no copy: new town, old save kept: ' + JSON.stringify(R.none));
    await ctx.close() }

  // 5. a later version can read a kept save again: it is recovered, ahead of an older copy
  { const { ctx, page } = await scenario('recover', s => { const o = JSON.parse(s); o.ts = o.act = Date.now(); o.coins = 77777; localStorage.setItem('larkspur-save-bad-1', JSON.stringify(o));
      const p = JSON.parse(s); p.ts = p.act = Date.now() - 3600000; localStorage.setItem('larkspur-save-prev', JSON.stringify(p)); localStorage.setItem('larkspur-save', '{oops') }, save);
    R.recover = await page.evaluate(() => ({ lvl: G.lvl, coins: G.coins }));
    R.recover.sheet = await sheet(page);
    ok(R.recover.coins === 77777 && /recovered/.test(R.recover.sheet), 'a kept save that reads again is recovered: ' + JSON.stringify(R.recover)); await ctx.close() }

  // 6. the copy is refreshed after 10 minutes of play, and only with a save that reads back
  { const { ctx, page } = await scenario('rotate');
    R.rotate = await page.evaluate(() => { const c0 = G.coins; G.coins = c0 + 1; persist(); const early = JSON.parse(localStorage.getItem('larkspur-save-prev')).coins;
      prevAt = Date.now() - 11 * 60000; G.coins = c0 + 2; persist(); const later = JSON.parse(localStorage.getItem('larkspur-save-prev')).coins;
      return { c0, early, later } });
    ok(R.rotate.early === R.rotate.c0 && R.rotate.later === R.rotate.c0 + 2, 'copy refreshed every 10 minutes: ' + JSON.stringify(R.rotate));
    // a new game replaces the copy at once, so a later problem cannot bring back the abandoned town
    R.rotate.newGame = await page.evaluate(() => { newGame(); return JSON.parse(localStorage.getItem('larkspur-save-prev')).lvl });
    ok(R.rotate.newGame === 1, 'new game refreshes the copy: ' + R.rotate.newGame); await ctx.close() }

  // 7. at most three kept saves
  { const { ctx, page } = await scenario('cap');
    R.cap = await page.evaluate(() => { for (let i = 0; i < 5; i++) keepBad('bad ' + i); return Object.keys(localStorage).filter(k => k.startsWith('larkspur-save-bad-')).length });
    ok(R.cap === 3, 'at most 3 kept saves: ' + R.cap); await ctx.close() }

  // 8-9. in the store app, the app's own copy is read too: a newer readable one wins and there is nothing to warn about;
  // an unreadable one is ignored and the earlier copy here opens, with the message
  async function native(name, nativeCopy) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(([s, n]) => { localStorage.setItem('larkspur-save', '{"broken'); localStorage.setItem('larkspur-save-prev', s);
      window.LarkspurNative = { platform: 'android', load: () => new Promise(r => setTimeout(() => r(n), 300)), save: () => {} } }, [save, nativeCopy]);
    const page = await ctx.newPage(); page.on('pageerror', e => errs.push(name + ': ' + e.message));
    await page.goto(URL); await sleep(3500);
    const r = await page.evaluate(() => ({ lvl: G.lvl, coins: G.coins, warn: saveWarn })); r.sheet = await sheet(page); await ctx.close(); return r;
  }
  { const n = JSON.parse(save); n.ts = n.act = Date.now(); n.coins = 55555;
    R.nativeNewer = await native('nativeNewer', JSON.stringify(n));
    ok(R.nativeNewer.coins === 55555 && !/could not be read/.test(R.nativeNewer.sheet) && R.nativeNewer.warn === null, 'app copy newer: it opens, no warning: ' + JSON.stringify(R.nativeNewer));
    R.nativeBad = await native('nativeBad', '{"also broken');
    ok(R.nativeBad.lvl === 57 && /opened the copy saved/.test(R.nativeBad.sheet), 'app copy unreadable: the earlier copy opens, with the message: ' + JSON.stringify(R.nativeBad)) }

  await browser.close();
  console.log(JSON.stringify({ R, errors: errs, fails }, null, 1));
  process.exit(fails.length || errs.length ? 1 : 0);
})();
