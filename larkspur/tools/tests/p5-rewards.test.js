// Round 4 rewards: coin prizes measured in energy (R7.3) and fewer reward systems (R9):
// the wheel on day 7 of the gift, the bank as till upgrades, one weekly page for tasks, challenges and the festival,
// the fair stall on the order strip, one crossword row, and a Town Board of 8 rows.
// Run: serve larkspur/www on port 8766, then: node tools/tests/p5-rewards.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const fails = []; const ok = (c, m) => { if (!c) fails.push(m) };
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { const o = JSON.parse(s); o.wheel = { d: '2000-01-01', ad: 0, last: 2 }; localStorage.setItem('larkspur-save', JSON.stringify(o)); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  const hideAll = () => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  await hideAll();
  const R = {};
  // --- migration: a save from before the change keeps its unused free spin, once
  R.migrated = await page.evaluate(() => ({ spin: G.wheel && G.wheel.spin, ready: wheelReady() }));
  ok(R.migrated.spin === 1 && R.migrated.ready, 'old save should keep today\'s unused spin');
  // --- R7.3: coin prizes say what they are worth in energy and never fall under their floor
  R.worth = await page.evaluate(() => {
    const u = eUnit(), out = { unit: u, gifts: GIFTS.map((_, k) => giftAt(k).coins || 0), floors: GIFT_E.map(e => e ? rwRound(e / 40 * u) : 0), wheel: [wheelPrize('coins').coins, wheelPrize('coins2').coins] };
    out.text = wheelText(wheelPrize('coins')); out.lvl = G.lvl; return out });
  R.worth.gifts.forEach((c, k) => ok(!R.worth.floors[k] || c >= R.worth.floors[k], 'gift day ' + (k + 1) + ' under its floor'));
  ok(R.worth.wheel[0] >= R.worth.unit, 'small wheel coins under one energy buy');
  ok(/about \d+ energy/.test(R.worth.text), 'wheel coin text has no energy worth');
  // --- spin the migrated wheel from the Today page: then no free spin until the next day 7
  await page.evaluate(() => openGift()); await sleep(300);
  R.todaySecs = await page.evaluate(() => [...document.querySelectorAll('#shB h3.sec')].map(h => h.textContent));
  ok(R.todaySecs.includes('Lucky wheel') && R.todaySecs.length <= 4, 'Today should show the waiting spin and at most 4 sections');
  await page.click('#wheelGo'); await sleep(3800);
  R.afterSpin = await page.evaluate(() => ({ spin: G.wheel.spin, ready: wheelReady(), adOk: wheelAdOk(), won: !!document.querySelector('.wheelwon'), note }));
  ok(R.afterSpin.spin === 0 && !R.afterSpin.ready && R.afterSpin.won, 'spin should be used up and shown');
  // --- day 7 of the gift brings the next spin
  R.day7 = await page.evaluate(() => { const y = new Date(); y.setDate(y.getDate() - 1); G.gift = { next: 6, last: dayStr(y) }; G.wheel.d = '2000-01-01'; claimGift(false); return { spin: G.wheel.spin, ready: wheelReady(), note } });
  ok(R.day7.spin === 1 && /spin of the lucky wheel/.test(R.day7.note) && /about \d+ energy/.test(R.day7.note), 'day 7 should bring a spin and show coin worth');
  R.day1 = await page.evaluate(() => { G.wheel.spin = 0; const y = new Date(); y.setDate(y.getDate() - 1); G.gift = { next: 0, last: dayStr(y) }; claimGift(false); return { spin: G.wheel.spin } });
  ok(R.day1.spin === 0, 'day 1 should not bring a spin');
  await hideAll();
  // --- This week: tasks, challenges and the festival on one page; tasks and challenges earn tickets
  R.week = await page.evaluate(() => {
    const t = tasksToday(), w = weekNow(), f = festNow(); t.list[0].got = t.list[0].n; t.list[0].claimed = 0; if (t.list[0].k === 'high') t.list[0].got = 1;
    w.list[0].got = w.list[0].n; w.list[0].claimed = 0; const t0 = f.t;
    openBoard(); const rows = [...document.querySelectorAll('#shB .wk b')].map(b => b.textContent);
    openWeek(); const secs = [...document.querySelectorAll('#shB h3.sec')].map(h => h.textContent), title = $('#shT').textContent, back = !!$('#toToday');
    claimTask(0); const t1 = festNow().t; claimWeek(0); const t2 = festNow().t;
    return { rows, secs, title, back, task: t1 - t0, week: t2 - t1, stillWeek: $('#shT').textContent } });
  ok(R.week.rows.length <= 8 && R.week.rows.length >= 7, 'Town Board should have 7 rows, 8 during a fair; has ' + R.week.rows.length);
  ok(!R.week.rows.some(r => /Lucky wheel|Weekly festival|Parcels|Daily crossword|Weekly crossword|bank/.test(r)), 'folded rows still on the board');
  ok(/This week/.test(R.week.title) && R.week.back, 'This week page with a way back');
  ok(['Today', 'This week', 'Festival prizes'].every(x => R.week.secs.includes(x)), 'This week sections: ' + R.week.secs.join('/'));
  ok(R.week.task >= 10 && R.week.week >= 25, 'tickets from a task and a challenge: ' + R.week.task + ', ' + R.week.week);
  ok(/This week/.test(R.week.stillWeek), 'claiming stays on This week');
  // the festival button and the old task button land on the same page
  R.same = await page.evaluate(() => { openFest(); const a = $('#shT').textContent; openGift('tasks'); return [a, $('#shT').textContent] });
  ok(R.same.every(t => /This week/.test(t)), 'festival and tasks open This week');
  // collect every ready festival prize at once
  R.festAll = await page.evaluate(() => { const f = festNow(); f.t = festAt()[2]; f.got = []; openWeek(); const b = !!$('#festAll'); claimFestAll(); return { b, got: festNow().got.length } });
  ok(R.festAll.b && R.festAll.got === 3, 'collect-all should take 3 prizes');
  await page.screenshot({ path: path.join(os.tmpdir(), 'p5-week.png') });
  // --- till upgrades in place of the bank
  R.till = await page.evaluate(() => { openTill(); return { secs: [...document.querySelectorAll('#shB h3.sec')].map(h => h.textContent), rows: [...document.querySelectorAll('#shB .wk b')].map(b => b.textContent) } });
  ok(R.till.secs.includes('Till upgrades') && !R.till.secs.includes('Town bank') && R.till.rows.some(r => /Till size/.test(r)), 'till upgrades section');
  // --- crosswords: one board row, two tabs
  R.cw = await page.evaluate(() => { openCwD(); const a = !!document.querySelector('[data-cwm="w"]'); document.querySelector('[data-cwm="w"]').click(); const t = $('#shT').textContent; document.querySelector('[data-cwm="d"]').click(); return { a, t, back: $('#shT').textContent } });
  ok(R.cw.a && /Weekly crossword/.test(R.cw.t) && /Daily crossword/.test(R.cw.back), 'crossword tabs');
  await hideAll();
  // --- the fair stall on the order strip: a second run with the clock inside Winter Lights
  {
    const c2 = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
    await c2.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
    const p2 = c2.pages()[0]; p2.on('pageerror', e => errs.push(e.message));
    await p2.clock.install({ time: new Date(2026, 11, 20, 12, 0, 0) }); await p2.goto('http://localhost:8766/index.html'); await p2.clock.runFor(2500);
    await p2.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
    R.fair = await p2.evaluate(() => {
      const f = fairState(); if (!f) return { off: 1 }; const o = f.stall[0], i = G.board.findIndex(x => !x); G.board[i] = { c: o.c, l: o.l }; render();
      const card = document.querySelector('#orders .order.fair'), txt = card && card.textContent, rdy = card && card.classList.contains('ready');
      const r0 = f.r; card.querySelector('.btn').click(); openBoard(); const rows = [...document.querySelectorAll('#shB .wk b')].map(b => b.textContent);
      return { txt, rdy, ribbons: fairOn().r - r0, done: f.stall[0].done, rows } });
    ok(R.fair.txt && R.fair.rdy && R.fair.ribbons > 0 && R.fair.done === 1, 'stall card on the strip delivers: ' + JSON.stringify(R.fair));
    ok(R.fair.rows && R.fair.rows.length === 8, 'board during a fair should have 8 rows');
    await p2.evaluate(() => { $('#sheet').hidden = true; G.board[G.board.findIndex(x => !x)] = { c: fairOn().stall[1].c, l: fairOn().stall[1].l }; render() });
    await p2.screenshot({ path: path.join(os.tmpdir(), 'p5-strip.png') });
    await c2.close();
  }
  R.errors = errs; ok(!errs.length, 'page errors: ' + errs.join(' | '));
  R.fails = fails;
  console.log(JSON.stringify(R, null, 1));
  await ctx.close();
  process.exit(fails.length ? 1 : 0);
})();
