// Larkspur autoplayer for the assessment. It plays ONLY through on-screen input
// (mouse clicks and drags on element positions). page.evaluate is used to READ
// what is on screen (DOM text, classes, rects), never to change game state.
// Waiting is simulated by fast-forwarding the browser clock, the same as a
// player putting the phone down for a while.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const PROFILE = process.env.PROFILE || './bot-profile';
const OUT = process.env.OUT || './bot-out';
const URL = process.env.URL || 'http://localhost:8765/index.html'; /* round 4: same driver as runs C and D except the reward routine */
const TARGET = +(process.env.TARGET || 60);
const MAX_SIM_DAYS = +(process.env.DAYS || 60);
const MAX_STEPS = +(process.env.STEPS || 200000);
fs.mkdirSync(OUT + '/shots', { recursive: true });
const log = (f, o) => fs.appendFileSync(path.join(OUT, f), JSON.stringify(o) + '\n');
const say = s => { const l = `[${new Date().toISOString().slice(11, 19)}] ${s}`; console.log(l); fs.appendFileSync(path.join(OUT, 'run.log'), l + '\n'); };

let page, ctx;
const sleep = ms => page.waitForTimeout(ms);

// ---------- reading the screen ----------
const READ = () => {
  const vis = e => e && !e.hidden && e.getClientRects().length > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
  const rc = e => { const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height }; };
  const cells = [...document.querySelectorAll('#board > .cell')].map((c, i) => {
    const img = c.querySelector('img.pi');
    const src = img ? img.getAttribute('src').replace('art/', '').replace('.png', '') : '';
    const gen = c.classList.contains('gen'); const cost2 = !!c.querySelector('.tc2');
    let line = null, lv = 0;
    if (src && !gen) { const m = src.match(/^([a-z]+)-(\d)$/); if (m) { line = m[1]; lv = +m[2]; } else line = src; }
    return { i, src, gen, cost2, genLine: gen ? src.replace('gen-', '') : null, ready: c.classList.contains('ready'), line, lv,
      locked: !!c.querySelector('.lock,.locked') || c.classList.contains('locked') || /lock/.test(c.className), cls: c.className, label: c.getAttribute('aria-label') || '', ...rc(c) };
  });
  const orders = [...document.querySelectorAll('#orders > *')].filter(vis).map(o => {
    const btn = [...o.querySelectorAll('button.btn')].filter(vis)[0];
    const x = o.querySelector('button.x');
    return { title: (o.querySelector('b') || {}).innerText || '', cls: o.className, text: o.innerText.replace(/\n+/g, ' / '),
      needs: [...o.querySelectorAll('button.need')].map(n => ({ c: n.dataset.c, l: +n.dataset.l, still: /still needed/.test(n.getAttribute('aria-label') || ''), label: n.getAttribute('aria-label') })),
      btn: btn ? { ...rc(btn), dis: btn.disabled, text: btn.innerText.trim(), label: btn.getAttribute('aria-label') } : null,
      x: x && vis(x) ? rc(x) : null };
  });
  // overlays
  let overlay = null;
  for (const sel of ['#reveal', '#lvlup', '#scene', '#confirm', '#pay', '#remq', '#cloudq', '#ad', '#guide', '#help', '#sheet', '#menu', '#tview', '[role=dialog]', '[role=alertdialog]']) {
    for (const el of document.querySelectorAll(sel)) {
      if (!vis(el) || el.getBoundingClientRect().height < 20) continue;
      const btns = [...el.querySelectorAll('button')].filter(b => vis(b) && !b.disabled).map(b => ({ t: b.innerText.trim(), id: b.id, ...rc(b) }));
      overlay = { id: el.id || el.className, text: el.innerText.replace(/\n+/g, ' / ').slice(0, 700), btns };
      break;
    }
    if (overlay) break;
  }
  const num = s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ').trim() : ''; };
  const prog = document.getElementById('prog');
  const info = document.getElementById('info');
  return {
    energy: num('#energy'), coins: num('#coins'), lvl: num('#lvN') || num('#lvBtn'), xp: num('#xpT'),
    cells, orders, overlay,
    till: prog && /ready/.test(prog.className) ? rc(prog) : null,
    infoBtns: info ? [...info.querySelectorAll('button')].filter(vis).map(b => ({ t: b.innerText.trim(), ...rc(b) })) : [],
    toast: num('#toast'), infoText: info ? info.innerText.replace(/\n+/g, ' / ').slice(0, 200) : '',
    giftDot: !!document.querySelector('#giftBtn .dot, #giftBtn i, #giftBtn.on'), giftHas: !!document.querySelector('#giftBtn.has'),
  };
};

