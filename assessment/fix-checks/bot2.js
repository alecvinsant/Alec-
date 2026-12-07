// Larkspur Junction automated player (assessment tool).
// Rules it follows (from the assessment brief):
//  * interacts only through on-screen taps and drags (page.mouse), like a person;
//  * never edits game state, the save, the game's clock rate or any resource. Page reads are read-only DOM queries;
//  * plays on a simulated DEVICE clock (Playwright clock API) with realistic sessions, breaks, sleep and energy waits.
// Usage: node autoplayer.js <gameUrl> <profileDir> <outDir> <startISO> <targetLevel> [maxDays]
const { chromium } = require('playwright');
const fs = require('fs');
const [,, URL, PROFILE, OUT, START, TARGET = '56', MAXDAYS = '120', EXTRA = '0'] = process.argv;
fs.mkdirSync(OUT + '/shots', { recursive: true });
const LOG = (f, o) => fs.appendFileSync(OUT + '/' + f, JSON.stringify(o) + '\n');
const say = (...a) => { const s = a.join(' '); console.log(s); fs.appendFileSync(OUT + '/run.log', s + '\n'); };

let page, ctx, now = new Date(START).getTime();
let rnd = (() => { let s = 12345; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; })();
const C = { taps: 0, drags: 0, gen: 0, merges: 0, sells: 0, orders: 0, sessions: 0, overlays: 0 };
let curLvl = 0, lvlT0 = now, lvlC0 = { ...C }, unknown = new Set();

async function adv(ms) { now += ms; await page.clock.runFor(ms); }
async function tap(x, y, ms = 1200) { C.taps++; await page.mouse.click(x, y); await adv(ms); }
async function drag(a, b) { C.drags++; await page.mouse.move(a[0], a[1]); await page.mouse.down();
  for (let i = 1; i <= 6; i++) { await page.mouse.move(a[0] + (b[0] - a[0]) * i / 6, a[1] + (b[1] - a[1]) * i / 6); await page.clock.runFor(16); }
  await page.mouse.up(); await adv(1800); }

