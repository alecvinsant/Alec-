// Workbench (L22), steam (L41), the late XP curve and the free decoration on level-up, driven through real drags and taps.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p2-mechanics.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(1500);
  const R = {}, ok = (k, v) => { R[k] = v; };
  const hide = () => page.evaluate(() => ['#sheet', '#scene', '#lvlup', '#guide', '#reveal', '#help', '#confirm', '#title', '#menu'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  const center = i => page.evaluate(i => { const r = document.querySelector('.cell[data-i="' + i + '"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }, i);
  const drag = async (a, b) => { await hide(); const [x1, y1] = await center(a), [x2, y2] = await center(b); await page.mouse.move(x1, y1); await page.mouse.down(); for (let k = 1; k <= 8; k++) await page.mouse.move(x1 + (x2 - x1) * k / 8, y1 + (y2 - y1) * k / 8); await page.mouse.up(); await sleep(250); };
  const tapCell = async i => { await hide(); const [x, y] = await center(i); await page.mouse.click(x, y); await sleep(250); };
  const info = () => page.evaluate(() => (document.querySelector('#info') || {}).innerText || '');

  // 1. XP curve
  ok('need', await page.evaluate(() => ({ 10: need(10), 20: need(20), 30: need(30), 40: need(40), 50: need(50), 56: need(56) })));

  // 2. Workbench at L22: a job appears with a card
  await hide(); await page.evaluate(() => { G.tut = 9; G.lvl = 22; G.xp = 0; G.wb = null; G.wbN = 0; G.board = G.board.map(it => it && it.g ? it : null);
    const ch = chainsIn(G); while (ch.length < 2) { const c = Object.keys(CH).find(k => !ch.includes(k) && !evLine(k)); G.board[G.board.indexOf(null)] = { g: c }; ch.push(c) }
    G.seenGuide = Object.assign(G.seenGuide || {}, {}); render(); });
  await hide(); await page.evaluate(() => render());
  const job = await page.evaluate(() => G.wb); ok('job', job);
  await sleep(2500); ok('guideQueued', await page.evaluate(() => !!(G.gtip && G.gtip.bench)));
  await hide();
  ok('card21_hidden_at_21', await page.evaluate(() => { const s = G.lvl; G.lvl = 21; render(); const h = !document.querySelector('.order.wb'); G.lvl = s; render(); return h }));
  ok('card', await page.evaluate(() => { const c = document.querySelector('.order.wb'); return c && c.innerText.replace(/\s+/g, ' ') }));
  // put the two parts on the board, far apart
  const [ia, ib] = await page.evaluate(() => { const j = G.wb, f = []; for (let i = G.board.length - 1; i >= 0 && f.length < 2; i--) if (!G.board[i]) f.push(i);
    G.board[f[0]] = { c: j.a[0], l: j.a[1] }; G.board[f[1]] = { c: j.b[0], l: j.b[1] }; render(); return f });
  ok('assembleBtn', await page.evaluate(() => { const b = document.querySelector('.order.wb .btn'); return b && b.textContent }));
  await drag(ia, ib);
  ok('assembled', await page.evaluate(i => G.board[i], ib)); ok('noteAfterAssemble', await page.evaluate(() => note));
  ok('deliverBtn', await page.evaluate(() => { const b = document.querySelector('.order.wb .btn'); return b && { t: b.textContent, dis: b.disabled } }));
  await page.screenshot({ path: path.join(os.tmpdir(), 'p2-wb-ready.png') });
  const before = await page.evaluate(() => ({ coins: G.coins, xp: G.xp, lvl: G.lvl }));
  await hide(); await page.$eval('.order.wb .btn', b => b.click()); await sleep(500);
  const after = await page.evaluate(() => ({ coins: G.coins, xp: G.xp, lvl: G.lvl, wb: G.wb, wbN: G.wbN }));
  ok('deliver', { before, after, note: await info() });
  await hide(); await page.evaluate(() => render());
  ok('cooldownCard', await page.evaluate(() => { const c = document.querySelector('.order.wb'); return c && c.innerText.replace(/\s+/g, ' ') }));
  // after the gap a new job comes, a level higher band from L30
  ok('nextJob', await page.evaluate(() => { G.wb.at = Date.now() - 1; G.lvl = 38; render(); return G.wb }));
  // orphan: an assembly with no job splits on a second tap
  const orphan = await page.evaluate(() => { const i = G.board.indexOf(null); G.board[i] = { a: 'tool3+wood3', n: 'Workbench kit' }; render(); return i });
  await tapCell(orphan); const n1 = await info(); await tapCell(orphan);
  ok('orphan', { n1, n2: await info(), cell: await page.evaluate(i => G.board[i], orphan) });

  // 3. Steam at L41: coal merges, stokes a crate, boosted taps
  await page.evaluate(() => { G.lvl = 41; G.energy = 100; G.board = G.board.map(it => it && it.g ? it : null); const f = []; for (let i = G.board.length - 1; i >= 0 && f.length < 2; i--) if (!G.board[i]) f.push(i);
    G.board[f[0]] = { coal: 1 }; G.board[f[1]] = { coal: 1 }; window.__f = f; render() });
  const f = await page.evaluate(() => window.__f);
  await page.screenshot({ path: path.join(os.tmpdir(), 'p2-coal.png') });
  await drag(f[0], f[1]); ok('coalMerge', { cell: await page.evaluate(i => G.board[i], f[1]), note: await info() });
  const crate = await page.evaluate(() => G.board.findIndex(it => it && it.g && !evLine(it.g)));
  await drag(f[1], crate); ok('stoked', { crate: await page.evaluate(i => G.board[i], crate), note: await info(),
    badge: await page.evaluate(i => { const b = document.querySelector('.cell[data-i="' + i + '"] .stm'); return b && b.textContent }, crate) });
  await page.screenshot({ path: path.join(os.tmpdir(), 'p2-stoked.png') });
  // compare part levels: 40 plain taps vs the stoked taps
  const lv = await page.evaluate(async i => { const g = G.board[i].g, base = G.board.map(it => it ? 1 : 0); const out = { stoked: [], plain: [] };
    const run = (k, arr) => { for (let t = 0; t < k; t++) { const b = G.board.slice(); spawn(i); const n = G.board.findIndex((it, j) => it && !b[j]); if (n >= 0) { arr.push(G.board[n].l); G.board[n] = null } } };
    G.energy = 999; run(G.board[i].st, out.stoked); out.stLeft = G.board[i].st || 0; run(40, out.plain); return out }, crate);
  const avg = a => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
  ok('spawnLevels', { stokedAvg: avg(lv.stoked), plainAvg: avg(lv.plain), stokedN: lv.stoked.length, stLeft: lv.stLeft });

  // 4. Free decoration at level-up from 27
  await page.evaluate(() => { for (let i = 0; i < 16; i++) G.done[i] = 2; G.seen = G.seen || {}; render() }); await sleep(2000); await hide();
  await page.evaluate(() => { const sc = document.querySelector('#scene'); sc.hidden = true; if (typeof play === 'function') window.play = () => {} });
  ok('levelGift', await page.evaluate(async () => { ['#sheet','#scene','#lvlup','#guide'].forEach(q => document.querySelector(q).hidden = true); G.lvl = 30; G.decor = {}; const sd = []; for (let k = 0; k < NS; k++) sd.push(streetDone(k));
    G.xp = need(30) - 1; addXP(5); return { lvl: G.lvl, decor: JSON.stringify(G.decor), streetsDone: sd.filter(Boolean).length } }));
  await sleep(2500); ok('lvlupCard', await page.evaluate(() => { const e = document.querySelector('#lvlup'), b = document.querySelector('#lvbanner'); return { busy: ['#reveal','#sheet','#scene','#lvlup','#menu','#help','#title','#confirm','#cloudq','#ad','#pay','#remq','#guide'].filter(q => { const x = document.querySelector(q); return x && !x.hidden }), card: e && !e.hidden ? e.innerText.replace(/\s+/g, ' ').slice(0, 300) : 'hidden', banner: b && !b.hidden ? b.innerText : 'none' } }));
  // a level with an unlock shows the card with the decoration line
  ok('lvlupCard35', await page.evaluate(async () => { document.querySelector('#lvlup').hidden = true; G.lvl = 35; G.xp = need(35) - 1; addXP(5); await new Promise(r => setTimeout(r, 2500)); const e = document.querySelector('#lvlup'); return e && !e.hidden ? e.innerText.replace(/\s+/g, ' ').slice(0, 400) : 'hidden' }));
  await page.screenshot({ path: path.join(os.tmpdir(), 'p2-lvlup.png') });
  // the guide cards render
  ok('guides', await page.evaluate(() => GUIDE.filter(g => g.k === 'bench' || g.k === 'steam').map(g => g.k)));
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