// ---------- input ----------
async function click(p) { await page.mouse.click(p.x, p.y); await sleep(+(process.env.CLICKMS || 70)); }
async function drag(a, b) {
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  for (let i = 1; i <= 4; i++) { await page.mouse.move(a.x + (b.x - a.x) * i / 4, a.y + (b.y - a.y) * i / 4); await sleep(8); }
  await page.mouse.up(); await sleep(+(process.env.DRAGMS || 110));
}

// ---------- stats ----------
const st = { taps: 0, merges: 0, builds: 0, loads: 0, gives: 0, sells: 0, dismissed: 0, till: 0, waits: 0, waitMin: 0, steps: 0, sessions: 1, simMin: 0, overlays: 0, stuckWaits: 0 };
let lastLvl = 0, lvlStart = { ...st }, dayIdx = 0, minuteOfDay = 9 * 60; // start 9am day 0
const seenDialog = new Set();
const noop = {};

function parseNum(s) { const m = (s || '').match(/(-?[\d,]+(?:\.\d+)?)\s*([kKmM]?)/); if (!m) return 0; let v = +m[1].replace(/,/g, ''); if (/k/i.test(m[2])) v *= 1e3; if (/m/i.test(m[2])) v *= 1e6; return Math.round(v); }
function energyNow(s) { return parseNum(s.energy); }

let ovRepeat = { k: '', n: 0 };
async function handleOverlay(s) {
  const o = s.overlay; if (!o) return false;
  st.overlays++;
  const key = o.id + '|' + o.text.slice(0, 160);
  if (!seenDialog.has(key)) { seenDialog.add(key); log('overlays.jsonl', { lvl: s.lvl, day: dayIdx, id: o.id, text: o.text, btns: o.btns.map(b => b.t) }); }
  if (o.id === 'sheet' || o.id === 'menu') { const bk = o.btns.find(x => /^Back to the yard|^Back$|^Close/.test(x.t)) || o.btns.find(x => /X$|Close|close/.test(x.id)); if (bk) { await click(bk); await sleep(300); return true; } await page.keyboard.press('Escape'); await sleep(300); return true; }
  ovRepeat = (ovRepeat.k === key) ? { k: key, n: ovRepeat.n + 1 } : { k: key, n: 1 };
  if (ovRepeat.n > 8) { const bk = o.btns.find(x => /Back|Close|Not now|Later|No thanks/.test(x.t)) || o.btns.find(x => /X$|Close|close/.test(x.id)); log('errors.jsonl', { lvl: s.lvl, day: dayIdx, stuck: o.id, btns: o.btns.map(b => b.t) }); if (bk) { await click(bk); } else { await page.keyboard.press('Escape'); } ovRepeat.n = 0; await sleep(300); return true; }
  const pref = ['Next', 'Close', 'Wonderful', 'Collect', 'Claim', 'Spin', 'Got it', 'OK', 'Continue', "Let's play", 'Done', 'Nice', 'Open', 'Start', 'Yes, merge', 'Back to the yard', 'Not now', 'Later', 'No thanks', 'Back'];
  let b = null;
  for (const p of pref) { b = o.btns.find(x => x.t.startsWith(p) && !/Watch|ad\b|Buy|\$|Restock|New game/i.test(x.t)); if (b) break; }
  if (!b) b = o.btns.find(x => /✕|×|^x$/i.test(x.t) || /X$|Close|close/.test(x.id));
  if (!b) { await page.keyboard.press('Escape'); await sleep(300); return true; }
  await click(b); await sleep(250);
  return true;
}

