/* QA regression suite: reproduces the assessment's bugs (B1-B7) and checks saves.
   usage: node tools/qa.js <wwwDir> <fixtureDir with L8.json/L20.json/L50.json> [outJson]
   Fixtures are saves written by tools/play.js; tests that edit a fixture do so only to set up a scenario. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [, , WWW, FIX, OUTF] = process.argv;
const URL = 'file://' + path.resolve(WWW, 'index.html');
const START = new Date('2026-12-07T08:00:00Z').getTime();
let BROWSER; const results = [];
const rec = (id, name, pass, detail) => { results.push({ id, name, pass, detail }); console.log((pass ? 'PASS ' : 'FAIL ') + id + ' ' + name + (detail ? ' :: ' + JSON.stringify(detail) : '')); };

async function open(browser, opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.vp || { width: 390, height: 844 }, hasTouch: true, isMobile: true, timezoneId: 'UTC' });
  const page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', (e) => page.errors.push(String(e))); page.on('console', (m) => { if (m.type() === 'error') page.errors.push(m.text()); });
  await page.clock.install({ time: opts.time || START });
  await page.addInitScript({ path: path.join(__dirname, 'bot.js') });
  if (opts.save) await page.addInitScript((s) => { if (!localStorage.getItem('qa-seeded')) { localStorage.setItem('larkspur-save', s); localStorage.setItem('qa-seeded', '1'); } /* seed once per context: the flag lives beside the save, so a reload cannot re-seed */ }, opts.save);
  await page.goto(URL); await page.clock.fastForward(1500);
  return { ctx, page };
}
/* Reload = the saved string, opened in a brand-new context. (A same-context page.reload() of a file:// page can read a stale
   localStorage snapshot under Playwright, a harness artefact.) This checks what matters: what the game saved, loads back. */
async function reopen(ctx, page) {
  const sv = await page.evaluate(() => { persist(); return localStorage.getItem('larkspur-save'); });
  await ctx.close(); return open(BROWSER, { save: sv, time: JSON.parse(sv).ts + 500 });
}
const fin = (p) => p.evaluate(() => document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) { a.cancel(); } }));
const fixture = (n, edit) => { const f = path.join(FIX, n); if (!fs.existsSync(f)) return null; const s = JSON.parse(fs.readFileSync(f, 'utf8')); if (edit) edit(s); s.ts = START; s.last = START; s.tillT = START; return JSON.stringify(s); };
/* play the tutorial through the UI (tap, merge, build) without touching the footer card */
async function tutorial(page) {
  for (let i = 0; i < 40; i++) {
    await fin(page);
    const st = await page.evaluate(() => {
      if (!$('#scene').hidden) { $('#scene').click(); return 'scene'; }
      if (G.tut >= 3) return 'done';
      const b = document.querySelector('#orders .order .btn'); if (G.tut === 2 && b && !b.disabled) { b.click(); return 'build'; }
      const p = coachPair(); const cell = (i) => document.querySelector('.cell[data-i="' + i + '"]');
      const ev = (t, el, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 3 }));
      const c = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      if (p && G.tut >= 1) { const a = cell(p[0]), z = cell(p[1]); const [x, y] = c(a), [x2, y2] = c(z); ev('pointerdown', a, x, y); ev('pointermove', window, x2, y2); ev('pointerup', window, x2, y2); return 'merge'; }
      const g = G.board.findIndex((it) => it && it.g === 'tool'); const a = cell(g); const [x, y] = c(a); ev('pointerdown', a, x, y); ev('pointerup', window, x, y); return 'tap';
    });
    await page.clock.fastForward(1200);
    if (st === 'done') return true;
  }
  return false;
}

