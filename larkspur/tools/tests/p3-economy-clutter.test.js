// Energy price growth, route prices from town income, free debris, the single combo counter and the top shelf.
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p3-economy-clutter.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  const hide = () => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#menu', '#help', '#title', '#confirm', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  const center = i => page.evaluate(i => { const r = document.querySelector('.cell[data-i="' + i + '"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2] }, i);
  const drag = async (a, b) => { await hide(); const [x1, y1] = await center(a), [x2, y2] = await center(b); await page.mouse.move(x1, y1); await page.mouse.down(); for (let k = 1; k <= 6; k++) await page.mouse.move(x1 + (x2 - x1) * k / 6, y1 + (y2 - y1) * k / 6); await page.mouse.up(); await sleep(120) };
  const R = {};
  await hide();
  R.energyPrices = await page.evaluate(() => { G.ebuy = { d: '', n: 0 }; const o = []; for (let k = 0; k < 8; k++) { o.push(ePrice()); G.ebuy.n++ } G.ebuy.n = 0; return o });
  R.route = await page.evaluate(() => ({ townRatePerHour: Math.round(townRate()), legs: [0, 1, 2].map(l => routeCost(5, l)), sameForRunZero: [0, 1, 2].map(l => routeCost(0, l)) }));
  // free debris
  R.debris = await page.evaluate(() => { G.energy = 0; const i = G.board.indexOf(null); G.board[i] = { deb: 1 }; render(); return i });
  await hide(); { const [x, y] = await center(R.debris); await page.mouse.click(x, y); await sleep(300) }
  R.debris = await page.evaluate(i => ({ cleared: !(G.board[i] && G.board[i].deb), energy: G.energy, note: note.slice(0, 60) }), R.debris);
  // combo counter: five quick merges by drag
  const pairs = await page.evaluate(() => { G.tut = 9; G.energy = 100; G.board = G.board.map(it => it && (it.g || it.bin) ? it : null); const f = []; G.board.forEach((x, i) => { if (!x) f.push(i) });
    const out = []; for (let k = 0; k < 5; k++) { G.board[f[2 * k]] = { c: 'wood', l: 1 + (k % 3) }; G.board[f[2 * k + 1]] = { c: 'wood', l: 1 + (k % 3) }; out.push([f[2 * k], f[2 * k + 1]]) } render(); return out });
  for (const [a, b] of pairs) await drag(a, b);
  R.combo = await page.evaluate(() => { const c = document.querySelector('#combo'); return { counter: c && c.classList.contains('on') ? c.innerText : null, counters: document.querySelectorAll('#combo').length, floatingComboLabels: document.querySelectorAll('.rise.cb').length } });
  await page.screenshot({ path: path.join(os.tmpdir(), 'p3-combo.png') });
  // top shelf: a tight yard with spare level 8 parts
  R.shelfIn = await page.evaluate(() => { G.ware = {}; window.__w = wanted; window.wanted = () => new Set(); const free = []; G.board.forEach((x, i) => { if (!x) free.push(i) });
    free.slice(0, free.length - 2).forEach((i, k) => { G.board[i] = k === 0 ? { c: 'wood', l: 8, gold: 1 } : k < 4 ? { c: 'tool', l: 8 } : { c: 'wood', l: 3 } }); render(); autoReturn(); render();
    return { ware: JSON.stringify(G.ware), goldenStayed: !!(G.board[free[0]] && G.board[free[0]].gold), note: note.slice(0, 80), freeAfter: G.board.filter(x => !x).length } });
  R.shelfOut = await page.evaluate(() => { G.board[G.board.findIndex(x => x && x.c === 'wood' && x.l === 3)] = null; window.wanted = () => new Set(['tool8']); autoReturn(); window.wanted = window.__w; return { ware: JSON.stringify(G.ware || {}), toolsOnBoard: G.board.filter(x => x && x.c === 'tool' && x.l === 8 && !x.gold).length, note: note.slice(0, 80) } });
  await page.evaluate(() => { openShed() }); await sleep(300);
  R.shedShows = await page.evaluate(() => { const b = document.querySelector('[data-ware]'); return b && b.getAttribute('aria-label') });
  if (R.shedShows) { await page.click('[data-ware]'); await sleep(300) }
  R.afterTake = await page.evaluate(() => JSON.stringify(G.ware || {}));
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
