// Round 4 town: parallax layers (R10), larger decorations that change the skyline (R10/R18c) and ambience per street (R13).
// Run: serve larkspur/www on port 8766, then: node tools/tests/p5-town.test.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = fs.readFileSync(path.join(__dirname, 'fixtures', 'late-save-L57.json'), 'utf8');
const fails = []; const ok = (c, m) => { if (!c) fails.push(m) };
(async () => {
  const ctx = await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(), 'lk-')), { viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lk-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('lk-seeded', '1') } }, save);
  const page = ctx.pages()[0]; const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(2000);
  await page.evaluate(() => ['#reveal', '#sheet', '#scene', '#lvlup', '#title', '#guide'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }));
  const R = {};
  // --- decorations: half as big again (wide ones capped), each with something on the skyline
  R.deco = await page.evaluate(() => {
    view = 0; G.decor = G.decor || {}; G.decor[0] = ['bench', 'flagpole', 'fountain', 'wagon', null, null, null]; drawTown();
    const ims = [...document.querySelectorAll('#town image.deco')].map(i => ({ w: +i.getAttribute('width'), h: +i.getAttribute('height') }));
    const sky = document.querySelector('#town .sky'), out = { ims, sky: !!sky, skyKids: sky ? sky.children.length : 0, flag: !!document.querySelector('#town .sky .sflag') };
    G.decor[0] = [null, null, null, null, null, null, null]; drawTown(); out.noneSky = !document.querySelector('#town .sky'); return out });
  ok(R.deco.ims.length === 4 && R.deco.ims[0].w === 51 && R.deco.ims[3].w === 66, 'decoration sizes ' + JSON.stringify(R.deco.ims));
  ok(R.deco.sky && R.deco.flag && R.deco.noneSky, 'skyline layer');
  // the skyline follows the season
  R.season = await page.evaluate(() => { G.decor[0] = ['bench', null, null, null, null, null, null]; const o = {}; for (const se of ['winter', 'spring', 'summer', 'autumn']) { seasonOf = () => se; drawTown(); o[se] = document.querySelector('#town .sky').innerHTML.length } return o });
  ok(new Set(Object.values(R.season)).size >= 2, 'season changes the skyline');
  // --- parallax: panning the town view moves the backdrop and the foreground by different amounts
  await page.evaluate(() => openTownView()); await sleep(700);
  R.par = [];
  for (const f of [0, .5, 1]) { await page.evaluate(f => { const sc = $('#townScroll'); sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) * f }, f); await sleep(150); R.par.push(await page.evaluate(() => [$('#townBk').style.transform, $('#townFg').style.transform])) }
  const nx = s => +(String(s).match(/translate3d\((-?[\d.]+)/) || [0, 0])[1];
  ok(nx(R.par[0][0]) < 0 && nx(R.par[2][0]) > 0 && nx(R.par[0][1]) > 0 && nx(R.par[2][1]) < 0 && Math.abs(nx(R.par[1][0])) < 3, 'parallax offsets ' + JSON.stringify(R.par));
  await page.evaluate(() => closeTownView()); await sleep(200);
  R.parOff = await page.evaluate(() => [$('#townBk').style.transform, $('#townFg').style.transform]);
  ok(R.parOff.every(x => x === ''), 'no parallax offset in the street strip');
  // the slide between streets parts the layers
  R.slide = await page.evaluate(() => { view = 0; drawTown(); $('#stNext').click(); const t = document.querySelector('#townScroll .tw'), a = getComputedStyle($('#townBk')).animationName, b = getComputedStyle($('#townFg')).animationName; return { cls: t.className, a, b, view } });
  ok(R.slide.a === 'pbr' && R.slide.b === 'pfr', 'slide layers ' + JSON.stringify(R.slide));
  // --- ambience: each street has its own sounds; a new street's sounds start soon
  R.amb = await page.evaluate(() => {
    const log = []; const v0 = voice, n0 = noise, s0 = swell, b0 = bell;
    voice = (bus, f, t, d, o) => log.push('v' + (o.type || 'sine')[0] + Math.round(f / 100)); noise = () => log.push('n'); swell = () => log.push('s'); bell = (f) => log.push('b' + Math.round(f / 100));
    const sig = {}; let seed = 3; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (const ph of ['day', 'night']) for (let k = 0; k < 6; k++) { log.length = 0; for (let i = 0; i < 40; i++) AMB_ST[k](0, r, ph); sig[ph + k] = [...new Set(log)].sort().join(' ') }
    voice = v0; noise = n0; swell = s0; bell = b0;
    view = 2; ambSndT = Date.now() + 60000; drawTown(); const soon = ambSndT - Date.now();
    return { sig, soon } });
  const days = [0, 1, 2, 3, 4, 5].map(k => R.amb.sig['day' + k]);
  ok(new Set(days).size === 6, 'six different day ambiences');
  ok(R.amb.sig.night3 !== R.amb.sig.night0 && R.amb.sig.night5 !== R.amb.sig.night0, 'harbor and lake nights differ from crickets');
  ok(R.amb.soon <= 1600, 'new street sounds start within 1.5 s');
  R.errors = errs; ok(!errs.length, 'page errors: ' + errs.join(' | '));
  R.fails = fails; console.log(JSON.stringify(R, null, 1));
  await ctx.close(); process.exit(fails.length ? 1 : 0);
})();