(async () => {
  const browser = await chromium.launch(); BROWSER = browser;
  // B7: the first order must not be complete before the player has done anything
  { const { ctx, page } = await open(browser);
    const r = await page.evaluate(() => ({ missing: findReq(BLD[0].st[0]).filter((f) => f < 0).length, build: !document.querySelector('#orders .order .btn').disabled }));
    rec('B7', 'First order not pre-completed on a new game', r.missing > 0 && !r.build, r); await ctx.close(); }
  // B1: tutorial completes without tapping "Got it"
  { const { ctx, page } = await open(browser);
    const ok = await tutorial(page);
    for (let i = 0; i < 30; i++) { await page.evaluate(() => { const o = __bot.opt; o.tapGotIt = false; __bot.step(); }); await page.clock.fastForward(1200); }
    const r = await page.evaluate(() => ({ tut: G.tut, next: !$('#nextBtn').hidden, tidy: !!$('#tidyBtn'), coachSticky: !$('#coach').hidden && /Got it/.test($('#coach').textContent) }));
    rec('B1', 'Tutorial completes itself (systems on without "Got it")', ok && r.tut >= 9 && r.next, r); await ctx.close(); }
  // B3: no stacked overlays after the tutorial
  { const { ctx, page } = await open(browser);
    await tutorial(page); let stacked = 0, seen = [];
    for (let i = 0; i < 12; i++) { await page.clock.fastForward(500); const s = await page.evaluate(() => ['#guide', '#sheet', '#lvlup', '#scene'].filter((q) => !$(q).hidden)); seen.push(s.join('+')); if (s.length > 1) stacked++;
      if (i === 3) await page.evaluate(() => { const b = $('#coach button'); if (b && !$('#coach').hidden) b.click(); }); }
    rec('B3', 'Never two overlays at once after the tutorial', stacked === 0, { stacked, seen: [...new Set(seen)] }); await ctx.close(); }
  // B2: one tap on a building opens it, even with coins in the till
  { const sv = fixture('L8.json', (s) => { s.till = 40; });
    if (!sv) rec('B2', 'Building tap opens the building', false, 'no fixture'); else {
      const { ctx, page } = await open(browser, { save: sv }); await fin(page);
      const r = await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); $('#scene').hidden = true; sceneQ = [];
        const i = G.done.findIndex((d) => d === 2); view = Math.floor(i / 8); drawTown(); const tillBefore = Math.floor(G.till); const g = document.querySelector('#town [data-b="' + i + '"]');
        const rr = g.getBoundingClientRect(); const el = document.elementFromPoint(rr.left + rr.width / 2, rr.top + rr.height * 0.6) || g; el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        return { opened: !$('#sheet').hidden, kind: sheetKind, tillBefore, tillAfter: Math.floor(G.till), hit: el.tagName + '.' + (el.getAttribute('class') || '') + (el.closest('[data-b]') ? '@b' + el.closest('[data-b]').dataset.b : '') }; });
      rec('B2', 'Building tap opens the building (till ≥3)', r.opened, r); await ctx.close(); } }
  // B5: effective hit areas ≥44 px at 375×667
  { const sv = fixture('L20.json');
    const { ctx, page } = await open(browser, { vp: { width: 375, height: 667 }, save: sv || undefined }); await fin(page);
    const r = await page.evaluate(() => {
      document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); $('#scene').hidden = true; sceneQ = []; $('#sheet').hidden = true; render();
      const sels = ['#stPrev', '#stNext', '#reqX', '#prog', '#nextBtn', '#orders .order .btn', '#refill', '#shopBtn', '#giftBtn', '#menuBtn', '#shedBtn', '#lvBtn', '#tvBtn', '#festBtn', '#taskBtn', '#conBtn'];
      const out = {};
      for (const s of sels) { const el = document.querySelector(s); if (!el || el.hidden || !el.getClientRects().length) { out[s] = 'absent'; continue; }
        const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; const hit = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && (e === el || el.contains(e)); };
        let l = 0, rr = 0, u = 0, d = 0; while (l < 40 && hit(cx - l - 1, cy)) l++; while (rr < 40 && hit(cx + rr + 1, cy)) rr++; while (u < 40 && hit(cx, cy - u - 1)) u++; while (d < 40 && hit(cx, cy + d + 1)) d++;
        out[s] = [l + rr + 1, u + d + 1]; }
      return out; });
    const bad = Object.entries(r).filter(([k, v]) => Array.isArray(v) && (v[0] < 44 || v[1] < 44));
    rec('B5', 'Tap targets ≥44×44 at 375×667', bad.length === 0, { bad: Object.fromEntries(bad), all: r }); await ctx.close(); }
  // B4: a level-up card does not open under a tap streak
  { const sv = fixture('L8.json', (s) => { s.xp = Math.max(0, (Math.round((25 * s.lvl + 2 * s.lvl * s.lvl) * 1.8 / 5) * 5) - 2); s.energy = 100; });
    if (!sv) rec('B4', 'No modal under a tap streak', false, 'no fixture'); else {
      const { ctx, page } = await open(browser, { save: sv });
      for (let i = 0; i < 6; i++) { await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); $('#scene').hidden = true; sceneQ = []; }); await page.clock.fastForward(300); }
      const lv0 = await page.evaluate(() => G.lvl); let during = 0, levelled = false;
      for (let i = 0; i < 14; i++) { await fin(page);
        const s = await page.evaluate(() => { const by = {}; G.board.forEach((it, i) => { if (it && it.c && it.l < 6) (by[it.c + it.l] = by[it.c + it.l] || []).push(i); }); const k = Object.keys(by).find((k) => by[k].length >= 2);
          const cell = (i) => document.querySelector('.cell[data-i="' + i + '"]'); const ev = (t, el, x, y) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, clientX: x, clientY: y, pointerId: 3 })); const c = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
          if (k) { const [a, b] = by[k]; const [x, y] = c(cell(a)), [x2, y2] = c(cell(b)); ev('pointerdown', cell(a), x, y); ev('pointermove', window, x2, y2); ev('pointerup', window, x2, y2); }
          else { const g = G.board.findIndex((it) => it && it.g); const [x, y] = c(cell(g)); ev('pointerdown', cell(g), x, y); ev('pointerup', window, x, y); }
          return { lvl: G.lvl, modal: !$('#lvlup').hidden }; });
        if (s.lvl > lv0) levelled = true; if (s.modal) during++; await page.clock.fastForward(350); }
      await page.clock.fastForward(2500); await fin(page);
      const after = await page.evaluate(() => !$('#lvlup').hidden || !!document.querySelector('#lvbanner:not([hidden])'));
      rec('B4', 'Level-up waits until the player pauses', levelled && during === 0 && after, { levelled, shownDuringStreak: during, shownAfterPause: after }); await ctx.close(); } }
  // R10: the Express starts as soon as all forty buildings stand, whatever the level
  { const sv = fixture('L20.json', (s) => { delete s.exp; if (s.told) delete s.told.ex0; }); /* the moment the town is finished: no car started yet */
    if (sv && JSON.parse(sv).done.every((d) => d === 2) && JSON.parse(sv).lvl < 25) { const { ctx, page } = await open(browser, { save: sv });
      for (let i = 0; i < 25; i++) { await page.evaluate(() => { if (!$('#scene').hidden) $('#scene').click(); document.querySelectorAll('.modal:not(#scene)').forEach((m) => { m.hidden = true; }); render(); }); await page.clock.fastForward(1000); }
      const r = await page.evaluate(() => ({ lvl: G.lvl, card: !!document.querySelector('#orders .order.exp'), open: !!(expCur() && expCur().open), scene: !!G.told.ex0, menu: !$('#expBtn').hidden }));
      rec('R10', 'Express card and scene appear at town completion (below level 25)', r.card && r.open && r.scene, r); await ctx.close(); }
    else rec('R10', 'Express at town completion', false, 'fixture not suitable'); }
  // R15: level 7-8 parts ride on the Express siding without using shed slots
  { const sv = fixture('L20.json', (s) => { s.shed = []; s.shedCap = 6; for (let i = 0; i < 8; i++) s.shed.push({ c: 'tool', l: 7 }); s.shed.push({ c: 'wood', l: 3 }); });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => typeof sidingN === 'function' ? { used: shedUsed(), siding: sidingN(), cap: G.shedCap } : null);
      rec('R15', 'Express siding holds 8 top parts for free', !!r && r.used === 1 && r.siding === 8, r); await ctx.close(); } }
  // Express pacing: the next car opens two levels after the previous one is finished (not at a fixed later level)
  { const sv = fixture('L20.json', (s) => { s.exp = { c: 1, s: 0, run: '', runs: 0, at: { 0: 20 } }; s.lvl = 21; });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { if (typeof carLv !== 'function') return null; const a = expCur().open; G.xp = need(G.lvl) - 1; addXP(5); const b = expCur().open; return { before: a, lvl: G.lvl, after: b, tender: carLv(1), card: [...document.querySelectorAll('#orders .order.exp')].length }; });
      rec('EXP', 'Tender opens 2 levels after the locomotive (L22, not L28)', !!r && !r.before && r.after && r.tender === 22, r); await ctx.close(); } }
  // R14/R20: civic projects never crowd out county work (a county order always remains), and never exceed three cards
  { const sv = fixture('L56.json', (s) => { s.civic = { k: 0, s: 0 }; s.county = []; s.done = s.done.slice(0, 40).concat(Array(8).fill(2)); /* Silver Lake finished: this checks the county rule on its own */ });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { if (typeof civicCur !== 'function') return null; document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); render();
        const out = { route: !!routeCur(), civic: !!civicCur(), county: G.county.length, cards: document.querySelectorAll('#orders .order').length };
        const rs = routeSt(); rs.done = 1; countyFill(); render(); out.civic2 = !!civicCur(); out.county2 = G.county.length; out.cards2 = document.querySelectorAll('#orders .order').length; return out; });
      rec('CIVIC', 'Civic project shows when no route leg is active; county order always stays; ≤3 cards', !!r && r.county >= 1 && r.county2 >= 1 && r.civic2 && r.cards <= 3 && r.cards2 <= 3, r); await ctx.close(); } }
  // R9: opening requests appear for restored buildings, open the business and put a sign on the street
  { const sv = fixture('L20.json', (s) => { s.open = {}; s.req = null; s.train = null; }); /* no train holding the slot */
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { if (typeof openNext !== 'function') return null; let n = 0; do { makeReq(); n++; } while (!(G.req && G.req.open) && n < 200);
        if (!G.req || !G.req.open) return { made: n }; const oi = G.req.open - 1, k = G.board.indexOf(null); G.board[k] = { c: G.req.c, l: G.req.l }; render();
        const b = [...document.querySelectorAll('#orders .order .btn')].find((x) => /req/.test(x.closest('.order').className) && !x.disabled);
        const tag = !!document.querySelector('#orders .otag'); window.__bot.click(b); return { tries: n, oi, tag, open: !!(G.open && G.open[oi]), signs: (() => { view = Math.floor(oi / 8); drawTown(); return document.querySelectorAll('#town .osign').length; })() }; });
      rec('R9', 'Opening request opens a business and shows its sign', !!r && r.open && r.tag && r.signs >= 1, r); await ctx.close(); } }
  // R12: every hazard has an upside (crows pay a feather, fires pay the fire crew, a battened storm leaves salvage)
  { const sv = fixture('L20.json', (s) => { s.ev = null; s.evPrevBad = 0; });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const crow = await page.evaluate(() => { startEv('crows'); render(); const c0 = G.coins, t0 = JSON.stringify(G.fest || {}); const cs = G.board.map((x, i) => x && x.crow ? i : -1).filter((i) => i >= 0);
        cs.forEach((i) => window.__bot.tapCell(i)); return { crows: cs.length, gained: G.coins - c0, left: G.board.filter((x) => x && x.crow).length }; });
      await page.evaluate(() => { G.ev = null; });
      const fire = await page.evaluate(() => { startEv('fire'); render(); const c0 = G.coins; const i = G.board.findIndex((x) => x && x.fire); window.__bot.tapCell(i); window.__bot.tapCell(i); return { gained: G.coins - c0, out: !(G.board[i] && G.board[i].fire) }; });
      const storm = await page.evaluate(() => { G.ev = null; startEv('storm'); G.ev.safe = 1; G.ev.gentle = 1; G.ev.hit = Date.now() + 1000; G.ev.until = Date.now() + 7000; return G.pending.length; });
      await page.clock.fastForward(12000);
      const st2 = await page.evaluate(() => G.pending.length + G.board.filter((x) => x && x.c).length);
      rec('R12', 'Crows, fires and storms each give something back', crow.crows > 0 && crow.gained > 0 && crow.left === 0 && fire.gained > 0 && fire.out && st2 > 0, { crow, fire, pendingBefore: storm }); await ctx.close(); } }
  // R17: text size and symbol settings work from the menu and survive a reload
  { const sv = fixture('L20.json');
    if (sv) { let { ctx, page } = await open(browser, { save: sv });
      const a = await page.evaluate(() => { const b1 = document.querySelector('#bigTxt'), b2 = document.querySelector('#symBtn'); if (!b1 || !b2) return null; window.__bot.click(b1); window.__bot.click(b2); persist(); return { ts: G.ts, ls: JSON.parse(localStorage.getItem('larkspur-save')).bigText, big: document.documentElement.classList.contains('bigtxt'), sym: document.documentElement.classList.contains('sym') }; });
      ({ ctx, page } = await reopen(ctx, page));
      const b = await page.evaluate(() => ({ ts: G.ts, g: G.bigText, ls: JSON.parse(localStorage.getItem('larkspur-save')).bigText, big: document.documentElement.classList.contains('bigtxt'), sym: document.documentElement.classList.contains('sym'), symbols: [...document.querySelectorAll('.cell .lv')].some((e) => /[▲■●★◆♥✚≈✉]/.test(getComputedStyle(e, '::before').content + e.textContent)) }));
      rec('R17', 'Larger text and line symbols toggle and persist', !!a && a.big && a.sym && b.big && b.sym, { a, b }); await ctx.close(); } }
  // R0: the local event log records sessions, levels and builds (no network)
  { const { ctx, page } = await open(browser); await tutorial(page);
    const r = await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('larkspur-events') || '[]'); return a.map((e) => e.ev); });
    rec('R0', 'Local event log records session and build', r.includes('session') && r.includes('build'), r.slice(0, 12)); await ctx.close(); }
  // Saves: reload keeps the town exactly
  { const sv = fixture('L20.json');
    if (sv) { let { ctx, page } = await open(browser, { save: sv });
      const a = await page.evaluate(() => { const fx = JSON.stringify(G.board); document.querySelectorAll('.modal,#scene').forEach((m) => { m.hidden = true; }); const gi = G.board.findIndex((it) => it && it.g && !it.bin); for (let k = 0; k < 3; k++) window.__bot.tapCell(gi); window.__saveMoved = JSON.stringify(G.board) !== fx; persist(); return (window.__saveMoved ? '' : 'UNMOVED') + JSON.stringify({ b: G.board, c: G.coins, e: G.energy, l: G.lvl, x: G.xp, d: G.done }); });
      ({ ctx, page } = await reopen(ctx, page));
      const b = await page.evaluate(() => JSON.stringify({ b: G.board, c: G.coins, e: G.energy, l: G.lvl, x: G.xp, d: G.done }));
      rec('SAVE', 'Save/reload is exact', a === b, a === b ? null : { a: a.slice(0, 200), b: b.slice(0, 200) }); await ctx.close(); } }
  // ---- assessment v2, P0 and P1 ----
  // Q1: locked upgrades say what unlocks them; nothing reads "undefined" in any building sheet
  { const sv = fixture('L20.json', (s) => { s.ctx = {}; });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { let bad = 0, after = 0; for (let i = 0; i < 40; i++) { if (G.done[i] !== 2) continue; openBuilding(i); const t = $('#shB').innerText; if (/undefined/.test(t)) bad++; if (/After any plaque|After a first vehicle/.test(t)) after++; } return { bad, after }; });
      rec('V2-Q1', 'Building sheets never say "undefined"; locked upgrades name their condition', r.bad === 0 && r.after > 0, r); await ctx.close(); } }
  // Q2: "Coming up" never announces an Express car that is already open or finished
  { const sv = fixture('L30.json');
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { const n = nextUnlock(G.lvl), ks = ulk(n).filter((k) => !staleUnlock(k)); return { lvl: G.lvl, next: n, ks, stale: ks.filter((k) => /^xp\d$/.test(k) && carLv(+k[2]) < CARS[+k[2]].lv) }; });
      rec('V2-Q2', '"Coming up" skips Express cars already opened by play', !!r.next && r.ks.length > 0 && r.stale.length === 0, r); await ctx.close(); } }
  // Q4: the menu can be closed from any scroll position, by tapping outside, and with Escape
  { const sv = fixture('L20.json');
    if (sv) { const { ctx, page } = await open(browser, { save: sv, vp: { width: 375, height: 667 } });
      await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); $('#menuBtn').click(); }); await fin(page);
      const r = await page.evaluate(async () => { const bx = $('#menu .box'); bx.scrollTop = bx.scrollHeight;
        const c = $('#menuClose').getBoundingClientRect(), vis = c.top >= 0 && c.bottom <= innerHeight; $('#menu').dispatchEvent(new MouseEvent('click', { bubbles: true })); const bd = $('#menu').hidden;
        $('#menuBtn').click(); document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return { vis, backdrop: bd, escape: $('#menu').hidden }; });
      rec('V2-Q4', 'Menu: close stays visible, tap-outside and Escape close it', r.vis && r.backdrop && r.escape, r); await ctx.close(); } }
  // Q7 / R3: no freight train during the tutorial, and the funnel records the tutorial
  { const { ctx, page } = await open(browser, {});
    await page.evaluate(() => { if (!$('#scene').hidden) { while (!$('#scene').hidden) $('#scene').click(); } });
    await page.clock.fastForward(60000);
    const during = await page.evaluate(() => ({ tut: G.tut, train: !!G.train }));
    const ok = await tutorial(page); await page.clock.fastForward(3000);
    const after = await page.evaluate(() => ({ tut: G.tut, train: !!G.train, next: G.nextTrain - Date.now(), funnel: JSON.parse(localStorage.getItem('larkspur-events') || '[]').filter((e) => e.ev === 'funnel').map((e) => e.step) }));
    rec('V2-R3', 'No train during the tutorial; the first comes after it; funnel logs the tutorial', ok && during.tut < 9 && !during.train && !after.train && after.next > 30000 && after.funnel.includes('tutorial'), { during, after }); await ctx.close(); }
  // R4: the savings jar takes the parts now, frees the slot for a county order, and completes when paid
  { const sv = fixture('L50.json', (s) => { s.train = null; s.fund = null; s.done = s.done.slice(0, 40).concat(Array(8).fill(2)); });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      const r = await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); render();
        const x = routeCur() || civicCur() || (expCur() && expCur().open && expCur()); if (!x) return null; x.req.forEach(([c, l]) => { G.board[G.board.indexOf(null)] = { c, l }; }); G.coins = 500; render();
        const card = document.querySelector('#orders .order.exp:not(.run)'), btn = card && card.querySelector('.btn'); const grey = btn && btn.classList.contains('poor'); btn.click();
        const mid = { fund: !!G.fund, strip: !$('#fund').hidden, county: G.county.length, projCard: !!document.querySelector('#orders .order.exp:not(.run)'), stillWanted: (() => { const w = wanted(), cty = new Set(); G.county.forEach((o) => o.req.forEach((q) => cty.add(q[0] + q[1]))); return x.req.some(([c, l]) => w.has(c + l) && !cty.has(c + l)); })() };
        G.coins = G.fund.need; render(); $('#fundUp').click(); return { grey, mid, end: { fund: !!G.fund, strip: !$('#fund').hidden } }; });
      rec('V2-R4', 'Savings jar: parts in, slot freed, parts no longer marked wanted, Top up completes it', !!r && !r.grey && r.mid.fund && r.mid.strip && !r.mid.projCard && !r.mid.stillWanted && r.mid.county >= 2 && !r.end.fund && !r.end.strip, r); await ctx.close(); } }
  // R6: the Express waits at the depot on Front Street and opens its sheet when tapped
  { const sv = fixture('L40.json', (s) => { s.train = null; });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); view = 0; drawTown(); $('#townScroll').scrollLeft = 0; });
      await page.clock.fastForward(2000); await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); G.rpT = Date.now(); sceneQ = []; $('#scene').hidden = true; }); await fin(page);
      const box = await page.locator('#town .xpark').boundingBox(); if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      const r = await page.evaluate((bx) => ({ cars: document.querySelectorAll('#town .xpark > g').length, sheet: !$('#sheet').hidden && $('#shT').textContent, box: bx, hit: bx && document.elementsFromPoint(bx.x + bx.width / 2, bx.y + bx.height / 2).slice(0, 3).map((n) => n.tagName + '.' + (n.getAttribute('class') || n.id)), busy: uiBusy() }), box);
      rec('V2-R6', 'Express parked on Front Street; tapping it opens the Express', !!box && r.cars >= 2 && r.sheet === 'The Evening Express', r); await ctx.close(); } }
  // R8: the agent's report plays its beats in order, one at a time
  { const sv = fixture('L56.json', (s) => { s.train = null; s.told = Object.assign({}, s.told, { br0: 1, exh0: 1 }); });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); lastAct = 0; G.rpT = 0; });
      await page.clock.fastForward(3000);
      const r = await page.evaluate(() => ({ scene: !$('#scene').hidden, told: Object.keys(G.told).filter((k) => /^rp/.test(k)) }));
      rec('V2-R8', 'The agent\'s report: first beat plays, later ones wait', r.scene && r.told.length === 1 && r.told[0] === 'rp34', r); await ctx.close(); } }
  // V3: the county exhibition gives level 8 parts a lasting use once the Express is finished
  { const sv = fixture('L56.json', (s) => { s.train = null; s.fund = null; s.told = Object.assign({}, s.told, { br0: 1 }); });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); lastAct = 0; });
      await page.clock.fastForward(3000);
      const r = await page.evaluate(() => {
        const intro = !!G.told.exh0 && !$('#scene').hidden; for (let k = 0; k < 40 && !$('#scene').hidden; k++) $('#scene').click();
        const e = exhNow(), out = { intro, on: exhOn(), cls: e && e.cls.slice(), distinct: e && new Set(e.cls).size === 3, wanted: e && e.cls.every((c) => wanted().has(c + 8)) };
        const put = (it) => { const i = G.board.indexOf(null); G.board[i] = it; return i; };
        // a class part, entered from the museum sheet
        G.board = G.board.map((it) => (it && it.l === 8 ? null : it)); put({ c: e.cls[0], l: 8 }); render(); openMuseum();
        const xp0 = G.xp + need(G.lvl) * 0, lv0 = G.lvl, c0 = G.coins; document.querySelector('[data-exh="0"]').click();
        out.cls0 = { got: e.got[0], coins: G.coins - c0, gone: !G.board.some((it) => it && it.l === 8), sheet: $('#shT').textContent };
        // the open class, from the yard's Exhibit button, for a line with no class this week
        const other = LINES.find((c) => !e.cls.includes(c) && CH[c]); $('#shX').click(); const i = put({ c: other, l: 8 }); sel = i; render();
        const btn = [...document.querySelectorAll('#info .btn')].find((b) => /^Exhibit/.test(b.textContent)); out.btn = !!btn; const c1 = G.coins; btn && btn.click();
        out.open = { n: e.open, coins: G.coins - c1, gone: G.board[i] === null };
        // best in show: the other two classes
        const pend = G.pending.length; [1, 2].forEach((k) => { const j = put({ c: e.cls[k], l: 8 }); exhibit(j); });
        out.best = { best: e.best, shows: e.shows, prize: G.pending.length + G.board.filter((it) => it && it.gold && it.l === 7).length > 0 };
        // an event-line or a lower part never offers Exhibit; a new week brings new classes
        const j = put({ c: e.cls[0], l: 7 }); sel = j; render(); out.l7 = [...document.querySelectorAll('#info .btn')].some((b) => /^Exhibit/.test(b.textContent));
        // from the shed: next week's first class, and the open class
        G.exh.wk = '2000-01-03'; { const e3 = exhNow(); const n0 = G.shed.length; G.shed.push({ c: e3.cls[0], l: 8 }, { c: LINES.find((c) => !e3.cls.includes(c)), l: 8 }); openMuseum();
          const hasOpen = !!document.querySelector('[data-exh="open"]'); document.querySelector('[data-exh="0"]').click(); document.querySelector('[data-exh="open"]') && document.querySelector('[data-exh="open"]').click();
          out.shed = { hasOpen, got: e3.got[0], open: e3.open, left: G.shed.length - n0 }; $('#shX').click(); }
        G.exh.wk = '2000-01-10'; const e2 = exhNow(); out.week = { reset: e2.got.every((g) => !g) && !e2.best, shows: e2.shows };
        persist(); return out; });
      const ok = r.intro && r.on && r.distinct && r.wanted && r.cls0.got === 1 && r.cls0.coins === 300 && r.cls0.gone && r.btn && r.open.n === 1 && r.open.coins === 60 && r.open.gone && r.best.best === 1 && r.best.shows === 1 && r.best.prize && !r.l7 && r.week.reset && r.week.shows === 1 && r.shed.hasOpen && r.shed.got === 1 && r.shed.open === 2 && r.shed.left === 0 && !page.errors.length;
      rec('V3-EXH', 'County exhibition: classes, open class, Best in show, weekly reset', ok, Object.assign(r, { errors: page.errors.slice(0, 3) })); await ctx.close(); } }
  // V3 R5: the branch line to Silver Lake opens after the town, the Express engine and level 25, and plays like a street
  { const early = fixture('L20.json', (s) => { s.train = null; }), late = fixture('L50.json', (s) => { s.train = null; s.fund = null; });
    if (early && late) {
      let o = await open(browser, { save: early });
      const before = await o.page.evaluate(() => ({ lvl: G.lvl, town: townDone(), open: branchOpen(), ao: activeOrders().filter((i) => i >= TOWN).length }));
      await o.ctx.close();
      o = await open(browser, { save: late }); const page = o.page;
      await page.evaluate(() => { for (let k = 0; k < 40 && !$('#scene').hidden; k++) $('#scene').click(); document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); lastAct = 0; });
      await page.clock.fastForward(3000);
      const r = await page.evaluate(() => { const told = !!G.told.br0; for (let k = 0; k < 40 && !$('#scene').hidden; k++) $('#scene').click(); view = 4; drawTown(); $('#stNext').click();
        const st = { view, name: $('#stName').textContent, tinted: document.querySelectorAll('#town image.bimg.br').length };
        const bi = activeOrders()[0]; BLD[bi].st[G.done[bi]].forEach(([c, l]) => { G.board[G.board.indexOf(null)] = { c, l }; }); G.coins += 5000; render();
        const btn = [...document.querySelectorAll('#orders .order .btn')].find((b) => b.closest('.order').textContent.includes(BLD[bi].n)); btn && btn.click();
        G.till = 0; G.tillT = Date.now(); render(); return { told, bi, st, built: G.done[bi], len: G.done.length, chipOk: /Silver Lake/.test($('#prog').textContent), branchCards: activeOrders().filter((i) => i >= TOWN).length, cards: document.querySelectorAll('#orders .order').length }; });
      rec('V3-R5', 'Silver Lake: closed before level 25, then opens with a scene, its own street, one order at a time, and builds', !before.open && before.ao === 0 && r.told && r.bi === 40 && r.st.view === 5 && r.st.name === 'Silver Lake' && r.st.tinted === 8 && r.built === 1 && r.len === 48 && r.chipOk && r.branchCards === 1 && r.cards <= 3 && page.errors.length === 0, { before, r, errors: page.errors.slice(0, 3) });
      await o.ctx.close(); } }
  // V3 R9: a seasonal event brings its own crate and line, pays double for it, gives its decoration, and takes the line away after
  { const sv = fixture('L30.json', (s) => { s.train = null; s.fair = null; s.board = s.board.map((it, i) => (i < 8 ? null : it)); s.ts = Date.UTC(2026, 11, 20, 11); });
    if (sv) { const { ctx, page } = await open(browser, { save: sv, time: Date.UTC(2026, 11, 20, 12) });
      await page.evaluate(() => { for (let k = 0; k < 40 && !$('#scene').hidden; k++) $('#scene').click(); lvPend = null; document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); render(); });
      const r = await page.evaluate(() => { const f = G.fair, crate = G.board.some((it) => it && it.g === 'evlights'), first = f && f.stall[0];
        G.board[G.board.indexOf(null)] = { c: first.c, l: first.l }; const r0 = f.r; deliverStall(0); const rib = f.r - r0;
        f.r = 1e6; FAIR_AT.forEach((a, k) => claimFair(k));
        return { id: f.id, crate, first: first.c, rib, base: stallRib(first.l), hidden: !chainsIn(G).includes('evlights'), deco: !!(G.decoOwn && G.decoOwn['frost-fountain']) }; });
      await page.evaluate(() => { $('#sheet').hidden = true; }); await page.clock.setSystemTime(Date.UTC(2027, 0, 10, 12)); await page.clock.fastForward(2000);
      const e = await page.evaluate(() => { render(); return { fair: G.fair, left: G.board.concat(G.shed || []).filter((it) => it && evLine(evKeyOf(it))).length + G.pending.filter((p) => typeof p === 'string' && evLine(p)).length, deco: !!G.decoOwn['frost-fountain'] }; });
      rec('V3-R9', 'Winter Lights: own crate, double-ribbon stall order, hidden from other orders, exclusive decoration, crate leaves after', r.id === 'lights2026' && r.crate && r.first === 'evlights' && r.rib === 2 * r.base && r.hidden && r.deco && e.fair === null && e.left === 0 && e.deco && page.errors.length === 0, { r, e, errors: page.errors.slice(0, 3) });
      await ctx.close(); } }
  // V3 R7 + R10: sheet families, the Today back link, Earn and grow shows only what is open, sheet and sound events
  { const sv = fixture('L8.json', (s) => { s.train = null; }), sv2 = fixture('L50.json', (s) => { s.train = null; });
    if (sv && sv2) { let o = await open(browser, { save: sv });
      const a = await o.page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); openEarn(); return { off: document.querySelectorAll('#shB .wk.off').length, soon: /Still to come/.test($('#shB').textContent), fam: $('#sheet').dataset.fam, icon: !!$('#shT img.shic') }; });
      await o.ctx.close(); o = await open(browser, { save: sv2 });
      const b = await o.page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); openGift('today'); const fams = [$('#sheet').dataset.fam]; $('#toFest').click(); fams.push($('#sheet').dataset.fam); const back = !!$('#toToday'); $('#toToday').click(); const home = $('#shT').textContent;
        openBuilding(0); fams.push($('#sheet').dataset.fam); openWorkshop(); fams.push($('#sheet').dataset.fam); openShop(); fams.push($('#sheet').dataset.fam); $('#sheet').hidden = true; $('#sound').click(); $('#sound').click();
        const ev = JSON.parse(localStorage.getItem('larkspur-events') || '[]'); return { fams, back, home, sheetEv: ev.filter((e) => e.ev === 'sheet').length, sound: ev.filter((e) => e.ev === 'sound').map((e) => e.on), session: ev.filter((e) => e.ev === 'session').pop() }; });
      rec('V3-R7', 'Sheets: family colours, Today back link, Earn and grow lists only what is open; sheet and sound events logged', a.off === 0 && a.soon && a.fam === 'shop' && a.icon && b.fams.join() === 'today,today,town,yard,shop' && b.back && b.home === 'Today' && b.sheetEv >= 5 && b.sound.join() === 'false,true' && b.session && b.session.sfx !== undefined, { a, b });
      await o.ctx.close(); } }
  // Changing street must not leave the town strip collapsed (it went blank until a reload)
  { const sv = fixture('L30.json', (s) => { s.train = null; });
    if (sv) { const { ctx, page } = await open(browser, { save: sv });
      await page.evaluate(() => { document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; }); view = 0; drawTown(); $('#stNext').click(); });
      await page.clock.fastForward(700);
      const r = await page.evaluate(() => ({ h: Math.round(document.querySelector('#townScroll .tw').getBoundingClientRect().height), svg: Math.round($('#town').getBoundingClientRect().height), cls: document.querySelector('#townScroll .tw').className }));
      rec('SLIDE', 'Town strip keeps its height after changing street', r.h >= r.svg - 2 && r.h > 50 && r.cls === 'tw', r); await ctx.close(); } }
  // Old saves from the original build load without errors and keep progress
  for (const n of ['L8.json', 'L20.json', 'L30.json', 'L50.json', 'L56.json']) { const sv = fixture(n); if (!sv) continue; const o = JSON.parse(sv);
    const { ctx, page } = await open(browser, { save: sv });
    for (let i = 0; i < 40; i++) { await page.evaluate(() => __bot.step()); await page.clock.fastForward(1200); }
    const r = await page.evaluate(() => ({ lvl: G.lvl, done: G.done.filter((d) => d === 2).length }));
    rec('MIG-' + n, 'Old save ' + n + ' loads and plays', page.errors.length === 0 && r.lvl >= o.lvl && r.done >= o.done.filter((d) => d === 2).length, { errors: page.errors.slice(0, 3), before: { lvl: o.lvl, done: o.done.filter((d) => d === 2).length }, after: r }); await ctx.close(); }
  await browser.close();
  if (OUTF) fs.writeFileSync(OUTF, JSON.stringify(results, null, 1));
  console.log(results.filter((r) => r.pass).length + '/' + results.length + ' passed');
})();
