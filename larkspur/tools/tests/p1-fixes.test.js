// Checks for the P1 changes on the modified game (port 8766). Game internals are used only to set up states.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p1-fixes.test.js
const { chromium } = require('playwright'); const fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dir = fs.mkdtempSync(require('path').join(require('os').tmpdir(), 'lk-'));
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 390, height: 844 }, hasTouch: true });
  await ctx.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  const page = ctx.pages()[0] || await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(process.env.URL || 'http://localhost:8766/index.html'); await sleep(1500);
  const R = {};
  const hideAll = () => page.evaluate(() => { ['#sheet', '#scene', '#lvlup', '#guide', '#reveal'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }); sceneQ = []; lvPend = null; });
  // --- onboarding: play the real tutorial by tapping what it points at
  const t0 = await page.$('#title'); if (t0) { await t0.click(); await sleep(900); }
  let trainSeen = null;
  for (let step = 0; step < 200; step++) {
    const st = await page.evaluate(() => ({ tut: G.tut }));
    if (st.tut >= 9) break;
    if (!trainSeen) trainSeen = await page.evaluate(() => [...document.querySelectorAll('#orders .order')].map(o => o.innerText.replace(/\s+/g, ' ')).find(t => /train/i.test(t)) || null);
    const ov = await page.$('#scene:not([hidden]) #scNext, #reveal:not([hidden]) button, #lvlup:not([hidden]) button, #guide:not([hidden]) #gNext, #title:not([hidden])');
    if (ov) { await ov.click().catch(() => { }); await sleep(600); continue; }
    const b = await page.$('#orders .btn.coach, #orders button.go:not([disabled])'); if (b) { await b.click().catch(() => { }); await sleep(1500); continue; }
    const pair = await page.evaluate(() => { const p = coachPair(); return p ? p.map(i => { const r = document.querySelector('.cell[data-i="' + i + '"]').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 } }) : null });
    const marks = await page.$$('.cell.coach');
    if (pair && G_hasItems(pair)) { await page.mouse.move(pair[0].x, pair[0].y); await page.mouse.down(); await page.mouse.move(pair[1].x, pair[1].y, { steps: 6 }); await page.mouse.up(); await sleep(500); continue; }
    if (marks.length) { await marks[0].click().catch(() => { }); await sleep(400); continue; }
    const crate = await page.$('.cell .gen, .cell.gen'); if (crate) { await crate.click().catch(() => { }); await sleep(400); continue; }
    await sleep(300);
  }
  function G_hasItems(p) { return p && p.length === 2 }
  R.trainCardInTutorial = trainSeen;
  for (let i = 0; i < 10; i++) { const x = await page.$('#reveal:not([hidden]) button, #scene:not([hidden]) #scNext, #lvlup:not([hidden]) button'); if (!x) break; await x.click(); await sleep(800); }
  await sleep(1500);
  R.afterTutorial = await page.evaluate(() => ({ tut: G.tut, gctx: G.gctx, guideOpen: !document.getElementById('guide').hidden, gT: document.getElementById('gT').textContent, lvl: G.lvl }));
  // contextual card after a short wait
  await page.evaluate(() => { lastAct = 0 }); await sleep(3500);
  R.ctxCard = await page.evaluate(() => ({ open: !document.getElementById('guide').hidden, title: document.getElementById('gT').textContent, btn: document.getElementById('gNext').textContent }));
  await hideAll();
  // --- XP curve and branch line
  R.need = await page.evaluate(() => [21, 25, 30, 40, 56].map(l => need(l)));
  R.brLv = await page.evaluate(() => BR_LV);
  // --- coins mean energy
  await page.evaluate(() => { G.lvl = 12; G.energy = 0; G.coins = 3000; persist(); render(); });
  await sleep(300);
  R.footer = await page.evaluate(() => (document.getElementById('e40Foot') || {}).textContent || null);
  R.next = await page.evaluate(() => nextList().slice(0, 3).map(x => x.t));
  if (R.footer) { await hideAll(); await page.click('#e40Foot'); await sleep(500); }
  R.afterFooterBuy = await page.evaluate(() => ({ energy: G.energy, coins: G.coins, sheetOpen: !document.getElementById('sheet').hidden }));
  await hideAll();
  await page.evaluate(() => { G.energy = 0; openNoEnergy(); });
  await sleep(400);
  R.noEnergyText = await page.evaluate(() => document.getElementById('sheet').innerText.replace(/\s+/g, ' ').slice(0, 400));
  await page.screenshot({ path: '' + require('os').tmpdir() + '/p1-noenergy.png' });
  await hideAll();
  // --- shared tick marker exists in CSS and rp scenes exist
  R.sharedCss = await page.evaluate(() => [...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => /\.need\.have\.shr/.test(r.selectorText || '')) } catch (e) { return false } }));
  R.sharedMarkers = await page.evaluate(() => { G.energy = 50; render(); return document.querySelectorAll('.need.shr').length; });
  R.rpScenes = await page.evaluate(() => ['rp6', 'rp12', 'rp18', 'rp24'].map(k => !!SCENES[k] && RP_LV.includes(+k.slice(2))));
  // --- story beat rp6 plays through storyTick
  await page.evaluate(() => { G.lvl = 6; G.rpT = 0; delete G.told.rp6; lastAct = 0; G.pendScn = []; });
  await page.evaluate(() => storyTick()); await sleep(600);
  R.rp6 = await page.evaluate(() => ({ scene: !document.getElementById('scene').hidden, text: document.getElementById('scText').textContent }));
  await hideAll();
  // --- Today labels
  await page.evaluate(() => { G.lvl = 14; render(); openGift('today'); });
  await sleep(500);
  R.todayButtons = await page.evaluate(() => [...document.querySelectorAll('#sheet button')].map(b => b.textContent.trim()).filter(Boolean));
  await page.screenshot({ path: '' + require('os').tmpdir() + '/p1-today.png' });
  R.errors = errs;
  console.log(JSON.stringify(R, null, 1));
  await ctx.close();
})();