// ---------- read-only observation ----------
const OBS = () => {
  const vis = e => e && !e.hidden && e.offsetParent !== null && getComputedStyle(e).visibility !== 'hidden';
  const ctr = e => { const r = e.getBoundingClientRect(); return [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)]; };
  const $ = s => document.querySelector(s);
  const o = { ov: null };
  const ovs = [['#scene', '#scNext'], ['#reveal', '#reveal button'], ['#lvlup', '#luGo'], ['#guide', '#gSkip'], ['#title', '#tgo'], ['#cloudq', '#cqNo'],
    ['#remq', '#remNo'], ['#confirm', '#newNo'], ['#pay', '#payNo'], ['#ad', '#adNo'], ['#tview', '#tvX'], ['#help', '#helpClose'], ['#menu', '#menuClose'], ['#sheet', '#shX']];
  for (const [w, b] of ovs) { const W = $(w); if (W && !W.hidden && getComputedStyle(W).display !== 'none') { const B = $(b); if (B && vis(B)) { o.ov = { w, xy: ctr(B), txt: (W.innerText || '').replace(/\s+/g, ' ').slice(0, 300) }; break; } } }
  // any other dialog-like overlay we do not know
  if (!o.ov) { const d = [...document.querySelectorAll('[role=dialog],.modal')].find(e => !e.hidden && getComputedStyle(e).display !== 'none' && e.offsetParent && e.id !== 'adBox');
    if (d) { const b = [...d.querySelectorAll('button')].find(vis); o.ov = { w: '#' + (d.id || d.className), xy: b ? ctr(b) : null, txt: d.innerText.replace(/\s+/g, ' ').slice(0, 300), unknown: 1 }; } }
  const et = ($('#energy') || {}).textContent || ''; const m = et.match(/(\d+)\s*\/\s*(\d+)(?:\s*\+(\d+))?/);
  o.E = m ? +m[1] : 0; o.Emax = m ? +m[2] : 0; o.backup = m && m[3] ? +m[3] : 0;
  { const t = (($('#coins') || {}).innerText || '0').toLowerCase().replace(/,/g, ''); const m2 = t.match(/([\d.]+)\s*([km]?)/); o.coins = m2 ? Math.round(parseFloat(m2[1]) * (m2[2] === 'k' ? 1e3 : m2[2] === 'm' ? 1e6 : 1)) : 0; }
  o.lvl = +(($('#lvN') || {}).innerText || '0'); o.xp = ($('#xpT') || {}).innerText || '';
  const pg = $('#prog'); o.prog = pg ? pg.innerText.trim() : ''; o.tillReady = !!(pg && pg.classList.contains('ready') && vis(pg)); o.progXY = pg ? ctr(pg) : null;
  o.street = (($('#stName') || {}).innerText || '').trim();
  o.cells = [...document.querySelectorAll('#board .cell')].map(e => { const im = e.querySelector('img'); const src = im ? im.getAttribute('src') : '';
    const mm = src.match(/art\/(?:gen-)?([a-z]+)(?:-(\d+))?\.png/); const cl = e.classList;
    return { i: +e.dataset.i, xy: ctr(e), gen: cl.contains('gen'), item: cl.contains('item'), c: mm ? mm[1] : null, l: mm && mm[2] ? +mm[2] : 0,
      deb: cl.contains('debris'), parcel: cl.contains('parcel'), flask: cl.contains('flask'), bin: cl.contains('bin'), binFull: cl.contains('full'), crow: cl.contains('crow'), fire: cl.contains('fire'), risk: cl.contains('risk'),
      gold: cl.contains('gold'), empty: !e.firstChild, ready: cl.contains('ready') }; });
  o.orders = [...document.querySelectorAll('#orders .order')].filter(vis).map(d => { const b = [...d.querySelectorAll('button.btn')].find(vis);
    return { name: (d.querySelector('b') || {}).innerText || '', train: d.classList.contains('train'), txt: d.innerText.replace(/\s+/g, ' ').slice(0, 80),
      btn: b && !b.disabled ? ctr(b) : null, btnTxt: b ? b.innerText.replace(/\s+/g, ' ') : '',
      needs: [...d.querySelectorAll('.need')].map(n => ({ c: n.dataset.c, l: +n.dataset.l, have: n.classList.contains('have') })) }; });
  const ev = $('#evbar'); o.ev = ev && vis(ev) ? { txt: ev.innerText.replace(/\s+/g, ' ').slice(0, 160), btns: [...ev.querySelectorAll('button')].filter(b => vis(b) && !b.disabled).map(b => ({ t: b.innerText.replace(/\s+/g, ' '), xy: ctr(b) })) } : null;
  o.info = [...document.querySelectorAll('#info button')].filter(vis).map(b => ({ t: b.innerText.trim(), xy: ctr(b) }));
  o.note = (($('#info') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 200);
  o.giftDot = !!($('#giftBtn') && $('#giftBtn').classList.contains('has')); o.giftXY = $('#giftBtn') ? ctr($('#giftBtn')) : null;
  o.nextXY = $('#nextBtn') && vis($('#nextBtn')) ? ctr($('#nextBtn')) : null; o.lvXY = ctr($('#lvBtn')); o.menuXY = ctr($('#menuBtn'));
  o.shed = (($('#shedN') || {}).innerText || '');
  return o;
};
const obs = () => page.evaluate(OBS);
// find visible enabled button by regex (optionally inside a container); scrolls it into view like a finger scroll would
const findBtn = (re, within = 'body') => page.evaluate(([re, within]) => {
  const R = new RegExp(re); const box = document.querySelector(within) || document.body;
  const b = [...box.querySelectorAll('button')].find(b => b.offsetParent && !b.disabled && R.test(b.innerText.trim().replace(/\s+/g, ' ')));
  if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { xy: [Math.round(r.x + r.width / 2), Math.round(r.y + r.height / 2)], t: b.innerText.trim().replace(/\s+/g, ' ') };
}, [re, within]);
async function press(re, within, ms) { const b = await findBtn(re, within); if (!b) return null; await tap(b.xy[0], b.xy[1], ms); return b.t; }

