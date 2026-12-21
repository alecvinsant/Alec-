// Q12 timers after the clock goes back; R16 menu groups; R12 town labels on a 320 px screen.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p4-small-fixes.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const URL = 'http://localhost:8766/index.html';
const hide = page => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide', '#menu'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
(async () => {
  const browser = await chromium.launch(); const R = {}; const errs = [];
  // ---- Q12: the clock moves back 34 hours, mid-game and across a restart
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
    const page = await ctx.newPage(); page.on('pageerror', e => errs.push(e.message));
    const T = Date.parse('2026-12-11T12:00:00Z'), ahead = T + 34 * 3600000;
    await page.clock.install({ time: ahead }); await page.goto(URL); await sleep(2500); await hide(page);
    await page.evaluate(() => { const n = Date.now(); G.train = null; G.req = null; G.nextTrain = n + 60000; G.wb = Object.assign(G.wb || {}, { done: 1, at: n + 8 * 60000 });
      G.welcome = { t: n }; G.con = G.con || { day: '', offers: [], active: [], seen: '' }; G.con.active = [{ tier: 'easy', dep: 5, req: [['wood', 3]], pay: 10, zap: 1, hrs: 6, until: n + 6 * 3600000 }]; persist(); render() });
    await page.clock.setSystemTime(T); await sleep(1600);
    R.midGame = await page.evaluate(() => { const n = Date.now(); return { trainIn_s: Math.round((G.nextTrain - n) / 1000), label: (document.querySelector('#trainT') || {}).textContent, benchIn_min: Math.round((G.wb.at - n) / 60000), contractIn_h: +((G.con.active[0].until - n) / 3600000).toFixed(2), welcomeStart_s: Math.round((G.welcome.t - n) / 1000) } });
    // a saved game from the "future" opened after the clock went back
    await page.evaluate(() => { const n = Date.now() + 34 * 3600000; G.nextTrain = n + 60000; G.ts = n; G.wb.at = n + 8 * 60000; G.con.active[0].until = n + 6 * 3600000; localStorage.setItem('larkspur-save', JSON.stringify(G)) });
    await page.reload(); await sleep(2500);
    R.afterRestart = await page.evaluate(() => { const n = Date.now(); return { trainIn_s: Math.round((G.nextTrain - n) / 1000), benchIn_min: Math.round((G.wb.at - n) / 60000), contractIn_h: +((G.con.active[0].until - n) / 3600000).toFixed(2), savedTsNotFuture: G.ts <= n + 1000 } });
    // normal timers are left alone
    R.untouched = await page.evaluate(() => { const n = Date.now(); G.nextTrain = n + 45000; clockClamp(); return Math.round((G.nextTrain - n) / 1000) });
    await ctx.close();
  }
  // ---- R16 and R12
  for (const w of [320, 390]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: w === 320 ? 568 : 844 } });
    await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
    const page = await ctx.newPage(); page.on('pageerror', e => errs.push(e.message));
    await page.goto(URL); await sleep(2500); await hide(page);
    R['labels' + w] = await page.evaluate(() => { const ls = [...document.querySelectorAll('#town .lbl:not(.nlbl)')].filter(l => getComputedStyle(l).display !== 'none' && getComputedStyle(l).visibility !== 'hidden');
      const px = ls.map(l => l.getBoundingClientRect().height); const boxes = ls.map(l => l.getBoundingClientRect()); let overlap = 0;
      for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j]; if (a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top && b.bottom > a.top) overlap++ }
      return { shown: ls.length, minHeightPx: px.length ? +Math.min(...px).toFixed(1) : null, overlaps: overlap, tapHint: !!document.querySelector('#town [data-b]') } });
    R['active' + w] = await page.evaluate(() => { const k = view * 8 + 3; G.done[k] = 0; render(); const a = activeOrders(); const l = [...document.querySelectorAll('#town .lbl')].filter(x => getComputedStyle(x).display !== 'none');
      return { activeHere: a.filter(i => Math.floor(i / 8) === view).map(i => BLD[i].n), shown: l.map(x => x.textContent), heightPx: l.length ? +l[0].getBoundingClientRect().height.toFixed(1) : null, tinyMode: document.documentElement.classList.contains('tinylbl') } });
    await page.screenshot({ path: path.join(os.tmpdir(), 'p4-town-' + w + '.png') });
    if (w === 390) {
      await page.click('#menuBtn'); await sleep(400);
      R.menu = await page.evaluate(() => [...document.querySelectorAll('#menu .msec, #menu .menulist > *')].filter(e => !e.hidden && e.offsetParent !== null).map(e => e.tagName === 'H3' ? '## ' + e.textContent : e.textContent.trim().slice(0, 34)));
      await page.screenshot({ path: path.join(os.tmpdir(), 'p4-menu.png') });
      R.menuButtonsWork = await page.evaluate(() => { $('#bigTxt').click(); const a = G.bigText; $('#bigTxt').click(); return a !== G.bigText });
    }
    await ctx.close();
  }
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await browser.close();
})();
