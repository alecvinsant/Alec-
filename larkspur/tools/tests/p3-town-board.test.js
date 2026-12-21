// The Town Board: one screen for every goal system, ready rows first, each row opens its page with a way back.
// Also checks the stage 1 look on the street, the foreground layer and the light graphics toggle.
// Run: serve larkspur/www on port 8766, then: node tools/tests/p3-town-board.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  await page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  const R = {};
  await page.evaluate(() => { G.till = 900; render() });
  await page.click('#giftBtn'); await sleep(400);
  R.board = await page.evaluate(() => ({ title: $('#shT').textContent, ready: [...document.querySelectorAll('#shB .wk.brd b')].map(b => b.textContent), rows: [...document.querySelectorAll('#shB .wk b')].map(b => b.textContent), dot: $('#giftBtn').classList.contains('has') }));
  await page.screenshot({ path: path.join(os.tmpdir(), 'p3-board.png') });
  // a ready till row collects in one tap and the board stays open
  const tillBtn = () => page.evaluate(() => [...document.querySelectorAll('#shB [data-board]')].findIndex(b => /Town till/.test(b.getAttribute('aria-label'))));
  let k = await tillBtn(); const c0 = await page.evaluate(() => G.coins);
  await page.locator('#shB [data-board]').nth(k).click(); await sleep(300);
  R.oneTap = await page.evaluate(c0 => ({ title: $('#shT').textContent, till: Math.floor(G.till || 0), gained: G.coins - c0 }), c0);
  if (R.oneTap.title !== 'Town Board' || R.oneTap.till !== 0 || R.oneTap.gained <= 0) { console.error('FAIL one-tap till collect', R.oneTap); process.exitCode = 1 }
  // the emptied till row now opens the till, with a way back to the board
  k = await tillBtn(); await page.locator('#shB [data-board]').nth(k).click(); await sleep(300);
  R.opened = await page.evaluate(() => ({ title: $('#shT').textContent, back: !!document.querySelector('#toToday') }));
  await page.click('#toToday'); await sleep(300);
  R.backTo = await page.evaluate(() => $('#shT').textContent);
  // every row's button opens something without errors
  const names = await page.evaluate(() => [...document.querySelectorAll('#shB [data-board]')].map(b => b.getAttribute('aria-label').replace(/^[^:]*: /, ''))); R.opens = {};
  for (const nm of names) { await page.evaluate(() => openBoard()); await sleep(150); await page.evaluate(nm => [...document.querySelectorAll('#shB [data-board]')].find(b => b.getAttribute('aria-label').endsWith(': ' + nm)).click(), nm); await sleep(250); R.opens[nm] = await page.evaluate(() => $('#shT').textContent + (document.querySelector('#toToday') ? ' (with a way back)' : '')) }
  await page.evaluate(() => { $('#sheet').hidden = true });
  // stage 1 look and foreground
  R.street = await page.evaluate(() => { G.done[2] = 1; view = 0; render(); return { stage1Half: document.querySelectorAll('.s1half').length, foreground: document.querySelectorAll('#fg path').length } });
  // light graphics toggle
  R.lite = await page.evaluate(() => { $('#liteBtn').click(); const on = document.body.classList.contains('lite'), t = $('#liteT').textContent, f = getComputedStyle(document.querySelector('.pi')).filter; $('#liteBtn').click(); return { on, t, pieceFilter: f, off: !document.body.classList.contains('lite') } });
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