async function clearOverlays(maxN = 12) {
  for (let n = 0; n < maxN; n++) { const o = await obs(); if (!o.ov) return o; C.overlays++;
    if (o.ov.unknown && !unknown.has(o.ov.w)) { unknown.add(o.ov.w); say('UNKNOWN overlay', o.ov.w, o.ov.txt); await page.screenshot({ path: OUT + '/shots/unknown-' + unknown.size + '.png' }); }
    if (o.ov.w === '#scene') LOG('dialogue.jsonl', { t: new Date(now).toISOString(), lvl: o.lvl, txt: o.ov.txt });
    if (o.ov.w === '#lvlup') LOG('levelups.jsonl', { t: new Date(now).toISOString(), txt: o.ov.txt });
    if (o.ov.w === '#reveal') LOG('reveals.jsonl', { t: new Date(now).toISOString(), lvl: o.lvl, txt: o.ov.txt });
    if (!o.ov.xy) { await page.keyboard.press('Escape'); await adv(500); continue; }
    await tap(o.ov.xy[0], o.ov.xy[1], 900); }
  return obs();
}

// ---------- strategy ----------
function needMap(o) { const need = {}; const maxL = {};
  for (const od of o.orders) for (const n of od.needs) { const k = n.c + n.l; need[k] = (need[k] || 0) + 1; maxL[n.c] = Math.max(maxL[n.c] || 0, n.l); }
  return { need, maxL }; }
function pickMerge(o, free) { const { need, maxL } = needMap(o); const g = {};
  for (const c of o.cells) if (c.item && c.c && c.l && !c.fire && !c.crow) { const k = c.c + c.l; (g[k] = g[k] || []).push(c); }
  const cand = Object.entries(g).filter(([k, a]) => { const c = a[0].c, l = a[0].l; const spare = a.length - (need[c + l] || 0);
    if (spare < 2 || l >= 8 || (/^ev/.test(c) && l >= 5 && (maxL[c] || 0) <= l)) return false; if (free < 6) return true; return l < (maxL[c] || 0) || free < 12; })
    .sort((A, B) => A[1][0].l - B[1][0].l);
  return cand.length ? cand[0][1] : null; }
function pickGen(o) { const gens = o.cells.filter(c => c.gen && c.c); if (!gens.length) return null; const has = new Set(gens.map(g => g.c));
  let best = null;
  for (const od of o.orders) for (const n of od.needs) { if (n.have || !has.has(n.c)) continue;
    let cost = 2 ** (n.l - 1); for (const c of o.cells) if (c.item && c.c === n.c && c.l < n.l) cost -= 2 ** (c.l - 1);
    cost = Math.max(1, cost) * (od.train ? 0.9 : 1); if (!best || cost < best.cost) best = { cost, c: n.c }; }
  const c = best ? best.c : gens[Math.floor(rnd() * gens.length)].c; return gens.find(g => g.c === c); }

let sidingFull = false;
async function sellOne(o) { // board full: first use the shed (Store), then sell the least useful part, as a player would
  const { need, maxL } = needMap(o);
  const shedFree = (() => { const m = (o.shed || '').match(/(\d+)\s*\/\s*(\d+)/); return m ? +m[2] - +m[1] : 0; })();
  // what a player clears first: top-of-line parts nothing needs, seasonal parts past the stall levels, parts above every open need; then the smallest
  const junk = c => (c.l >= 8 || (/^ev/.test(c.c) && c.l > 5)) ? 0 : (c.l >= 5 && c.l > (maxL[c.c] || 0)) ? 1 : 2;
  const cand = o.cells.filter(c => c.item && c.c && !need[c.c + c.l]).sort((a, b) => (junk(a) - junk(b)) || (a.gold - b.gold) || (a.l - b.l));
  for (const v of cand.slice(0, 4)) {
    for (let k = 0; k < 2; k++) { await tap(v.xy[0], v.xy[1], 600);
      const b = await page.evaluate(() => [...document.querySelectorAll('#info button')].filter(b => b.offsetParent).map(b => b.innerText.trim()));
      if (b.some(t => /^Exhibit/.test(t)) && await press('^Exhibit', '#info', 900)) { C.exhibits = (C.exhibits || 0) + 1; return true; } // late game: level 8 parts go to the county exhibition
      if (b.some(t => /^Sell/.test(t))) { const how = shedFree > 0 && v.l >= 3 && junk(v) === 2 ? '^Store$' : '^Sell';
        const siding = v.l >= 7 && !/^ev/.test(v.c) && b.some(t => /^Store$/.test(t)); // level 7-8 parts can wait on the free Express siding
        if (siding && !sidingFull && await press('^Store$', '#info', 900)) { // the siding may be full: check the part really left the yard
          const still = await page.evaluate(i => { const e = document.querySelector('#board .cell[data-i="' + i + '"]'); return !!(e && e.querySelector('img')); }, v.i);
          if (!still) { C.stores = (C.stores || 0) + 1; return true; } sidingFull = true; continue; }
        if (await press(how, '#info', 900)) { if (how === '^Store$') C.stores = (C.stores || 0) + 1; else C.sells++; return true; }
        if (how === '^Store$' && await press('^Sell', '#info', 900)) { C.sells++; return true; } } } }
  await page.screenshot({ path: OUT + '/shots/sellfail-L' + o.lvl + '-' + C.sessions + '.png' }); return false; }

