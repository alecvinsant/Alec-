// The daily mini crossword: five short words, its own state and streak, the weekly puzzle untouched, played by typing.
// Run: serve larkspur/www on port 8766, then: node tools/tests/p3-daily-crossword.test.js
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
  // puzzles for 14 days: always five words of six letters or fewer, fitting a 7 by 7 grid
  R.shapes = await page.evaluate(() => { const o = []; for (let d = 0; d < 14; d++) { const p = cwBuild('mini2026-12-' + (d + 1), { N: 7, max: 5, len: 6 }); o.push([p.words.length, Math.max(...p.words.map(w => w.w.length)), p.rows, p.cols]) } return o });
  const weeklyBefore = await page.evaluate(() => { cwNow(); return JSON.stringify(G.cw) });
  await page.evaluate(() => openBoard()); await sleep(300);
  await page.evaluate(() => [...document.querySelectorAll('#shB [data-board]')].find(b => /Daily crossword/.test(b.getAttribute('aria-label'))).click()); await sleep(300);
  R.opened = await page.evaluate(() => ({ title: $('#shT').textContent, cells: document.querySelectorAll('.cwc').length, stars: document.querySelectorAll('.cwstars i').length }));
  await page.screenshot({ path: path.join(os.tmpdir(), 'p3-mini.png') });
  const coins0 = await page.evaluate(() => G.coins);
  // type every word with the keyboard, word by word, through the clue list
  const words = await page.evaluate(() => cwDNow().words.map(w => ({ i: w.i, w: w.w })));
  for (const x of words) { await page.evaluate(i => { const l = document.querySelector('[data-cwl="' + i + '"]'); if (l) l.click() }, x.i); await sleep(80);
    for (const ch of x.w) { await page.keyboard.press(ch.toLowerCase()); await sleep(25) } }
  await sleep(300);
  R.after = await page.evaluate(c0 => ({ solved: G.cwd.solved.length, done: G.cwd.done, days: G.cwd.days, streak: G.cwd.streak, coinsGained: G.coins - c0, note: note.slice(0, 90) }), coins0);
  R.weeklyUntouched = await page.evaluate(b => JSON.stringify(G.cw) === b, weeklyBefore);
  // the next day: a new puzzle, the streak carries
  R.nextDay = await page.evaluate(() => { const y = new Date(Date.now() - 864e5); G.cwd.d = dayStr(y); cwPD = null; cwDNow(); return { d: G.cwd.d === dayStr(new Date()), solved: G.cwd.solved.length, streakKept: G.cwd.streak } });
  // a damaged save is cleaned
  R.norm = await page.evaluate(() => { const s = JSON.parse(JSON.stringify(G)); s.cwd = { solved: 3 }; return !('cwd' in norm(s)) });
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