// Daily routine: open gift sheet, collect everything free, spin wheel, then back.
let lastDailyDay = -1;
const SHEETBTNS = () => [...document.querySelectorAll('#sheet button, #lvlup button, [role=dialog] button')].filter(b => b.getClientRects().length && !b.disabled && getComputedStyle(b).visibility !== 'hidden')
  .map(b => { const r = b.getBoundingClientRect(); return { t: b.innerText.trim().replace(/\s+/g, ' '), x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
/* round 4 fix: sheets can be taller than the screen, and a click by position on a button below the fold missed.
   PICK finds the button, scrolls it to the middle of its sheet, then reads where it is. */
const PICK = ({ re, ex, sel }) => { const b = [...document.querySelectorAll(sel || '#sheet button, #lvlup button, [role=dialog] button')].find(b => b.getClientRects().length && !b.disabled && getComputedStyle(b).visibility !== 'hidden' && new RegExp(re).test(b.innerText.trim().replace(/\s+/g, ' ')) && !(ex && new RegExp(ex, 'i').test(b.innerText.trim())));
  if (!b) return null; b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { t: b.innerText.trim().replace(/\s+/g, ' '), x: r.x + r.width / 2, y: r.y + r.height / 2 }; };
const SHEETSIG = () => { const e = document.getElementById('shB'); return (e ? e.innerText : '') + '|' + ((document.getElementById('shT') || {}).textContent || ''); };
async function sheetLoop(tag, tabsRe) {
  const visited = new Set();
  for (let k = 0; k < 16; k++) {
    const btns = await page.evaluate(SHEETBTNS);
    const b = await page.evaluate(PICK, { re: '^(Collect|Spin|Claim|Open the chest|Open)', ex: 'ad|Watch' });
    if (b) { log('daily.jsonl', { day: dayIdx, tag, btn: b.t }); await click(b); await sleep(1800); continue; }
    const tab = btns.find(b => tabsRe.test(b.t) && !visited.has(b.t.split(' ')[0]));
    if (tab) { visited.add(tab.t.split(' ')[0]); const tb = await page.evaluate(PICK, { re: '^' + tab.t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }); await click(tb || tab); await sleep(700); continue; }
    break;
  }
  const btns = await page.evaluate(SHEETBTNS);
  const back = btns.find(b => /^Back to the yard/.test(b.t)); if (back) { await click(back); await sleep(500); }
}
/* round 4 driver: rewards are collected once a day and whenever the gift button shows its red dot, at most once per
   session (the first driver collected once a day, so tasks finished during the day were lost at midnight). On the
   Town Board it opens each ready row, collects what that page offers, and returns to the board. */
let lastRoutineSess = -1;
async function collectPage(tag) {
  let same = 0;
  for (let k = 0; k < 14; k++) {
    const before = await page.evaluate(SHEETSIG);
    const b = await page.evaluate(PICK, { re: '^(Collect|Spin|Claim|Open)', ex: '\\bad\\b|Watch' });
    if (!b) break; log('daily.jsonl', { day: dayIdx, sess: st.sessions, tag, btn: b.t }); await click(b); await sleep(1800);
    if (await page.evaluate(SHEETSIG) === before) { if (++same >= 2) { log('errors.jsonl', { day: dayIdx, bot: 'click changed nothing: ' + tag + ' / ' + b.t }); break } } else same = 0;
  }
}
async function dailyRoutine() {
  lastDailyDay = dayIdx; lastRoutineSess = st.sessions;
  const r = await page.evaluate(() => { const e = document.getElementById('giftBtn'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  if (!r) return;
  await click(r); await sleep(800);
  const title = await page.evaluate(() => (document.getElementById('shT') || {}).textContent || '');
  if (!/Town Board/.test(title)) { await sheetLoop('gift', /^(Today|Tasks|Wheel|Week|Weekly|Spin)/); return; }
  const done = new Set();
  for (let round = 0; round < 10; round++) {
    const row = await page.evaluate(done => { const b = [...document.querySelectorAll('#shB .wk.brd button[data-board]')].find(b => b.getClientRects().length && !done.includes(b.getAttribute('aria-label') || '')); if (!b) return null;
      b.scrollIntoView({ block: 'center' }); const q = b.getBoundingClientRect(); return { t: b.getAttribute('aria-label') || '', x: q.x + q.width / 2, y: q.y + q.height / 2 } }, [...done]);
    if (!row) break; done.add(row.t);
    await click(row); await sleep(800);
    const where = await page.evaluate(() => (document.getElementById('shT') || {}).textContent || '');
    if (/Town Board/.test(where)) { log('errors.jsonl', { day: dayIdx, bot: 'board row click missed: ' + row.t }); continue; }
    await collectPage(row.t.replace(/^[^:]*: /, ''));
    const back = await page.evaluate(PICK, { re: 'Town Board' }); if (!back) break; await click(back); await sleep(600);
  }
  const bk = await page.evaluate(PICK, { re: '^Back to the yard' }); if (bk) { await click(bk); await sleep(500); }
}

// Spend surplus coins like a sensible player: after a crate tap, if the footer offers Upgrade and
// coins are well above what the visible build cards cost, upgrade that crate.
async function maybeUpgrade(s) {
  const coins = parseNum(s.coins);
  const costs = s.orders.map(o => o.btn && /Build/.test(o.btn.text) ? parseNum(o.btn.text) : 0);
  const reserve = Math.max(300, 2 * costs.reduce((a, b) => a + b, 0));
  if (coins < reserve) return false;
  const s2 = await page.evaluate(READ);
  const up = s2.infoBtns.find(b => /^Upgrade/.test(b.t));
  if (!up) return false;
  await click(up); await sleep(700);
  const btns = await page.evaluate(SHEETBTNS);
  const afford = b => parseNum(b.t) <= coins - Math.floor(reserve / 2);
  const buy = btns.filter(b => /^(Upgrade|Buy)?\s*[\d,]+ coins$/.test(b.t) && !/\$/.test(b.t) && afford(b)).sort((a, b) => parseNum(a.t) - parseNum(b.t))[0];
  log('spend.jsonl', { day: dayIdx, lvl: s.lvl, coins, offered: btns.map(b => b.t).slice(0, 8), chose: buy && buy.t });
  if (buy) { await click(buy); await sleep(800); st.upgrades = (st.upgrades || 0) + 1; }
  const back = (await page.evaluate(SHEETBTNS)).find(b => /^Back to the yard/.test(b.t)); if (back) await click(back);
  return !!buy;
}

async function waitFor(minutes, why) {
  st.waits++; st.waitMin += minutes; st.simMin += minutes;
  minuteOfDay += minutes;
  while (minuteOfDay >= 24 * 60) { minuteOfDay -= 24 * 60; dayIdx++; }
  await ctx.clock.fastForward(minutes * 60000); await sleep(600);
  log('waits.jsonl', { day: dayIdx, min: minutes, why });
}

// A "session" ends when the player is out of energy with nothing else useful. Then they put the phone down.
async function endSession(s, why) {
  st.sessions++;
  log('sessions.jsonl', { n: st.sessions, day: dayIdx, lvl: s.lvl, coins: s.coins, energy: s.energy, free: plan(s).free, why, orders: s.orders.map(o => o.text) });
  // Day pattern: sessions at roughly 9:00, 12:30, 17:00, 21:00. Night break until 9:00.
  const slots = [9 * 60, 12 * 60 + 30, 17 * 60, 21 * 60];
  let next = slots.find(t => t > minuteOfDay + 30);
  let mins = next ? next - minuteOfDay : 24 * 60 - minuteOfDay + slots[0];
  await waitFor(mins, why);
  // app stays open; timers catch up from Date.now
}


// Out of energy, a real player taps a crate anyway and gets the "Out of energy" sheet. Its first offer is
// 40 energy for coins (price doubles with each buy, resets daily). Buy while it costs under a third of our coins.
let ebuys = { day: -1, n: 0 };
async function buyEnergy(s) {
  const g = s.cells.find(c => c.gen); if (!g) return false;
  if (ebuys.day !== dayIdx) ebuys = { day: dayIdx, n: 0 };
  await click(g); await sleep(700);
  let bought = 0;
  for (let k = 0; k < 6; k++) {
    const r = await page.evaluate(() => { const sh = document.getElementById('sheet'); if (!sh || sh.hidden) return null;
      const t = (sh.querySelector('h2,h1,.title') || sh).innerText.slice(0, 40); const b = document.getElementById('e40');
      const coins = (document.querySelector('#coins,#coinPill,.coins') || {}).innerText || '';
      if (!b || b.disabled || !b.getClientRects().length) return { t, b: null, coins };
      const q = b.getBoundingClientRect(); return { t, coins, b: { x: q.x + q.width / 2, y: q.y + q.height / 2, text: b.innerText.trim() } }; });
    if (!r || !r.b) break;
    const price = parseNum(r.b.text), have = parseNum((await page.evaluate(READ)).coins);
    if (!price || price > have / 3) break;
    await click(r.b); await sleep(700); bought++; ebuys.n++; st.ebuys = (st.ebuys || 0) + 1;
    log('spend.jsonl', { day: dayIdx, lvl: s.lvl, energy40: price, coins: have });
    const again = await page.evaluate(() => { const sh = document.getElementById('sheet'); return sh && !sh.hidden; });
    if (!again) break;
  }
  // leave the sheet
  for (let k = 0; k < 3; k++) { const s2 = await page.evaluate(READ); if (!s2.overlay) break; await handleOverlay(s2); }
  return bought > 0;
}

function plan(s) {
  const items = s.cells.filter(c => c.line && !c.gen && !c.locked && c.lv);
  /* a cell is free only if it holds nothing: debris, parcels, flasks and the shed bin have no part picture but fill the cell */
  const free = s.cells.filter(c => !/\b(debris|parcel|flask|bin|gen|item)\b/.test(c.cls)).length;
  const gens = s.cells.filter(c => c.gen);
  // demands from every card (including those already met), cards in order
  const demands = [];
  s.orders.forEach((o, oi) => o.needs.forEach(n => demands.push({ ...n, oi, title: o.title })));
  const reserved = new Set();
  const unmet = [];
  for (const d of demands) {
    const it = items.find(c => c.line === d.c && c.lv === d.l && !reserved.has(c.i));
    if (it) reserved.add(it.i); else unmet.push(d);
  }
  return { items, free, gens, demands, reserved, unmet };
}

async function step() {
  st.steps++;
  let s = await page.evaluate(READ);
  if (s.overlay) { await handleOverlay(s); return 'overlay'; }
  const lv = parseNum(s.lvl);
  if (lv && lv !== lastLvl) {
    if (lastLvl) {
      const d = {}; for (const k in st) d[k] = st[k] - (lvlStart[k] || 0);
      log('levels.jsonl', { lvl: lastLvl, to: lv, day: dayIdx, free: plan(s).free, clock: `${Math.floor(minuteOfDay / 60)}:${String(minuteOfDay % 60).padStart(2, '0')}`, coins: s.coins, energy: s.energy, d, orders: s.orders.map(o => o.text) });
      say(`level ${lastLvl} -> ${lv}  day ${dayIdx}  coins ${s.coins}  energy ${s.energy}  taps ${d.taps} merges ${d.merges} waitMin ${d.waitMin}`);
      await page.screenshot({ path: `${OUT}/shots/L${String(lv).padStart(2, '0')}.png` });
    }
    lastLvl = lv; lvlStart = { ...st };
  }
  if (lv >= 3 && (lastDailyDay !== dayIdx || (s.giftHas && lastRoutineSess !== st.sessions))) { await dailyRoutine(); return 'daily'; }
  if (s.till) { await click(s.till); st.till++; return 'till'; }
  // press any ready card button (Build / Load / Give)
  for (const o of s.orders) if (o.btn && !o.btn.dis && /Build|Load|Give|Deliver|Send|Finish|Fill|Start|Restore|Ship|Run|Fix|Meet/.test(o.btn.text)) {
    if (o.needs.length && o.needs.some(n => n.still)) continue;
    if (/Build|Run|Fix/.test(o.btn.text) && parseNum(o.btn.text.replace(/^\D+/, '')) > parseNum(s.coins)) continue;
    const ck = o.title + '|' + o.btn.text + '|' + s.coins; if (noop[ck] >= 2) continue; noop[ck] = (noop[ck] || 0) + 1;
    await click(o.btn); await sleep(600);
    if (/Run/.test(o.btn.text)) st.legs = (st.legs || 0) + 1; else if (/Fix/.test(o.btn.text)) st.repairs = (st.repairs || 0) + 1; else if (/Build|Restore|Finish/.test(o.btn.text)) st.builds++; else if (/Load|Ship|Send/.test(o.btn.text)) st.loads++; else if (/\bwb\b/.test(o.cls)) st.wbDeliver = (st.wbDeliver || 0) + 1; else st.gives++;
    log('claims.jsonl', { lvl: s.lvl, day: dayIdx, card: o.title, btn: o.btn.text, coins: s.coins });
    return 'claim';
  }
  const p = plan(s);
  // the Workbench (new build only): when the card offers Assemble, drag one asked-for part onto the other
  for (const o of s.orders) if (/\bwb\b/.test(o.cls) && o.btn && /Assemble/.test(o.btn.text) && o.needs.length === 2) {
    const a = p.items.find(c => c.line === o.needs[0].c && c.lv === o.needs[0].l), b = a && p.items.find(c => c.i !== a.i && c.line === o.needs[1].c && c.lv === o.needs[1].l);
    if (a && b) { await drag(a, b); st.assembles = (st.assembles || 0) + 1; log('claims.jsonl', { lvl: s.lvl, day: dayIdx, card: 'Workbench', btn: 'assemble' }); return 'assemble'; }
  }
  // coal (new build only): merge two of a kind; stoke a crate with a briquette or coke, or with a lone lump when the yard is tight
  { const CN = ['Lump of coal', 'Coal briquette', 'Coke']; const coal = s.cells.map(c => ({ ...c, coal: CN.findIndex(n => c.label.startsWith(n)) + 1 })).filter(c => c.coal > 0);
    if (coal.length) {
      for (let k = 1; k < 3; k++) { const two = coal.filter(c => c.coal === k); if (two.length >= 2) { await drag(two[1], two[0]); st.coalMerges = (st.coalMerges || 0) + 1; return 'coal-merge'; } }
      const best = coal.sort((a, b) => b.coal - a.coal)[0];
      if (best.coal >= 2 || p.free <= 4) {
        const cnt = {}; p.unmet.forEach(d => cnt[d.c] = (cnt[d.c] || 0) + 1);
        const g = p.gens.filter(g => !/Stoked/.test(g.label)).sort((x, y) => (cnt[y.genLine] || 0) - (cnt[x.genLine] || 0))[0];
        if (g) { await drag(best, g); st.stokes = (st.stokes || 0) + 1; log('claims.jsonl', { lvl: s.lvl, day: dayIdx, card: 'Steam', btn: 'stoke ' + g.genLine + ' with ' + CN[best.coal - 1] }); return 'stoke'; }
      }
    } }
  const byLine = l => p.items.filter(c => c.line === l && !p.reserved.has(c.i));
  // try a merge toward an unmet demand
  for (const d of p.unmet) {
    const pool = byLine(d.c).filter(c => c.lv < d.l);
    for (let k = d.l - 1; k >= 1; k--) {
      const two = pool.filter(c => c.lv === k);
      if (two.length >= 2) { await drag(two[1], two[0]); st.merges++; return 'merge'; }
    }
  }
  const energy = energyNow(s);
  // what a player does with the odd tiles: open parcels, drink a flask when low, clear storm debris when the yard is tight
  const parcel = s.cells.find(c => /\bparcel\b/.test(c.cls));
  if (parcel && p.free > 0) { await click(parcel); st.parcels = (st.parcels || 0) + 1; return 'parcel'; }
  const flask = s.cells.find(c => /\bflask\b/.test(c.cls));
  if (flask && energy < 4) { await click(flask); st.flasks = (st.flasks || 0) + 1; return 'flask'; }
  const deb = s.cells.find(c => /\bdebris\b/.test(c.cls));
  if (deb && p.free <= 2 && energy >= 1) { await click(deb); st.debris = (st.debris || 0) + 1; return 'debris'; }
  // tap a crate for an unmet demand
  const genFor = l => p.gens.find(g => g.genLine === l && g.ready && energy >= (g.cost2 ? 2 : 1));
  if (p.free > 0 && energy > 0) {
    const counts = {};
    for (const d of p.unmet) { const g = genFor(d.c); if (g) counts[d.c] = (counts[d.c] || 0) + 1; }
    const line = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    if (line) { const g = genFor(line); const k = Math.max(1, Math.min(4, p.free - 1, g.cost2 ? Math.floor(energy / 2) : energy, counts[line] * 2)); for (let j = 0; j < k; j++) { await click(g); st.taps++; } if (st.taps % 15 === 0) await maybeUpgrade(s); return 'tap'; }
  }
  // yard full: merge any spare pair, else sell lowest spare
  if (p.free === 0) {
    const spare = p.items.filter(c => !p.reserved.has(c.i));
    const groups = {};
    spare.forEach(c => { const k = c.line + c.lv; (groups[k] = groups[k] || []).push(c); });
    const pair = Object.values(groups).filter(g => g.length >= 2 && g[0].lv < 8).sort((a, b) => a[0].lv - b[0].lv)[0];
    if (pair) { await drag(pair[1], pair[0]); st.merges++; return 'merge-spare'; }
    /* top-level parts pile up late; a player clears spare copies (keeping one per line) before selling fresh low parts */
    const by8 = {}; spare.filter(c => c.lv === 8).forEach(c => (by8[c.line] = by8[c.line] || []).push(c));
    const extra8 = Object.values(by8).filter(g => g.length >= 2).map(g => g[1])[0];
    const lowest = extra8 || spare.sort((a, b) => a.lv - b.lv)[0];
    if (lowest) {
      await click(lowest); await sleep(250);
      const s2 = await page.evaluate(READ);
      const sell = s2.infoBtns.find(b => /^Sell/.test(b.t));
      if (sell) { await click(sell); st.sells++; log('sells.jsonl', { lvl: s.lvl, item: lowest.src }); await sleep(300); const s3 = await page.evaluate(READ); if (s3.overlay) await handleOverlay(s3); return 'sell'; }
    }
  }
  // requests we cannot serve (crate for that line not on the board): dismiss
  for (const o of s.orders) if (o.x && o.needs.some(n => n.still && !p.gens.find(g => g.genLine === n.c))) { await click(o.x); st.dismissed++; log('claims.jsonl', { lvl: s.lvl, day: dayIdx, card: o.title, btn: 'dismiss(no crate)' }); return 'dismiss'; }
  // nothing useful to do now
  const why = (energy <= 0 || (energy < 2 && p.gens.length && p.gens.every(g => g.cost2))) ? 'out of energy' : (p.unmet.length ? 'blocked: ' + p.unmet.map(d => d.c + d.l + (genFor(d.c) ? '' : '(no crate)')).join(',') : 'waiting: coins/timers');
  return 'idle:' + why;
}

(async () => {
  ctx = await chromium.launchPersistentContext(PROFILE, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const SF = path.join(OUT, 'state.json');
  let saved = null; try { saved = JSON.parse(fs.readFileSync(SF, 'utf8')); } catch (e) {}
  if (saved) { dayIdx = saved.dayIdx; minuteOfDay = saved.minuteOfDay; lastDailyDay = saved.lastDailyDay; Object.assign(st, saved.st || {}); say('resuming at sim ' + new Date(saved.simNow).toISOString() + ' day ' + dayIdx); }
  await ctx.clock.install(saved ? { time: saved.simNow + 1000 } : undefined);
  global.__saveState = async () => { try { const simNow = await page.evaluate(() => Date.now()); fs.writeFileSync(SF, JSON.stringify({ simNow, dayIdx, minuteOfDay, lastDailyDay, st })); } catch (e) {} };
  page = ctx.pages()[0] || await ctx.newPage();
  process.on('SIGTERM', async () => { try { await global.__saveState(); await ctx.close(); } catch (e) {} process.exit(0); });
  page.on('pageerror', e => log('errors.jsonl', { day: dayIdx, lvl: lastLvl, err: e.message }));
  page.on('console', m => { if (m.type() === 'error') log('errors.jsonl', { day: dayIdx, lvl: lastLvl, console: m.text() }); });
  await page.goto(URL); await sleep(1500);
  let idle = 0, lastIdle = '';
  const t0 = Date.now();
  while (st.steps < MAX_STEPS && dayIdx < MAX_SIM_DAYS && lastLvl < TARGET) {
    let r;
    try { r = await step(); } catch (e) { log('errors.jsonl', { bot: String(e).slice(0, 300) }); await sleep(500); continue; }
    if (r.startsWith('idle')) {
      idle++; lastIdle = r;
      if (idle >= 2) {
        const s = await page.evaluate(READ);
        if (/out of energy/.test(r)) { if (await buyEnergy(s)) { idle = 0; continue; } await endSession(s, r); }
        else { st.stuckWaits++; await waitFor(30, r); if (st.stuckWaits % 8 === 0) await endSession(s, r); }
        idle = 0;
      }
    } else idle = 0;
    if (st.steps % 50 === 0) await global.__saveState();
    if (st.steps % 500 === 0) say(`steps ${st.steps} lvl ${lastLvl} day ${dayIdx} last=${r} real=${Math.round((Date.now() - t0) / 1000)}s`);
  }
  const s = await page.evaluate(READ);
  say(`DONE lvl ${lastLvl} day ${dayIdx} coins ${s.coins} energy ${s.energy} stats ${JSON.stringify(st)}`);
  await global.__saveState();
  await page.screenshot({ path: `${OUT}/shots/final.png` });
  await ctx.close();
})();
