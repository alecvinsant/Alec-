/* Fresh-save automated playthrough on a virtual clock.
   usage: node tools/play.js <wwwDir> <outDir> [targetLevel=56] [seed=1] [maxDays=40]
   Each action takes 1.2 s of game time. Out of energy: the player puts the phone down until the tank refills (max 3 h).
   No play between 23:00 and 07:00. Start: Dec 7, 08:00. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [, , WWW, OUT, TL = '56', SEED = '1', MAXD = '40'] = process.argv;
const target = +TL, maxDays = +MAXD;
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(path.join(OUT, 'lv'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'saves'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'ov'), { recursive: true });
const START = new Date('2026-12-07T08:00:00Z').getTime();
const ACT_MS = 1200;
const SHOTS = !!process.env.SHOTS; const shotSeen = new Set(); let shotN = 0;

(async () => {
  let browser, page, ctx; const errors = []; let resumes = 0;
  const errf = fs.createWriteStream(path.join(OUT, 'errors.log'));
  async function boot(at, save, botState) {
    try { if (browser) await browser.close(); } catch (e) {}
    browser = await chromium.launch();
    ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, timezoneId: 'UTC' });
    page = await ctx.newPage();
    page.on('crash', () => console.log('PAGE CRASH'));
    page.on('pageerror', (e) => { errors.push({ t: 'pageerror', m: String(e && e.stack || e) }); errf.write(String(e && e.stack || e) + '\n---\n'); });
    page.on('console', (m) => { if (m.type() === 'error') { errors.push({ t: 'console', m: m.text() }); errf.write('console: ' + m.text() + '\n---\n'); } });
    await page.clock.install({ time: at });
    await page.addInitScript((seed) => { let a = seed >>> 0; Math.random = function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }, +SEED + resumes * 7919);
    await page.addInitScript({ path: path.join(__dirname, 'bot.js') });
    if (save) await page.addInitScript((sv) => { if (!localStorage.getItem('rs')) { localStorage.setItem('larkspur-save', sv); localStorage.setItem('rs', '1'); } }, save);
    await page.goto('file://' + path.resolve(WWW, 'index.html'));
    if (botState) await page.evaluate((b) => { Object.assign(window.__bot.cnt, b.cnt); window.__bot.econ = b.econ; }, botState);
    await page.clock.fastForward(1500);
  }
  const FROM = process.env.FROM_SAVE ? fs.readFileSync(process.env.FROM_SAVE, 'utf8') : null; /* optional: continue from a saved game */
  let START2 = START; if (FROM) START2 = JSON.parse(FROM).ts + 60000;
  await boot(START2, FROM);
  let ckpt = null;
  let now = START2, acts = 0, sessions = 1, lastLvl = FROM ? JSON.parse(FROM).lvl : 1, lastLog = Date.now();
  const levels = [], log = fs.createWriteStream(path.join(OUT, 'run-log.jsonl'));
  const snap = async () => page.evaluate(() => ({ lvl: G.lvl, xp: G.xp, coins: G.coins, energy: G.energy, built: G.done.filter((d) => d === 2).length, stages: G.done.reduce((a, b) => a + b, 0), exp: G.exp ? G.exp.c : 0, cnt: Object.assign({}, window.__bot.cnt), econ: JSON.parse(JSON.stringify(window.__bot.econ)), tut: G.tut, story: Object.assign({}, G.story), stats: Object.assign({}, G.stats) }));
  const t0 = Date.now();
  while (true) {
   try {
    let r;
    if (acts % 500 === 0) ckpt = { at: now, save: await page.evaluate(() => { persist(true); return localStorage.getItem('larkspur-save'); }), bot: await page.evaluate(() => ({ cnt: window.__bot.cnt, econ: window.__bot.econ })) };
    if (SHOTS) { /* evidence mode: capture each overlay the player sees, once per kind and level, before the bot dismisses it */
      const ov = await page.evaluate(() => { const ids = ['#title', '#scene', '#lvlup', '#reveal', '#sheet', '#guide', '#ad', '#pay', '#cloudq', '#confirm', '#lvbanner']; const v = ids.filter((q) => { const e = document.querySelector(q); return e && !e.hidden && e.getClientRects().length; });
        return { lvl: G.lvl, v, t: (document.querySelector('#sheet:not([hidden]) h2, #sheet:not([hidden]) .sh-t') || {}).textContent || '' }; });
      for (const k of ov.v) { const key = ov.lvl + k + (k === '#sheet' ? ov.t.slice(0, 20) : ''); if (!shotSeen.has(key) && shotN < 900) { shotSeen.add(key); shotN++; await page.screenshot({ path: path.join(OUT, 'ov', 'L' + String(ov.lvl).padStart(2, '0') + '-' + String(shotN).padStart(3, '0') + '-' + k.slice(1) + '.png') }); } }
    }
    try { r = await page.evaluate(() => window.__bot.step()); } catch (e) { if (/closed|crash|Target/.test(String(e))) throw e; errors.push({ t: 'bot', m: String(e) }); r = { a: 'err', sleep: 60000 }; }
    acts++;
    let adv = ACT_MS;
    if (r.sleep) { adv = Math.max(r.sleep, 60000); sessions++; }
    let nt = now + adv; const d = new Date(nt), h = d.getUTCHours();
    if (h >= 23 || h < 7) { const w = new Date(nt); if (h >= 23) w.setUTCDate(w.getUTCDate() + 1); w.setUTCHours(7, Math.floor(Math.random() * 30), 0, 0); nt = w.getTime(); if (!r.sleep) sessions++; }
    await page.clock.fastForward(nt - now); now = nt;
    if (acts % 25 === 0 || /^order|lvlup/.test(r.a)) {
      const s = await page.evaluate(() => G.lvl);
      if (s !== lastLvl) {
        lastLvl = s; const sn = await snap(); const day = (now - START) / 86400000;
        const rec = Object.assign({ level: s, day: +day.toFixed(2), acts, sessions }, sn); levels.push(rec); log.write(JSON.stringify({ ev: 'level', ...rec }) + '\n');
        if ([3, 8, 12, 20, 25, 30, 35, 40, 45, 47, 50, 53, 56, 58, 60].includes(s)) fs.writeFileSync(path.join(OUT, 'saves', 'L' + s + '.json'), await page.evaluate(() => localStorage.getItem('larkspur-save')));
        if (SHOTS || [2, 5, 10, 15, 20, 25, 30, 35, 40, 45, 47, 50, 53, 56].includes(s)) await page.screenshot({ path: path.join(OUT, 'lv', 'L' + s + '.png') });
        console.log(`L${s} day ${day.toFixed(2)} acts ${acts} sess ${sessions} coins ${sn.coins} built ${sn.built} exp ${sn.exp} errs ${errors.length} wall ${((Date.now() - t0) / 60000).toFixed(1)}m`);
        fs.writeFileSync(path.join(OUT, 'levels.json'), JSON.stringify(levels, null, 1));
        if (s >= target) break;
      }
    }
    if ((now - START) / 86400000 > maxDays) { console.log('max days reached'); break; }
    if (Date.now() - lastLog > 120000) { lastLog = Date.now(); const sn = await snap(); console.log('…', JSON.stringify({ day: ((now - START) / 86400000).toFixed(2), acts, lvl: sn.lvl, xp: sn.xp, coins: sn.coins, built: sn.built, last: r.a })); }
     } catch (e) { if (!/closed|crash|Target/.test(String(e)) || !ckpt || resumes > 20) throw e; resumes++; console.log('RESUME after browser loss #' + resumes + ' at acts ' + acts + ': ' + String(e).slice(0, 80)); now = ckpt.at; await boot(now, ckpt.save, ckpt.bot); }
  }
  const fin = await snap();
  fs.writeFileSync(path.join(OUT, 'final.json'), JSON.stringify({ acts, sessions, resumes, days: (now - START) / 86400000, errors, final: fin }, null, 1));
  await page.screenshot({ path: path.join(OUT, 'final.png') });
  console.log('DONE', acts, 'acts', errors.length, 'errors');
  await browser.close();
})();
