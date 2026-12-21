// Load a save fixture at several widths; report whether every top-bar button is fully on screen.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [, , WWW, SAVE, SHOT] = process.argv;
(async () => { const b = await chromium.launch(); const sv = fs.readFileSync(SAVE, 'utf8');
  for (const w of [375, 390, 430]) {
    const ctx = await b.newContext({ viewport: { width: w, height: w === 375 ? 667 : 844 }, hasTouch: true, isMobile: true });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.clock.install({ time: JSON.parse(sv).ts + 60000 });
    await p.addInitScript(s => { if (!localStorage.getItem('seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('seeded', '1'); } }, sv);
    await p.goto('file://' + path.resolve(WWW, 'index.html')); await p.clock.runFor(2500);
    const r = await p.evaluate(() => { document.querySelectorAll('.modal').forEach(m => m.hidden = true); $('#scene').hidden = true; $('#sheet').hidden = true; render();
      const bar = document.querySelector('header.bar'); const ids = ['refill', 'shopBtn', 'shedBtn', 'giftBtn', 'menuBtn'];
      return { cls: bar.className, vw: innerWidth, off: ids.filter(id => { const r = document.getElementById(id).getBoundingClientRect(); return r.right > innerWidth || r.left < 0; }),
        txt: ids.map(id => document.getElementById(id).innerText.replace(/\s+/g, ' ').trim()).join(' | ') }; });
    console.log(w, JSON.stringify(r), errs.length ? 'ERRORS ' + errs.join(';') : '');
    if (SHOT) await p.screenshot({ path: SHOT + '-' + w + '.png', clip: { x: 0, y: 0, width: w, height: 90 } });
    await ctx.close(); }
  await b.close(); })();