async function shedManage(o, wantChain) { // open the shed by tapping its button, like a player
  const r = await page.evaluate(() => { const b = document.querySelector('#shedBtn').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
  await tap(r[0], r[1], 900); let did = [];
  if (wantChain) { const b = await page.evaluate(c => { const e = document.querySelector('#shB button.slot.c-' + c); if (!e) return null; e.scrollIntoView({ block: 'center' }); const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }, wantChain);
    if (b) { await tap(b[0], b[1], 900); did.push('took out ' + wantChain); } }
  else { if (await press('^Rack the', '#sheet', 900)) did.push('racked idle crates');
    for (let i = 0; i < 3; i++) { const b = await findBtn('^Add a slot', '#sheet'); if (!b) break; const price = +b.t.replace(/[^\d]/g, ''); const c = (await obs()).coins; if (price > c / 10 || price > 2000) break; await tap(b.xy[0], b.xy[1], 700); did.push('slot ' + price); } }
  LOG('shed.jsonl', { t: new Date(now).toISOString(), lvl: o.lvl, did }); await clearOverlays(); return did.length > 0; }

async function routine(o, first) {
  // till, daily gift, wheel, tasks, chest, festival, achievements, workshop. All by tapping the same buttons a person would.
  if (o.tillReady) { const before = o.coins; await tap(o.progXY[0], o.progXY[1]); const a = await obs(); LOG('till.jsonl', { t: new Date(now).toISOString(), chip: o.prog, before, after: a.coins }); }
  if (o.giftDot || first) {
    await tap(o.giftXY[0], o.giftXY[1], 900);
    if (first) { await page.waitForTimeout(400); await page.screenshot({ path: OUT + '/shots/today-' + new Date(now).toISOString().slice(0, 10) + '.png' }); }
    if (await press('^Spin$', '#sheet', 4500)) { const a = await obs(); LOG('wheel.jsonl', { t: new Date(now).toISOString(), note: a.note }); }
    const d = await press('^Collect day', '#sheet', 1200); if (d) LOG('gift.jsonl', { t: new Date(now).toISOString(), what: d });
    // the Today tab can hold the seasonal fair stall and the festival link
    for (let i = 0; i < 6; i++) if (!await press('^(Collect|Open|Claim|Give|Fill)( |$)', '#sheet', 900)) break;
    if (await press('^Tasks', '#sheet', 700)) for (let i = 0; i < 8; i++) if (!await press('^(Collect|Open)$', '#sheet', 1200)) break;
    await clearOverlays(); }
  // "What's next" best step when it is a reward to collect
  for (let k = 0; k < 4; k++) { const a = await obs(); if (!a.nextXY) break; await tap(a.nextXY[0], a.nextXY[1], 800);
    const best = await page.evaluate(() => { const s = document.querySelector('#sheet'); return s ? s.innerText.replace(/\s+/g, ' ').slice(0, 220) : ''; });
    const m = best.match(/BEST NEXT STEP (.*?) Go/); if (!m || !/^(Collect|Claim|Open|Spin)/.test(m[1])) { await clearOverlays(); break; }
    await press('^Go$', '#sheet', 900); let got = 0;
    for (let i = 0; i < 10; i++) { const t = await press('^(Collect|Open|Claim|Spin|[0-9,]+ coins)$', '#sheet', 1000); if (!t) break; got++; }
    LOG('claims.jsonl', { t: new Date(now).toISOString(), step: m[1], got }); await clearOverlays(); if (!got) break; }
  // workshop: buy the cheapest crate upgrade when well off (a careful player keeps a reserve)
  if (first) { const a = await obs(); if (a.lvl >= 6) { await tap(a.menuXY[0], a.menuXY[1], 700); if (await press('^Workshop$', '#menu', 900)) {
      for (let i = 0; i < 3; i++) { const p = await page.evaluate(() => { const bs = [...document.querySelectorAll('#sheet button')].filter(b => b.offsetParent && !b.disabled && /^[0-9,]+ coins$/.test(b.innerText.trim()));
          const v = bs.map(b => ({ v: +b.innerText.replace(/[^\d]/g, ''), b })).sort((x, y) => x.v - y.v)[0]; if (!v) return null; v.b.scrollIntoView({ block: 'center' }); const r = v.b.getBoundingClientRect(); return { v: v.v, xy: [r.x + r.width / 2, r.y + r.height / 2] }; });
        const c = (await obs()).coins; if (!p || c < p.v * 1.5 + 200) break; await tap(p.xy[0], p.xy[1], 900); LOG('spend.jsonl', { t: new Date(now).toISOString(), what: 'crate upgrade', price: p.v }); } }
      await clearOverlays(); } }
}

let tried = {}, triedXp = '';
async function playSession(sessCap) {
  C.sessions++; const s0 = { ...C }; shedTried = false; sidingFull = false; rackTried = new Set(); tried = {}; triedXp = ''; let o = await clearOverlays(); const startE = o.E + o.backup; const t0 = now; let idle = 0;
  const first = !lastDay || lastDay !== new Date(now).toDateString(); lastDay = new Date(now).toDateString();
  await routine(o, first);
  for (let step = 0; step < sessCap; step++) {
    o = await clearOverlays();
    if (o.lvl !== curLvl) await onLevel(o);
    if (reachedOnce && !+EXTRA) break;
    if (o.tillReady && step % 40 === 0) { await tap(o.progXY[0], o.progXY[1]); continue; }
    if (o.xp !== triedXp) { tried = {}; triedXp = o.xp; }
    const od = o.orders.find(x => x.btn && /^(Build|Give|Load|Deliver|Fill|Open|Fix|Run|Meet)/.test(x.btnTxt) && (tried[x.txt] || 0) < 4); if (od) {
      const VW = page.viewportSize().width;
      if (od.btn[0] < 10 || od.btn[0] > VW - 10) { // card scrolled out of view: swipe the card strip, as a player would
        const sy = od.btn[1];
        await page.mouse.move(VW / 2, sy); await page.mouse.wheel(od.btn[0] - VW / 2, 0); await adv(600); tried[od.txt] = (tried[od.txt] || 0) + 1; continue; }
      tried[od.txt] = (tried[od.txt] || 0) + 1; C.orders++; LOG('orders.jsonl', { t: new Date(now).toISOString(), lvl: o.lvl, name: od.name, btn: od.btnTxt }); await tap(od.btn[0], od.btn[1], 1500); continue; }
    if (o.ev) { const b = o.ev.btns.find(b => /batten|shut|secure|collect|claim|chase|shoo|put out|close up|take/i.test(b.t));
      const evk = o.ev.txt.replace(/[0-9:]+/g, '').slice(0, 40); if (!evSeen.has(evk)) { evSeen.add(evk); LOG('events.jsonl', { t: new Date(now).toISOString(), lvl: o.lvl, ev: o.ev.txt, btns: o.ev.btns.map(b => b.t) }); }
      if (b) { await tap(b.xy[0], b.xy[1], 1200); continue; } }
    const fire = o.cells.find(c => c.fire || c.crow); if (fire) { await tap(fire.xy[0], fire.xy[1], 700); continue; }
    const free = o.cells.filter(c => c.empty).length;
    const pc = o.cells.find(c => c.parcel); if (pc && free > 3) { await tap(pc.xy[0], pc.xy[1], 1200); continue; }
    const fl = o.cells.find(c => c.flask); if (fl && o.E < o.Emax - 20) { await tap(fl.xy[0], fl.xy[1], 900); continue; }
    const bin = o.cells.find(c => c.bin && c.binFull); if (bin && free > 4) { await tap(bin.xy[0], bin.xy[1], 1000); continue; }
    if (free <= 2 && !shedTried) { shedTried = true; if (await shedManage(o)) continue; }
    { const gens = new Set(o.cells.filter(c => c.gen).map(c => c.c)); const miss = o.orders.flatMap(x => x.needs).find(n => !n.have && !gens.has(n.c) && !/^ev/.test(n.c));
      if (miss && free > 0 && !rackTried.has(miss.c)) { rackTried.add(miss.c); if (await shedManage(o, miss.c)) continue; } }
    const mp = pickMerge(o, free); if (mp) { C.merges++; await drag(mp[0].xy, mp[1].xy); continue; }
    if (free === 0) { const deb = o.cells.find(c => c.deb); if (deb && o.E > 0) { await tap(deb.xy[0], deb.xy[1], 900); continue; }
      if (await sellOne(o)) continue; say('board full and nothing to sell at lvl', o.lvl); break; }
    if (o.E <= 0) break; // the backup tank pours in by itself when it is there; out of energy: put the phone down
    const g = pickGen(o); if (!g) { if (++idle > 3) break; await adv(5000); continue; }
    C.gen++; await tap(g.xy[0], g.xy[1], 1100);
  }
  o = await obs();
  LOG('sessions.jsonl', { start: new Date(t0).toISOString(), mins: Math.round((now - t0) / 60000), lvl: o.lvl, xp: o.xp, startE, endE: o.E, coins: o.coins, prog: o.prog, street: o.street,
    taps: C.taps - s0.taps, gen: C.gen - s0.gen, merges: C.merges - s0.merges, orders: C.orders - s0.orders, sells: C.sells - s0.sells, shed: o.shed });
  say(new Date(now).toISOString().slice(0, 16), 'session', C.sessions, 'L' + o.lvl, o.xp, 'E' + o.E, 'C' + o.coins, o.prog, '|', o.street, 'gen', C.gen - s0.gen);
}
let shedTried = false, rackTried = new Set(); let lastDay = null, reachedOnce = false; const evSeen = new Set(); const T0 = now;
async function onLevel(o) {
  if (curLvl) { const d = {}; for (const k in C) d[k] = C[k] - lvlC0[k];
    LOG('levels.jsonl', { lvl: curLvl, reachedNext: o.lvl, at: new Date(now).toISOString(), day: Math.floor((now - T0) / 864e5) + 1, hoursOnLevel: +((now - lvlT0) / 36e5).toFixed(1), ...d, coins: o.coins, prog: o.prog, street: o.street }); }
  curLvl = o.lvl; lvlT0 = now; lvlC0 = { ...C };
  await page.screenshot({ path: OUT + '/shots/L' + String(o.lvl).padStart(2, '0') + '.png' });
  if (o.lvl >= +TARGET) reachedOnce = true;
}

(async () => {
  ctx = await chromium.launchPersistentContext(PROFILE, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
  page = ctx.pages()[0] || await ctx.newPage();
  page.on('pageerror', e => { say('PAGEERROR', e.message); LOG('errors.jsonl', { t: new Date(now).toISOString(), e: e.message }); });
  page.on('console', m => { if (m.type() === 'error') LOG('errors.jsonl', { t: new Date(now).toISOString(), console: m.text() }); });
  await page.clock.install({ time: new Date(now) });
  await page.goto(URL); await adv(1500);
  const SLOTS = [[7, 30], [12, 30], [18, 0], [21, 30]];
  for (let day = 0; day < +MAXDAYS; day++) {
    for (const [h, mi] of SLOTS) {
      const d = new Date(now); const tgt = new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, mi + Math.floor(rnd() * 40) - 20).getTime();
      if (tgt <= now) continue; if (rnd() < 0.12) continue; // a skipped session now and then
      await page.clock.fastForward(tgt - now); now = tgt;
      await page.reload(); await adv(1500); // reopening the app
      await playSession(1000);
      if (reachedOnce && !+EXTRA) break;
    }
    if (reachedOnce && !+EXTRA) break;
    if (reachedOnce) { // keep playing EXTRA more days past the target to see what comes after
      if (!globalThis.extra) globalThis.extra = day + +EXTRA; if (day >= globalThis.extra) break; }
    const d = new Date(now); const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 5).getTime(); await page.clock.fastForward(next - now); now = next;
  }
  const o = await obs(); fs.writeFileSync(OUT + '/stopped-at.txt', new Date(now).toISOString()); say('DONE', new Date(now).toISOString(), 'L' + o.lvl, o.prog, JSON.stringify(C));
  await page.screenshot({ path: OUT + '/shots/final.png' }); await ctx.close();
})().catch(e => { say('FATAL', e.stack); process.exit(1); });
