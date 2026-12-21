// December 20 round: one-tap collecting on the Town Board, "1 coin", achievement counts, whole-number rates,
// the crossword removed, Biscuit, a calmer first day, civic art and the county vista, and the volume sliders.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p6-polish.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const URL = 'http://localhost:8766/index.html';
const hide = page => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide', '#menu'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
const fails = []; const ok = (c, m) => { if (!c) fails.push(m) };
(async () => {
  const browser = await chromium.launch(); const R = {}; const errs = [];
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = await ctx.newPage(); page.on('pageerror', e => errs.push(e.message));
  await page.goto(URL); await sleep(2500); await hide(page);

  // ---- one-tap collecting: gift, till and achievements are taken on the board, which stays open
  R.collect = await page.evaluate(() => {
    G.gift = { next: 2, last: '' }; G.till = 500; G.tillT = Date.now();
    const a = ACH.find(x => achAt(x) < x.t.length); G.stats[a.k] = 1e9; if (a.k === 'bld') { } // make one achievement ready
    openBoard(); const out = {};
    const click = t => { const b = [...document.querySelectorAll('#shB [data-board]')].find(x => x.getAttribute('aria-label').includes(t)); if (!b) return 'no button'; const lbl = b.textContent; b.click(); return lbl };
    let c0 = G.coins; out.gift = { btn: click('Daily gift'), title: $('#shT').textContent, gained: G.coins - c0, stillReady: giftInfo().ready };
    c0 = G.coins; out.till = { btn: click('Town till'), title: $('#shT').textContent, gained: G.coins - c0, left: Math.floor(G.till) };
    const r0 = ACH.reduce((s, x) => s + achAt(x), 0); out.ach = { btn: click('Achievements'), title: $('#shT').textContent, claimed: ACH.reduce((s, x) => s + achAt(x), 0) - r0 };
    out.achLeft = ACH.filter(achReadyOne).length; out.note = note; return out });
  ok(R.collect.gift.btn === 'Collect' && R.collect.gift.title === 'Town Board' && R.collect.gift.gained > 0 && !R.collect.gift.stillReady, 'gift collected on the board: ' + JSON.stringify(R.collect.gift));
  ok(R.collect.till.btn === 'Collect' && R.collect.till.title === 'Town Board' && R.collect.till.gained >= 500, 'till collected on the board: ' + JSON.stringify(R.collect.till));
  ok(R.collect.ach.btn === 'Collect' && R.collect.ach.title === 'Town Board' && R.collect.ach.claimed >= 1 && R.collect.achLeft === 0, 'achievements collected on the board: ' + JSON.stringify(R.collect.ach));
  // a row with nothing ready still opens its page
  R.view = await page.evaluate(() => { openBoard(); const b = [...document.querySelectorAll('#shB [data-board]')].find(x => /Daily gift/.test(x.getAttribute('aria-label'))); b.click(); return $('#shT').textContent });
  ok(/Today/.test(R.view), 'View still opens the page: ' + R.view);
  // This week: every ready task and challenge in one tap
  R.week = await page.evaluate(() => { const t = tasksToday(); t.list.forEach(x => { x.got = x.k === 'high' ? 1 : x.n; x.claimed = 0 }); t.chest = 0; openBoard();
    const b = [...document.querySelectorAll('#shB [data-board]')].find(x => /This week/.test(x.getAttribute('aria-label'))); const lbl = b.textContent; b.click();
    return { lbl, title: $('#shT').textContent, unclaimed: tasksToday().list.filter(x => !x.claimed).length, chest: tasksToday().chest, note } });
  ok(R.week.lbl === 'Collect' && R.week.title === 'Town Board' && R.week.unclaimed === 0 && R.week.chest === 1, 'This week collected in one tap: ' + JSON.stringify(R.week));

  // ---- text: "1 coin", achievements counted as reached, whole-number rates
  R.text = await page.evaluate(() => { G.till = 1; openBoard(); const till = [...document.querySelectorAll('#shB .wk')].map(w => w.textContent).find(t => /Town till/.test(t));
    const reached = ACH.reduce((a, x) => a + x.t.filter(v => achVal(x.k) >= v).length, 0); const achRow = [...document.querySelectorAll('#shB .wk')].map(w => w.textContent).find(t => /Achievements/.test(t));
    return { till, achRow, reached, rate: [fmtRate(6.8), fmtRate(0.4), fmtRate(12.3)] } });
  ok(/1 coin in the till/.test(R.text.till) && !/1 coins/.test(R.text.till), '1 coin: ' + R.text.till);
  ok(R.text.reached > 0 && R.text.achRow.includes(R.text.reached + ' of '), 'achievements count reached ones: ' + R.text.achRow);
  ok(R.text.rate.join() === '7,0.4,12', 'whole-number rates: ' + R.text.rate);

  // ---- the crossword is gone, and an old save that has crossword data still loads
  R.cw = await page.evaluate(() => ({ fn: typeof openCw, save: 'cw' in G || 'cwd' in G }));
  ok(R.cw.fn === 'undefined' && !R.cw.save, 'crossword removed: ' + JSON.stringify(R.cw));

  // ---- Q3: the county town is Ashford now, and an old save's Silver Lake deliveries move across
  R.ashford = await page.evaluate(() => { const s = JSON.parse(JSON.stringify(G)); s.ctown = { 'Silver Lake': 7, Millbrook: 2 }; s.county = [{ t: 'Silver Lake', req: [['wood', 5]], pay: 10, zap: 5 }];
    localStorage.setItem('larkspur-save', JSON.stringify(s)); return { towns: COUNTY_TOWNS.includes('Silver Lake'), ashford: COUNTY_TOWNS.includes('Ashford') } });
  await page.reload(); await sleep(2500); await hide(page);
  R.ashford2 = await page.evaluate(() => ({ ct: G.ctown, order: G.county.map(o => o.t) }));
  ok(!R.ashford.towns && R.ashford.ashford && R.ashford2.ct.Ashford === 7 && !('Silver Lake' in R.ashford2.ct) && !R.ashford2.order.includes('Silver Lake'), 'Ashford: ' + JSON.stringify([R.ashford, R.ashford2]));
  // ---- Q2: the backdrop fades into the town view's sky; the strip is unchanged
  R.seam = await page.evaluate(() => { view = 5; render(); openTownView(); const a = !!document.querySelector('#townBk image[mask]'); closeTownView(); render(); return { inView: a, inStrip: !!document.querySelector('#townBk image[mask]') } });
  ok(R.seam.inView && !R.seam.inStrip, 'backdrop fade only in the town view: ' + JSON.stringify(R.seam));
  // ---- R6: one tip a session
  R.tip = await page.evaluate(() => { tipPick = null; const a = tipNow(); const t0 = Date.now; Date.now = () => t0() + 5 * 60000; const b = tipNow(); Date.now = t0; return a === b });
  ok(R.tip, 'the tip stays put for the session');
  // ---- R4: Biscuit sits by the street once the tutorial is done, with a fetch ready once a day
  R.bisc = await page.evaluate(() => { G.fetchD = ''; render(); const b = $('#bisc'); const before = { shown: !b.hidden, dot: !b.querySelector('.bdot').hidden };
    b.click(); return { before, after: { dot: !b.querySelector('.bdot').hidden, ready: fetchReady() }, note } });
  ok(R.bisc.before.shown && R.bisc.before.dot && !R.bisc.after.dot && !R.bisc.after.ready && /Biscuit fetched/.test(R.bisc.note), 'Biscuit fetch: ' + JSON.stringify(R.bisc));
  // ---- R7: finished civic projects show on every street; the town view shows the county towns
  R.civic = await page.evaluate(() => { const c0 = G.civic; G.civic = { k: 8, s: 0 }; const n = [0, 1, 2, 3, 4].map(v => (civicArt(v).match(/class="cv/g) || []).length); G.civic = c0; return n });
  ok(R.civic.every(n => n >= 2), 'civic art on each street: ' + R.civic);
  R.vista = await page.evaluate(() => { openTownView(); const v = $('#tvVista svg'); const r = { vista: !!v, h: v ? Math.round(v.getBoundingClientRect().height) : 0, towns: COUNTY_TOWNS.map(t => ctownSvg(t).length > 500) }; closeTownView(); return r });
  ok(R.vista.vista && R.vista.h > 40 && R.vista.towns.every(Boolean), 'county vista and town drawings: ' + JSON.stringify(R.vista));
  // ---- R13: music, effects and town-sound sliders; saved, and a bad value in a save is put right
  await page.mouse.click(5, 300); await sleep(300); await hide(page);
  R.vol = await page.evaluate(() => { audio(); const el = $('#volM'), ea = $('#volA'); el.value = 40; el.dispatchEvent(new Event('input')); el.dispatchEvent(new Event('change'));
    ea.value = 0; ea.dispatchEvent(new Event('input')); ea.dispatchEvent(new Event('change'));
    const saved = JSON.parse(localStorage.getItem('larkspur-save')).vol; return { vol: G.vol, saved, amb: !!ambBus, quietAmb: (ambSndT = 0, ambSound(), ambSndT === 0), label: $('#volMT').textContent } });
  ok(R.vol.vol.m === .4 && R.vol.saved && R.vol.saved.m === .4 && R.vol.saved.a === 0 && R.vol.amb && R.vol.quietAmb && R.vol.label === '40%', 'volume sliders: ' + JSON.stringify(R.vol));
  R.vol2 = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('larkspur-save')); s.vol = { m: 5, s: 'x', a: -1 }; localStorage.setItem('larkspur-save', JSON.stringify(s)); return load().vol });
  ok(R.vol2 && R.vol2.m === 1 && R.vol2.s === 1 && R.vol2.a === 0, 'a bad volume in a save is clamped: ' + JSON.stringify(R.vol2));
  R.warm = await page.evaluate(() => ['fiddle', 'epiano', 'ubass'].every(f => typeof window[f] === 'function') && SONGS.day.trim > 0);
  ok(R.warm, 'warm instruments are in');
  await page.screenshot({ path: path.join(os.tmpdir(), 'p6-board.png') });
  await ctx.close();
  // ---- a fresh game: Biscuit in the opening scene; his first fetch is a part for an order; level 5 brings a wheel spin; level 8 has no unlock card
  {
    const c2 = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p2 = await c2.newPage(); p2.on('pageerror', e => errs.push(e.message));
    await p2.goto(URL); await sleep(2500);
    R.fresh = await p2.evaluate(() => ({ intro: SCENES.intro.some(l => l[0] === 'biscuit'), hiddenInTut: $('#bisc').hidden }));
    R.fresh2 = await p2.evaluate(() => { G.tut = 9; G.board = G.board.map(x => x && x.g ? x : null); G.fetchD = ''; G.fetchN = 0; render(); const n0 = G.board.filter(Boolean).length + G.pending.length; biscTap();
      return { note, added: G.board.filter(Boolean).length + G.pending.length - n0 } });
    ok(R.fresh.intro && R.fresh.hiddenInTut && R.fresh2.added === 1 && /level \d .* for the /.test(R.fresh2.note), 'first fetch is a part for an order: ' + JSON.stringify([R.fresh, R.fresh2]));
    R.wheel = await p2.evaluate(() => { G.lvl = 4; G.xp = need(4) - 1; G.wheel = null; addXP(5); return { lvl: G.lvl, spin: wheelReady() } });
    ok(R.wheel.lvl === 5 && R.wheel.spin, 'a free spin with the wheel unlock: ' + JSON.stringify(R.wheel));
    R.quiet = await p2.evaluate(() => new Promise(res => { lvPend = null; G.lvl = 7; G.xp = need(7) - 1; addXP(5); setTimeout(() => { lastAct = 0; ['#lvlup', '#scene', '#reveal', '#sheet'].forEach(q => $(q).hidden = true); showLevel(); const b = $('#lvbanner');
      res({ lvl: G.lvl, card: !$('#lvlup').hidden, banner: b && !b.hidden ? b.textContent : null }) }, 700) }));
    ok(R.quiet.lvl === 8 && !R.quiet.card && /Festival tickets/.test(R.quiet.banner || ''), 'level 8 is a banner with a line, not a card: ' + JSON.stringify(R.quiet));
    R.cards = await p2.evaluate(() => { let n = 0; for (let l = 3; l < 14; l++) n += ulk(l).filter(k => !QUIET[k]).length; return n });
    ok(R.cards <= 7, 'at most 7 unlock cards before level 14: ' + R.cards);
    await c2.close();
  }
  await browser.close();
  console.log(JSON.stringify({ R, errors: errs, fails }, null, 1));
  process.exit(fails.length || errs.length ? 1 : 0);
})();
