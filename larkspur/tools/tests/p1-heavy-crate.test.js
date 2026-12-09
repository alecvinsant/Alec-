// Check that a 2-energy crate is greyed out at 1 energy (R7b).
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p1-heavy-crate.test.js
const { chromium } = require('playwright'); const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(require('path').join(require('os').tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(1500);
  const probe = () => page.evaluate(() => { const g = [...document.querySelectorAll('.cell.gen')]; return g.map(c => ({ g: G.board[+c.dataset.i].g, cost: tapCost(G.board[+c.dataset.i].g), short: c.classList.contains('short'), ready: c.classList.contains('ready'), label: c.getAttribute('aria-label') })) });
  const R = {};
  const set = e => page.evaluate(e => { G.tut = 9; G.lvl = 32; G.crate = Object.assign({}, G.crate, { tool: 5 }); G.energy = e; ['#sheet','#scene','#lvlup','#guide','#reveal'].forEach(q => document.querySelector(q).hidden = true); render(); }, e);
  await set(1); await sleep(300); R.e1 = await probe();
  await page.screenshot({ path: require('path').join(require('os').tmpdir(), 'p1-short.png') });
  await set(5); await sleep(300); R.e5 = await probe();
  await set(1); await sleep(200); const c = await page.$('.cell.gen.short'); if (c) { await c.click(); await sleep(300); } R.tapAt1 = await page.evaluate(() => ({ energy: G.energy, note: document.querySelector('#info') ? document.querySelector('#info').innerText.slice(0, 120) : null }));
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
