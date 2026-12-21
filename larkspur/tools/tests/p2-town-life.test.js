// Town life: walkers and passers-by, the sky, visible upgrades, the two new tunes and the ambient sounds.
// Uses a level 57 save from the playthrough (fixtures/late-save-L57.json).
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p2-town-life.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 1024, height: 768 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-test-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-test-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  const hide = () => page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#menu', '#help', '#title', '#confirm', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  await hide(); await page.mouse.click(5, 300); await hide();
  const R = {};
  R.level = await page.evaluate(() => G.lvl);
  // walkers: open the town view on Fairground Row and watch for 12 s
  await page.evaluate(() => { view = 1; drawTown(); openTownView() }); await sleep(300); await hide();
  const seen = new Set(); let maxN = 0;
  for (let k = 0; k < 24; k++) { await sleep(500); const w = await page.evaluate(() => [...document.querySelectorAll('#walk .wk')].map(e => e.dataset.who)); w.forEach(x => seen.add(x)); maxN = Math.max(maxN, w.length) }
  R.walkers = { max: maxN, seen: [...seen] };
  // a street with only one restored building still gets walkers, with no errors
  R.oneBuilding = await page.evaluate(async () => { const keep = G.done.slice(); for (let i = 16; i < 24; i++) G.done[i] = i === 18 ? 2 : 0; view = 2; drawTown(); lifeT = 0;
    for (let k = 0; k < 6; k++) { lifeT = 0; townLife(); await new Promise(r => setTimeout(r, 50)) } const n = document.querySelectorAll('#walk .wk').length; G.done = keep; view = 1; drawTown(); return n });
  // greet a passer-by
  const px = await page.evaluate(() => { const w = [...document.querySelectorAll('#walk .wk')].find(e => PASSERS[e.dataset.who]); if (!w) return null; hello(w); return note });
  R.passerHello = px;
  // upgrades: the art for each tier
  R.upgrades = await page.evaluate(() => { const out = {}; G.spruce = { 9: 2, 10: 2, 11: 3, 12: 5 };
    [9, 10, 11, 12].forEach(i => { const h = spruceArt(i); out[BLD[i].n] = { tier: sprLv(i), flag: h.includes('rflag'), smoke: h.includes('class="smk"') } }); drawTown(); return out });
  // the sky: balloon by day once 8 buildings are restored
  R.sky = await page.evaluate(() => { const real = dayPhase; window.dayPhase = () => 'day'; ambDraw(true); const r = { balloon: !!document.querySelector('#amb .bal'), clouds: document.querySelectorAll('#amb .cl').length, birds: document.querySelectorAll('#amb .bird').length };
    window.dayPhase = () => 'night'; ambDraw(true); r.balloonAtNight = !!document.querySelector('#amb .bal'); window.dayPhase = real; ambDraw(true); return r });
  await page.screenshot({ path: path.join(os.tmpdir(), 'p2-town.png') });
  // music: song choice and each tune scheduling without errors
  R.music = await page.evaluate(async () => {
    G.music = true; startMusic(); const out = { started: musOn, bus: musBus && +musBus.gain.value.toFixed(2) }; const real = dayPhase;
    const pick = (ph, v, cur, plays) => { window.dayPhase = () => ph; view = v; curSong = cur; return wantSong(plays) };
    out.choice = { night: pick('night', 0, 'day', 1), dawn: pick('dawn', 0, 'day', 1), fairDay: pick('day', 1, 'day', 1), dayAfter1: pick('day', 0, 'day', 1), dayAfter2: pick('day', 0, 'day', 2), mornThenDay: pick('day', 0, 'morn', 1) };
    window.dayPhase = real; out.counts = {};
    for (const k of ['morn', 'fair', 'eve', 'day']) { curSong = k; musIdx = 0; musT0 = AC.currentTime + .05; let n = 0; const S = SONGS[k];
      for (let i = 0; i < S.s.ev.length; i++) { S.play(S.s.ev[i], AC.currentTime + .1 + i * .001, S.spb, i % 3); n++ } out.counts[k] = { events: n, bars: S.s.len / (k === 'eve' ? 3 : 4) } }
    window.dayPhase = () => 'day'; ambSndT = 0; ambSound(); window.dayPhase = () => 'night'; ambSndT = 0; ambSound(); whistleT = 0; window.dayPhase = () => 'day'; ambSndT = 0; ambSound(); window.dayPhase = real;
    out.ambientRan = true; return out });
  await sleep(1500);
  // reduced motion: no walkers are added
  const ctx2 = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 1024, height: 768 }, reducedMotion: 'reduce' });
  await ctx2.addInitScript(s => { localStorage.setItem('larkspur-save', s) }, save);
  const p2 = ctx2.pages()[0]; p2.on('pageerror', e => errs.push('RM: ' + e.message)); await p2.goto('http://localhost:8766/index.html'); await sleep(2000);
  await p2.evaluate(() => { ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }); view = 1; openTownView() }); await sleep(5000);
  R.reducedMotionWalkers = await p2.evaluate(() => document.querySelectorAll('#walk .wk').length); await ctx2.close();
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
