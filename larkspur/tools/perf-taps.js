// Frame times during rapid yard taps at a 4x CPU slowdown, the method of the original assessment (section 9): a level 57 save,
// 30 taps 120 ms apart, 500 frames. Run: serve larkspur/www on port 8766, then: node tools/perf-taps.js
// Env: URL=... another build; RUNS=n (default 3); LITE=1 force light graphics, LITE=auto let the game decide; CSS=... inject a style; PROF=file save a CPU profile.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os');
const URL = process.env.URL || 'http://localhost:8766/index.html', RUNS = +(process.env.RUNS || 3), PROF = process.env.PROF;
const save = fs.readFileSync(require('path').join(__dirname, 'tests', 'fixtures', 'late-save-L57.json'), 'utf8');
(async () => { const b = await chromium.launch(); const all = [];
  for (let r = 0; r < RUNS; r++) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await ctx.addInitScript(s => { if (!localStorage.getItem('pz')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('pz', '1') } }, save);
    if (process.env.CSS) await ctx.addInitScript(c => document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = c; document.head.appendChild(st) }), process.env.CSS);
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL); await p.waitForTimeout(2500);
    await p.evaluate(() => { ['#title', '#reveal', '#scene', '#sheet', '#guide', '#lvlup'].forEach(q => { const e = document.querySelector(q); if (e) e.hidden = true }); G.energy = 200; localStorage.setItem('lk-lite', '0'); if (typeof liteSet === 'function') liteSet(0); }); await p.evaluate(m => { if (typeof liteSet !== 'function') return; if (m === '1') liteSet(1); else if (m !== 'auto' && typeof tapChecks !== 'undefined') tapChecks = 3 }, process.env.LITE || '');
    const c = await ctx.newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    if (PROF && r === 0) { await c.send('Profiler.enable'); await c.send('Profiler.start') }
    await p.evaluate(() => { window.__f = []; window.__r = []; let l = performance.now(); const f = t => { window.__f.push(t - l); l = t; if (window.__f.length < 500) requestAnimationFrame(f) }; requestAnimationFrame(f);
      if (typeof render === 'function') { const o = render; window.render = function () { const a = performance.now(); const x = o.apply(this, arguments); window.__r.push(performance.now() - a); return x } } });
    for (let k = 0; k < 30; k++) { const cells = await p.$$('.cell'); const el = cells[(k * 7) % cells.length]; const bb = await el.boundingBox(); if (bb) await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.waitForTimeout(120) }
    await p.waitForTimeout(1500);
    if (PROF && r === 0) { const { profile } = await c.send('Profiler.stop'); fs.writeFileSync(PROF, JSON.stringify(profile)) }
    const f = await p.evaluate(() => window.__f), rr = await p.evaluate(() => window.__r); const s = [...f].sort((a, b) => a - b), q = x => s[Math.floor(s.length * x)];
    const rs = [...rr].sort((a, b) => a - b);
    all.push({ frames: f.length, median: +q(.5).toFixed(1), p95: +q(.95).toFixed(1), p99: +q(.99).toFixed(1), max: +s[s.length - 1].toFixed(1), over50: f.filter(x => x > 50).length, renders: rr.length, renderMedian: rs.length ? +rs[rs.length >> 1].toFixed(1) : null, renderMax: rs.length ? +rs[rs.length - 1].toFixed(1) : null, errs: errs.length, liteAfter: await p.evaluate(() => typeof LITE !== 'undefined' ? LITE : null) });
    await ctx.close() }
  console.log(JSON.stringify(all)); await b.close() })();
