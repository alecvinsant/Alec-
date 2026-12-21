// Tests for the P0 fixes on the modified game (port 8766). Uses game internals only to set up states.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p0-fixes.test.js
const { chromium } = require('playwright');
const fs = require('fs');
const URL = process.env.URL || 'http://localhost:8766/index.html';
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dir = require('path').join(require('os').tmpdir(), 'larkspur-p0-profile');
  fs.rmSync(dir, { recursive: true, force: true });
  let ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 390, height: 844 }, hasTouch: true });
  let page = ctx.pages()[0] || await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(URL); await sleep(1500);
  const res = {};
  // ---- R3: scene survives a reload during the reveal
  await page.evaluate(() => {
    document.querySelectorAll('#scene,#guide,#help,#title').forEach(e => e.hidden = true);
    G.tut = 9; G.done[0] = 1; G.coins = 5000;
    const req = BLD[0].st[1]; G.board = G.board.map(() => null);
    req.forEach((r, k) => { G.board[k] = { c: r[0], l: r[1] } });
    persist(); render();
  });
  await page.evaluate(() => deliver(0, document.querySelector('.order button')));
  await sleep(1300);
  res.revealShown = await page.evaluate(() => !document.getElementById('reveal').hidden);
  res.savedPending = await page.evaluate(() => JSON.parse(localStorage.getItem('larkspur-save')).pendScn);
  await page.reload(); await sleep(2500);
  // close anything on top (title screen etc), then let storyTick run
  for (let i = 0; i < 4; i++) { await page.evaluate(() => { const t = document.getElementById('title'); if (t && !t.hidden) t.click(); }); await sleep(700); }
  for (let i = 0; i < 6; i++) { const b = await page.$('#sheet:not([hidden]) #shX, #lvlup:not([hidden]) button, #remq:not([hidden]) button'); if (b) { await b.click(); } await sleep(1200); }
  await sleep(4000);
  res.afterReload = await page.evaluate(() => ({ scene: !document.getElementById('scene').hidden, who: (document.getElementById('scName') || {}).textContent, told: !!G.told.b0, pend: G.pendScn }));
  // ---- R4: Tidy ignores a leftover tap right after a dialog
  await page.evaluate(() => { ['#scene','#sheet','#lvlup','#reveal','#remq','#menu'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }); sceneQ = []; G.board = G.board.map((x, i) => i % 3 === 0 ? { c: LINES[0], l: 1 + (i % 2) } : null); G.board[40] = { c: LINES[1], l: 2 }; persist(); render(); });
  await sleep(300);
  const sigBefore = await page.evaluate(() => JSON.stringify(G.board));
  // simulate: tap on a dialog element, then Tidy 200 ms later
  await page.evaluate(() => { const s = document.getElementById('scene'); s.hidden = false; });
  const sc = await page.locator('#scene').boundingBox();
  await page.mouse.click(sc.x + 20, sc.y + 20);
  await page.evaluate(() => { ['#scene','#sheet','#lvlup'].forEach(q => document.querySelector(q).hidden = true); render(); });
  await sleep(150);
  await page.click('#tidyBtn', { timeout: 5000 });
  res.tidyBlockedAfterDialog = (await page.evaluate(() => JSON.stringify(G.board))) === sigBefore;
  await sleep(700);
  await page.click('#tidyBtn', { timeout: 5000 });
  res.tidyWorksLater = (await page.evaluate(() => JSON.stringify(G.board))) !== sigBefore;
  res.undoLabel = await page.textContent('#tidyBtn');
  await page.click('#tidyBtn', { timeout: 5000 });
  res.undoRestores = (await page.evaluate(() => JSON.stringify(G.board))) === sigBefore;
  res.labelAfterUndo = await page.textContent('#tidyBtn');
  // ---- R5: small gap gives a note, not the pack sheet
  await page.evaluate(() => { G.lvl = 12; G.coins = 0; openShort(5, 'Painting the Depot', () => {}); });
  await sleep(300);
  res.smallGap = await page.evaluate(() => ({ sheet: !document.getElementById('sheet').hidden, note }));
  await page.evaluate(() => { openShort(99999, 'Painting the Depot', () => {}); });
  await sleep(300);
  res.bigGap = await page.evaluate(() => ({ sheet: !document.getElementById('sheet').hidden, firstLink: (document.querySelector('#sheet #toEarn') || {}).textContent }));
  res.errors = errs;
  console.log(JSON.stringify(res, null, 1));
  await ctx.close();
})();
