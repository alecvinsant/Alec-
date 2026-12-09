// Check for the shared-part marker (P1).
const { chromium } = require('playwright'); const fs = require('fs');
// Run: serve larkspur/www on port 8766 (python3 -m http.server 8766), then: node tools/tests/p1-shared-part.test.js
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const dir = fs.mkdtempSync(require('path').join(require('os').tmpdir(), 'lk-'));
  const ctx = await chromium.launchPersistentContext(dir, { viewport: { width: 390, height: 844 }, hasTouch: true });
  const page = ctx.pages()[0] || await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://localhost:8766/index.html'); await sleep(1500);
  const R = await page.evaluate(() => {
    G.tut = 9; G.lvl = 12; ['#sheet','#scene','#lvlup','#guide','#reveal'].forEach(q => document.querySelector(q).hidden = true);
    // one tool 3 on the board; card 2 (the Mill) asks for it, and so does a freight train
    G.board = G.board.map(x => x && x.g ? x : null); G.board[40] = { c: 'tool', l: 3 }; G.board[39] = { c: 'wood', l: 3 };
    G.train = { req: [['tool', 3]], until: Date.now() + 3600e3, pay: 50, zap: 5 }; render();
    const shr = [...document.querySelectorAll('.need.shr')];
    return { markers: shr.length, label: shr.map(e => e.getAttribute('aria-label')), style: shr[0] ? getComputedStyle(shr[0]).borderStyle : null };
  });
  await page.screenshot({ path: '' + require('os').tmpdir() + '/p1-shared.png' });
  R.errors = errs; console.log(JSON.stringify(R, null, 1)); await ctx.close();
})();
