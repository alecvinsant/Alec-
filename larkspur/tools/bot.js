/* In-page automated player for Larkspur Junction QA.
   Reads game state (like a player reads the screen) to decide; acts ONLY through the game's own UI:
   pointer events on yard cells, and clicks on real buttons. Never writes to G. */
(function () {
  /* the virtual clock does not drive CSS animations, which run on wall time; finish them at once so layout matches a
     player who looks at the screen 1.2 s after each action */
  document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '*,*::before,*::after{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:0s!important;transition-delay:0s!important}'; document.head.appendChild(st); });
  const B = (window.__bot = { st: { sheetVisit: null, reqSeen: null, lastChore: {}, steps: 0 }, cnt: {} });
  const $ = (s) => document.querySelector(s);
  const shown = (s) => { const e = typeof s === 'string' ? $(s) : s; return !!(e && !e.hidden && e.getClientRects().length); };
  const inc = (k) => { B.cnt[k] = (B.cnt[k] || 0) + 1; };
  const cell = (i) => document.querySelector('.cell[data-i="' + i + '"]');
  const ctr = (el) => { /* layout position, unaffected by running CSS transforms */
    let x = el.offsetWidth / 2, y = el.offsetHeight / 2, e = el; const par = el.offsetParent; const pr = par ? par.getBoundingClientRect() : { left: 0, top: 0 };
    x += el.offsetLeft; y += el.offsetTop; return [pr.left + x + (par ? par.clientLeft : 0), pr.top + y + (par ? par.clientTop : 0)]; };
  const pe = (t, target, x, y) => target.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId: 7, pointerType: 'touch', isPrimary: true }));
  function tapCell(i) { const c = cell(i); if (!c) return false; const [x, y] = ctr(c); pe('pointerdown', c, x, y); pe('pointerup', window, x, y); return true; }
  function dragCell(i, j) {
    const a = cell(i), b = cell(j); if (!a || !b) return false; const [x, y] = ctr(a), [x2, y2] = ctr(b);
    pe('pointerdown', a, x, y); pe('pointermove', window, x + (x2 - x) * 0.5, y + (y2 - y) * 0.5); pe('pointermove', window, x2, y2); pe('pointerup', window, x2, y2); return true;
  }
  const click = (el) => { if (!el) return false; if (typeof el.click === 'function') el.click(); else el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); return true; };
  const enabled = (sel, root) => [...(root || document).querySelectorAll(sel)].filter((b) => !b.disabled);

  function demand() {
    const need = {}; const add = (c, l) => { need[c + l] = (need[c + l] || 0) + 1; };
    activeOrders().forEach((i) => BLD[i].st[G.done[i]].forEach((r) => add(r[0], r[1])));
    if (G.train) G.train.req.forEach((r) => add(r[0], r[1]));
    if (G.req) add(G.req.c, G.req.l);
    (G.county || []).forEach((o) => o.req.forEach((r) => add(r[0], r[1])));
    ((G.con && G.con.active) || []).forEach((o) => o.req.forEach((r) => add(r[0], r[1])));
    Object.keys(G.dmg || {}).forEach((k) => G.dmg[k].req.forEach((r) => add(r[0], r[1])));
    try { const fs = fairOn(); if (fs) fs.stall.forEach((o) => { if (!o.done) add(o.c, o.l); }); } catch (e) {}
    if (!G.fund) try { const x = expCur(); if (x && x.open) x.req.forEach((r) => add(r[0], r[1])); } catch (e) {}
    if (!G.fund) try { const x = routeCur(); if (x) x.req.forEach((r) => add(r[0], r[1])); } catch (e) {}
    if (!G.fund) try { if (typeof civicCur === 'function') { const x = civicCur(); if (x) x.req.forEach((r) => add(r[0], r[1])); } } catch (e) {}
    if (typeof extraDemand === 'function') extraDemand().forEach((r) => add(r[0], r[1]));
    return need;
  }
  const isPart = (it) => it && it.c && !it.crow && !it.fire && !it.deb;

  function pickMerge(need) {
    const by = {};
    G.board.forEach((it, i) => { if (isPart(it) && it.l < 8) (by[it.c + it.l] = by[it.c + it.l] || []).push(i); });
    const chainNeed = {}; Object.keys(need).forEach((k) => { const c = k.replace(/\d+$/, ''), l = +k.match(/\d+$/)[0]; chainNeed[c] = Math.max(chainNeed[c] || 0, l); });
    let best = null, bs = -1;
    for (const k in by) {
      const a = by[k], it = G.board[a[0]], keep = need[k] || 0, free = a.length - keep;
      if (free < 2) continue;
      let sc = it.l; if ((chainNeed[it.c] || 0) > it.l) sc += 20;
      if (sc > bs) { bs = sc; best = [a[a.length - 1], a[a.length - 2]]; }
    }
    return best;
  }
  function pickSpawn(need) {
    const gens = []; G.board.forEach((it, i) => { if (it && it.g) gens.push(i); });
    if (!gens.length) return -1;
    const have = {}; G.board.forEach((it) => { if (isPart(it)) have[it.c + it.l] = (have[it.c + it.l] || 0) + 1; });
    const w = {};
    for (const k in need) { const c = k.replace(/\d+$/, ''), l = +k.match(/\d+$/)[0]; const miss = need[k] - (have[k] || 0); if (miss > 0) w[c] = (w[c] || 0) + miss * Math.pow(2, l - 1); }
    let bi = -1, bw = 0; gens.forEach((i) => { const c = G.board[i].g; const v = (w[c] || 0) + Math.random(); if (v > bw) { bw = v; bi = i; } });
    return bi;
  }
  function pickSell(need) {
    /* a person clears surplus top-level parts first: keep one of each level 8 (route legs ask for one), sell the rest */
    { const c8 = {}; G.board.forEach((it) => { if (isPart(it) && it.l === 8) c8[it.c] = (c8[it.c] || 0) + 1; });
      const i8 = G.board.findIndex((it) => isPart(it) && it.l === 8 && c8[it.c] > Math.max(1, need[it.c + '8'] || 0) && !it.gold); if (i8 >= 0) return i8; }
    let v = -1, vs = 1e9; const cnt = {};
    G.board.forEach((it, i) => { if (!isPart(it)) return; const k = it.c + it.l; cnt[k] = (cnt[k] || 0) + 1;
      const needed = (need[k] || 0) >= cnt[k]; if (needed) return; const sc = it.l * 10 + (it.gold ? 50 : 0); if (sc < vs) { vs = sc; v = i; } });
    return v;
  }

  function pickStore(need) {
    let v = -1, vs = -1; const cnt = {};
    G.board.forEach((it, i) => { if (!isPart(it) || it.l < 5) return; const k = it.c + it.l; cnt[k] = (cnt[k] || 0) + 1; if ((need[k] || 0) >= cnt[k]) return;
      let later = false; try { later = !!needLater(it.c, it.l); } catch (e) {} if (!later && it.l < 7) return; const sc = it.l; if (sc > vs) { vs = sc; v = i; } });
    return v;
  }
  function shedWanted(need) {
    if (!G.board.includes(null)) return -1; const have = {}; G.board.forEach((it) => { if (isPart(it)) have[it.c + it.l] = (have[it.c + it.l] || 0) + 1; });
    return G.shed.findIndex((it) => it && it.c && (need[it.c + it.l] || 0) > (have[it.c + it.l] || 0));
  }
  B.shedWanted = shedWanted;
  function handleSheet() {
    const k = sheetKind, sv = B.st.sheetVisit || (B.st.sheetVisit = { k, n: 0, tabbed: false });
    if (sv.k !== k) { sv.k = k; sv.n = 0; sv.tabbed = false; }
    if (++sv.n > 14) { click($('#shX')); B.st.sheetVisit = null; return 'close-loop'; }
    const root = $('#shB');
    const order = ['#zRes', '#giftGo', '#wheelGo', '#chestGo', '#weekGo', '[data-task]', '[data-week]', '[data-fest]', '[data-fairp]', '[data-stall]', '[data-ach]', '#tillGo', '[data-vouch]'];
    if (k === 'zap') {
      const e = $('#e40'); if (e && !e.disabled && ePrice() <= G.coins * 0.3) { click(e); inc('coinEnergy'); return 'coin-energy'; }
      if (click($('#zRes'))) return 'res'; click($('#shX')); B.st.sheetVisit = null; return 'close';
    }
    for (const s of order) { const b = enabled(s, root)[0]; if (b) { click(b); inc('claim'); return 'claim ' + s; } }
    if (k === 'shed') { const j = shedWanted(demand()); const b = j >= 0 && root.querySelector('.slot[data-k="' + j + '"]'); if (b) { click(b); inc('unstore'); return 'unstore'; } }
    if (k === 'workshop') {
      const ups = enabled('[data-up]', root).map((b) => ({ b, c: CRATE_COST[crateLv(b.dataset.up)] })).filter((o) => o.c <= G.coins * 0.5).sort((a, b) => a.c - b.c);
      if (ups.length) { click(ups[0].b); inc('crateUp'); return 'crate-up'; }
    }
    if (k === 'contracts' || (root.querySelector('[data-con]') && k !== 'gift')) {
      if (!(G.con && G.con.active && G.con.active.length >= conSlots())) { const c = enabled('[data-con]', root).find((b) => !b.dataset.tight && /easy|fair/i.test(b.closest('.wk,.prod,div').textContent || '')) || null; if (c && G.coins > 600) { click(c); inc('conTake'); return 'contract'; } }
    }
    if (k === 'bld') {
      const s = enabled('[data-spruce]', root)[0]; if (s && G.coins > 4000) { click(s); inc('spruce'); return 'spruce'; }
      const r = enabled('[data-rod]', root)[0]; if (r && G.coins > 6000) { click(r); inc('rod'); return 'rod'; }
    }
    if (k === 'museum') { const x = enabled('[data-exh]', root)[0]; if (x) { click(x); inc('exhCls'); return 'exh-class'; } }
    if (k === 'museum') { const m = enabled('[data-museum]', root)[0]; if (m && G.coins > 120000) { click(m); inc('museum'); return 'museum'; } }
    if (k === 'gift') {
      if (!sv.fair && root.querySelector('#fairGo')) { sv.fair = 1; click(root.querySelector('#fairGo')); return 'fair'; }
      if (!sv.fest && root.querySelector('#toFest') && festReady(festNow())) { sv.fest = 1; click(root.querySelector('#toFest')); return 'fest'; }
      if (!sv.con && root.querySelector('#toCon') && G.lvl >= 13 && !(G.con && G.con.active && G.con.active.length)) { sv.con = 1; click(root.querySelector('#toCon')); return 'con-open'; }
      if (!sv.tabbed && root.querySelector('[data-gtab="tasks"]')) { sv.tabbed = true; click(root.querySelector('[data-gtab="tasks"]')); return 'tab'; }
    }
    if (k === 'fair') { const m = enabled('#fairMore', root)[0]; if (m && !sv.more) { sv.more = 1; } }
    click($('#shX')); B.st.sheetVisit = null; return 'close ' + k;
  }

  function chores() {
    const now = Date.now(), L = B.st.lastChore, due = (k, ms) => { if (now - (L[k] || 0) >= ms) { L[k] = now; return true; } return false; };
    if ($('#giftBtn').classList.contains('has') && due('gift', 20 * 60000)) { click($('#giftBtn')); inc('giftOpen'); return 'gift'; }
    tillUpdate();
    if (Math.floor(G.till || 0) >= Math.max(TILL_MIN, 50) && due('till', 15 * 60000)) { click($('#prog')); inc('till'); return 'till'; }
    if (G.fund) { const b = $('#fundUp'), rem = G.fund.need - G.fund.paid; if (b && !b.disabled && (G.coins >= rem || G.coins > 8000) && due('fund', 5 * 60000)) { click(b); inc('fundUp'); return 'fund-up'; } }
    if (G.lvl >= 6 && due('ws', 45 * 60000)) { const cheapest = Math.min(...chainsIn(G).map((c) => crateLv(c) >= crateMax() ? 1e12 : CRATE_COST[crateLv(c)])); if (G.vouch || cheapest <= G.coins * 0.5) { click($('#menuBtn')); click($('#wsBtn')); return 'workshop'; } }
    if (G.lvl >= 4 && G.coins > 4000 && due('spruce', 90 * 60000)) { const done = G.done.map((d, i) => (d === 2 ? i : -1)).filter((i) => i >= 0 && Math.floor(i / 8) === view); if (done.length) { const b = document.querySelector('#town [data-b="' + done[Math.floor(Math.random() * done.length)] + '"]'); if (b) { click(b); return 'bld-tap'; } } }
    if (typeof exhNow === 'function') { const e = exhNow(); if (e && (e.cls.some((c, k) => !e.got[k] && (exhPick(c) >= 0 || exhShed(c) >= 0)) || exhShedOpen() >= 0) && due('exh', 20 * 60000)) { click($('#menuBtn')); click($('#musBtn')); return 'museum'; } }
    if (G.lvl >= 35 && G.coins > 120000 && due('mus', 6 * 3600000)) { click($('#menuBtn')); click($('#musBtn')); return 'museum'; }
    return null;
  }

  B.econ = { inc: {}, spend: {} };
  B.step = function () { const c0 = G.coins; const r = B.step0(); const d = G.coins - c0; if (d) { const k = (r.a || '?').replace(/ .*$/, '').replace(/^sheet:(claim )?/, 's:').replace(/^chore:/, 'c:'); const t = d > 0 ? B.econ.inc : B.econ.spend; t[k] = (t[k] || 0) + Math.abs(d); } return r; };
  B.step0 = function () {
    B.st.steps++;
    try { document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) { a.cancel(); } }); } catch (e) {}
    // overlays first, the way a player clears what is in front of them
    if (shown('#title')) { click($('#tgo') || $('#title')); return { a: 'title' }; }
    if (shown('#reveal')) { click($('#reveal .rv-go')); inc('reveal'); return { a: 'reveal' }; }
    if (shown('#scene')) { click($('#scene')); inc('sceneLine'); return { a: 'scene' }; }
    if (shown('#lvlup')) { click($('#luGo')); return { a: 'lvlup' }; }
    if (shown('#guide')) { click($('#gSkip')); return { a: 'guide' }; }
    for (const [m, b] of [['#cloudq', '#cqNo'], ['#remq', '#remNo'], ['#ad', '#adNo'], ['#pay', '#payNo'], ['#confirm', '#newNo'], ['#help', '#helpClose'], ['#tview', '#tvX']]) if (shown(m)) { click($(b)); return { a: 'close ' + m }; }
    if (shown('#menu') && !shown('#sheet')) { click($('#menuClose')); return { a: 'menu-close' }; }
    if (shown('#sheet')) return { a: 'sheet:' + handleSheet() };
    // tutorial footer: a player taps the coach button when it says "Got it"
    const cb = $('#coach button'); if (shown('#coach') && cb && /Got it/.test(cb.textContent) && B.opt.tapGotIt) { click(cb); return { a: 'gotit' }; }
    const need = demand();
    // ready orders
    const ob = [...document.querySelectorAll('#orders .order.ready .btn')].find((b) => !b.disabled && !b.classList.contains('poor') && !b.classList.contains('locked'));
    if (!ob && document.querySelector('#orders .order .btn.poor:not(:disabled)')) inc('poorWait');
    if (G.fund) inc('fundWait'); /* a project whose parts are in, still saving up its coins */
    if (ob) { const o = ob.closest('.order'), cls = o.className; click(ob); B.st.lastOrd = (/civic/.test(cls) ? 'civic' : /county/.test(cls) ? 'county' : /route/.test(cls) ? 'route' : /run/.test(cls) ? 'expRun' : /exp/.test(cls) ? 'express' : /train/.test(cls) ? 'train' : /req/.test(cls) ? 'req' : /con/.test(cls) ? 'contract' : /rep/.test(cls) ? 'repair' : 'building'); inc('order:' + B.st.lastOrd); return { a: 'order:' + B.st.lastOrd }; }
    // special items on the board
    for (let i = 0; i < N; i++) { const it = G.board[i]; if (!it) continue;
      if (it.crow || it.fire) { tapCell(i); inc('hazard'); return { a: 'hazard' }; }
      if (it.p || it.bin && G.shift && G.shift.n > 0) { if (G.board.includes(null)) { tapCell(i); inc(it.p ? 'parcel' : 'bin'); return { a: 'open' }; } }
      if (it.e && G.energy + it.e <= maxE()) { tapCell(i); inc('flask'); return { a: 'flask' }; }
      if (it.deb && G.energy >= 1) { tapCell(i); inc('debris'); return { a: 'debris' }; } }
    // request that has sat unfillable for 40 min: wave it off
    if (G.req && !G.req.story) { const k = G.req.c + G.req.l + G.req.who; if (!B.st.reqSeen || B.st.reqSeen.k !== k) B.st.reqSeen = { k, t: Date.now() };
      else if (Date.now() - B.st.reqSeen.t > 40 * 60000 && click($('#reqX'))) { B.st.reqSeen = null; inc('reqSkip'); return { a: 'req-skip' }; } }
    if (shedWanted(need) >= 0 && G.shed.length) { click($('#shedBtn')); return { a: 'shed-open' }; }
    const ch = chores(); if (ch) return { a: 'chore:' + ch };
    const m = pickMerge(need); if (m) { dragCell(m[0], m[1]); inc('merge'); return { a: 'merge' }; }
    const empty = G.board.filter((x) => x === null).length;
    tickEnergy();
    if (G.energy >= 1) {
      if (empty === 0) { const keep = pickStore(need); if (keep >= 0 && (shedUsed() < G.shedCap || (typeof sidingN === "function" && expOn() && G.board[keep].l >= 7 && sidingN() < SIDING))) { tapCell(keep); const sb = [...document.querySelectorAll('#info .btn')].find((b) => /^Store/.test(b.textContent)); if (sb) { click(sb); inc('store'); return { a: 'store' }; } } }
      if (empty === 0) { const v = pickSell(need); if (v >= 0) { tapCell(v); const sb = [...document.querySelectorAll('#info .btn')].find((b) => /^(Sell|Exhibit)/.test(b.textContent)); if (sb) { inc(/^Exhibit/.test(sb.textContent) ? 'exhibit' : 'sell'); click(sb); return { a: 'sell' }; } } return { a: 'stuck', sleep: 600000 }; }
      const g = pickSpawn(need); if (g >= 0) { tapCell(g); inc('spawn'); return { a: 'spawn' }; }
      return { a: 'no-gen', sleep: 600000 };
    }
    if (G.res > 0) { return { a: 'wait-res' }; }
    // out of energy: buy coin energy if cheap relative to savings, else put the phone down
    if (B.opt.coinEnergy && G.lvl >= 6 && ePrice() <= G.coins * 0.3 && Date.now() - (B.st.zapTry || 0) > 60000) { B.st.zapTry = Date.now(); const g = G.board.findIndex((x) => x && x.g); if (g >= 0) { tapCell(g); return { a: 'zap-try' }; } }
    return { a: 'sleep', sleep: Math.min(3 * 3600000, (maxE() - G.energy) * 120000) };
  };
  B.opt = { tapGotIt: true, coinEnergy: true };
  B.tapCell = tapCell; B.click = click;
})();
