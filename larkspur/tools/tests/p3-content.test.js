// County towns that restore as you deliver, the County Line finale, and the route postcard scenes.
// Run: serve larkspur/www on port 8766, then: node tools/tests/p3-content.test.js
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
  // a real county delivery through the card's button
  R.delivery = await page.evaluate(() => { G.ctown = {}; G.countyDone = 0; G.county = [{ t: 'Millbrook', req: [['wood', 5]], pay: 100, zap: 5 }]; G.ctown.Millbrook = 1;
    const i = G.board.indexOf(null); G.board[i] = { c: 'wood', l: 5 }; const c0 = G.coins; deliverCounty(0, null); return { count: G.ctown.Millbrook, stage: ctStage('Millbrook'), coinsGained: G.coins - c0, note: note.slice(note.indexOf('Millbrook has'), note.indexOf('Millbrook has') + 80) } });
  // every town to stage 5 by deliveries: the finale fires once
  R.finale = await page.evaluate(() => { const c0 = G.coins; let notes = []; COUNTY_TOWNS.forEach(t => { while (ctStage(t) < 5) { const n = ctownDeliver(t); if (/whole again/.test(n)) notes.push(n.slice(n.indexOf('Every'), n.indexOf('Every') + 70)) } });
    const again = ctownDeliver('Millbrook'); return { allLinked: COUNTY_TOWNS.every(t => ctStage(t) >= 5), countyDone: G.countyDone, finaleNotes: notes.length, text: notes[0], noRepeat: !/whole again/.test(again), coinsGained: G.coins - c0 } });
  await page.evaluate(() => openCounty()); await sleep(300);
  R.sheet = await page.evaluate(() => ({ title: $('#shT').textContent, towns: document.querySelectorAll('.ctt').length, mapLinks: document.querySelectorAll('.ctmap path[stroke="#5a3e28"]').length, line: document.querySelector('.ctmap + .hintline').textContent.slice(0, 60) }));
  // the board row
  await page.evaluate(() => openBoard()); await sleep(200);
  R.boardRow = await page.evaluate(() => { const r = [...document.querySelectorAll('#shB .wk')].find(w => /County towns/.test(w.textContent)); return r && r.querySelector('small').textContent });
  // postcards: twelve distinct scenes, shown once collected, hidden until then
  R.postcards = await page.evaluate(() => { const svgs = ROUTES.map((_, k) => pcScene(k)); G.cards = [0, 3]; openRoutes();
    return { distinct: new Set(svgs).size, shown: document.querySelectorAll('.pcard .pcsc').length, locked: document.querySelectorAll('.pcard.un').length, preview: !!document.querySelector('.pcwide svg') } });
  // a damaged county save is cleaned
  R.norm = await page.evaluate(() => { const s = JSON.parse(JSON.stringify(G)); s.ctown = [1, 2]; return !('ctown' in norm(s)) });
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
