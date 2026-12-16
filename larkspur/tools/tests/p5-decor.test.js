// Late coin sink: decoration prices stop rising at level 40 (5,000 to 20,000 coins), any standing decoration can be gilded
// from the golden-buildings level for its own price so it counts twice, and What's next points at both once coins build up.
// Energy must not change: no decoration or gold leaf gives or costs energy, and the energy price is untouched.
// Run: serve larkspur/www on port 8766, then: node tools/tests/p5-decor.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const fails = []; const ok = (c, m) => { if (!c) fails.push(m) };
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  const hideAll = () => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  await hideAll();
  const R = {};
  // --- prices: 5,000 to 20,000 from level 40 on, lower before; a fair decoration gilds for 15,000
  R.prices = await page.evaluate(() => { const at = L => { const o = G.lvl; G.lvl = L; const v = DECOR.filter(D => !D.ex).map(decoC); G.lvl = o; return v };
    const ex = DECOR.find(D => D.ex); return { l24: at(24), l40: at(40), l57: at(57), ex: ex ? decoC(ex) : null, dgild: G.dgild } });
  ok(R.prices.l40[0] === 5000 && R.prices.l40[R.prices.l40.length - 1] === 20000, 'level 40 prices should run 5,000 to 20,000');
  ok(JSON.stringify(R.prices.l57) === JSON.stringify(R.prices.l40), 'prices should stop rising at level 40');
  ok(R.prices.l24[0] < 5000 && R.prices.l24[R.prices.l24.length - 1] < 20000, 'prices before level 40 should be lower');
  ok(R.prices.ex === 15000, 'a fair decoration should gild for 15,000');
  ok(R.prices.dgild && typeof R.prices.dgild === 'object', 'an old save should get an empty gold-leaf record');
  // --- energy before anything is bought
  const e0 = await page.evaluate(() => ({ energy: G.energy, ebuy: JSON.stringify(G.ebuy), price: ePrice() }));
  // --- buy a bench in spot 1 of Front Street
  R.buy = await page.evaluate(() => { G.coins = 50000; decoSlot = 0; openDecor(0); const b = document.querySelector('#shB [data-deco="bench"]'); const t = b && b.textContent;
    const hadGild = !!document.querySelector('#decoGild'); b.click(); return { t, hadGild, coins: G.coins, spot: G.decor[0][0] } });
  ok(R.buy.t === '5,000 coins' && R.buy.coins === 45000 && R.buy.spot === 'bench', 'bench should cost 5,000 at level 57: ' + JSON.stringify(R.buy));
  ok(!R.buy.hadGild, 'an empty spot should not offer gold leaf');
  // --- gild it: same price, counts twice, glows in the town and on the spot button
  await sleep(300);
  R.gild = await page.evaluate(() => { decoSlot = 0; openDecor(0); const g = document.querySelector('#decoGild'); const t = g && g.textContent; const m0 = decoMul(0); g.click();
    return { t, m0, m1: decoMul(0), coins: G.coins, on: dgOn(0, 0), btn: !!document.querySelector('#shB .dslots button.gd'), lead: document.querySelector('#shB p').textContent } });
  ok(R.gild.t === '5,000 coins' && R.gild.coins === 40000 && R.gild.on, 'gilding the bench should cost 5,000: ' + JSON.stringify(R.gild));
  ok(Math.abs(R.gild.m0 - 1.05) < 1e-9 && Math.abs(R.gild.m1 - 1.10) < 1e-9, 'a gilded decoration should count twice');
  ok(R.gild.btn && /1 gilded/.test(R.gild.lead) && /10% more now/.test(R.gild.lead), 'the sheet should show the gilded spot: ' + R.gild.lead);
  await hideAll(); await page.evaluate(() => render()); await sleep(200);
  R.town = await page.evaluate(() => document.querySelectorAll('#town image.deco.gild').length);
  ok(R.town >= 1, 'the town should draw the gilded decoration');
  // --- swapping keeps the gold; clearing keeps it for the next decoration
  R.swap = await page.evaluate(() => { decoSlot = 0; openDecor(0); document.querySelector('#shB [data-deco="statue"]').click();
    const a = { coins: G.coins, spot: G.decor[0][0], on: dgOn(0, 0), note }; decoSlot = 0; clearDeco(); a.clear = note; a.after = dgOn(0, 0); return a });
  ok(R.swap.spot === 'statue' && R.swap.on && R.swap.coins === 20000 && /gilded/i.test(R.swap.note), 'a statue in a gilded spot should be gilded: ' + JSON.stringify(R.swap));
  ok(/gold leaf stays/.test(R.swap.clear) && R.swap.after, 'clearing should keep the gold leaf for the spot');
  // --- a won fair decoration is placed free, whatever the coins
  R.fair = await page.evaluate(() => { const D = DECOR.find(x => x.ex); if (!D) return null; G.decoOwn = Object.assign(G.decoOwn || {}, { [D.k]: 1 }); G.coins = 0; decoSlot = 1; openDecor(0); buyDeco(D.k); return { spot: G.decor[0][1], k: D.k, coins: G.coins } });
  ok(!R.fair || (R.fair.spot === R.fair.k && R.fair.coins === 0), 'a won fair decoration should be placed free');
  // --- below the golden-buildings level: no gold leaf
  R.early = await page.evaluate(() => { const o = G.lvl; G.lvl = GILD_LV - 1; G.coins = 50000; decoSlot = 1; openDecor(0); const r = { row: !!document.querySelector('#decoGild'), hint: /At level \d+ you can gild/.test(document.querySelector('#shB').textContent) };
    gildDeco(); r.on = dgOn(0, 1); G.lvl = o; return r });
  ok(!R.early.row && R.early.hint && !R.early.on, 'gold leaf should wait for level ' + 38);
  await hideAll();
  // --- What's next: an empty spot first, then gold leaf, never more than half the coins
  R.next = await page.evaluate(() => {
    const pick = () => { const x = nextList().find(i => /^Decorate |^Gild the /.test(i.t)); return x ? x.t + ' | ' + x.d : null };
    G.energy = 50; G.coins = 50000; const a = pick();
    for (let k = 0; k < NS; k++) G.decor[k] = Array(DECO_SLOTS).fill('bench'); G.dgild = {};
    G.coins = 12000; const b = pick(); G.coins = 8000; const c = pick(); return { a, b, c } });
  ok(/^Decorate Front Street \| A lantern statue for 20,000/.test(R.next.a || ''), 'Next should suggest the best decoration for half the coins: ' + R.next.a);
  ok(/^Gild the park bench on Front Street \| For 5,000 coins/.test(R.next.b || ''), 'Next should suggest gold leaf once the spots are full: ' + R.next.b);
  ok(R.next.c === null, 'Next should keep half the coins in hand: ' + R.next.c);
  // --- the Go button opens the right spot
  R.go = await page.evaluate(() => { G.coins = 12000; openNext(); const i = NEXT_GO.length && nextList().findIndex(x => /^Gild the /.test(x.t)); NEXT_GO[i](); return { title: document.querySelector('#shT').textContent, slot: decoSlot, gild: !!document.querySelector('#decoGild') } });
  ok(/Decorate Front Street/.test(R.go.title) && R.go.slot === 0 && R.go.gild, 'Go should open the spot to gild: ' + JSON.stringify(R.go));
  // --- energy never moved
  const e1 = await page.evaluate(() => ({ energy: G.energy, ebuy: JSON.stringify(G.ebuy), price: ePrice() }));
  ok(e1.ebuy === e0.ebuy && e1.price === e0.price, 'decorations should not touch the energy price');
  R.eSeq = await page.evaluate(() => { const o = G.ebuy; const v = [0, 1, 2, 3].map(n => { G.ebuy = { d: dayStr(new Date()), n }; return ePrice() }); G.ebuy = o; return v });
  ok(R.eSeq[1] / R.eSeq[0] > 1.4 && R.eSeq[1] / R.eSeq[0] < 1.6, 'energy price should still rise by half with each buy: ' + R.eSeq);
  // --- saved and loaded
  await page.evaluate(() => { G.dgild = { 2: [0, 0, 1, 0, 0, 0, 0] }; persist() }); await sleep(300);
  await page.reload(); await sleep(2000);
  R.saved = await page.evaluate(() => ({ on: dgOn(2, 2), mul: decoMul(16) }));
  ok(R.saved.on && Math.abs(R.saved.mul - 1.40) < 1e-9, 'gold leaf should survive a reload: ' + JSON.stringify(R.saved));
  R.errs = errs; ok(!errs.length, 'page errors: ' + errs.join(' | '));
  console.log(JSON.stringify(R, null, 1)); console.log(fails.length ? 'FAIL\n' + fails.join('\n') : 'PASS');
  await ctx.close(); process.exit(fails.length ? 1 : 0);
})();
