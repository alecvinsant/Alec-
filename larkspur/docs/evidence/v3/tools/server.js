// Browser control server: keeps one phone-sized Chromium page alive so the
// game can be played step by step from the shell. All play goes through real
// pointer/touch input; `eval` is only used for reading state.
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT = process.env.OUT || '/tmp/claude-0/s/164146830795/scratchpad/shots';
const PROFILE = process.env.PROFILE || '/tmp/claude-0/s/164146830795/scratchpad/profile';
const URL = process.env.URL || 'http://localhost:8765/index.html';
const W = +(process.env.W || 390), H = +(process.env.H || 844);
fs.mkdirSync(OUT, { recursive: true });

let ctx, page;
const logs = [];

async function start(fresh, time) {
  if (ctx) await ctx.close();
  if (fresh) fs.rmSync(PROFILE, { recursive: true, force: true });
  ctx = await chromium.launchPersistentContext(PROFILE, {
    viewport: { width: W, height: H }, deviceScaleFactor: 1, hasTouch: true, isMobile: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
  if (process.env.INIT) await ctx.addInitScript({ path: process.env.INIT });
  await ctx.clock.install(time ? { time } : undefined);
  page = ctx.pages()[0] || await ctx.newPage();
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`); });
  page.on('pageerror', e => logs.push(`[pageerror] ${e.message}`));
  await page.goto(URL);
  await page.waitForTimeout(1500);
}

async function drag(x1, y1, x2, y2, steps = 12) {
  await page.mouse.move(x1, y1); await page.mouse.down();
  for (let i = 1; i <= steps; i++) { await page.mouse.move(x1 + (x2 - x1) * i / steps, y1 + (y2 - y1) * i / steps); await page.waitForTimeout(16); }
  await page.mouse.up();
}

const ops = {
  async start(a) { await start(a.fresh, a.time); return 'started'; },
  async reload() { await page.reload(); await page.waitForTimeout(1500); return 'reloaded'; },
  async shot(a) { const f = path.join(OUT, (a.name || 'shot') + '.png'); await page.screenshot({ path: f, fullPage: false }); return f; },
  async tap(a) { await page.mouse.click(a.x, a.y); await page.waitForTimeout(a.wait ?? 400); return 'ok'; },
  async touch(a) { await page.touchscreen.tap(a.x, a.y); await page.waitForTimeout(a.wait ?? 400); return 'ok'; },
  async tapSel(a) { await page.locator(a.sel).first().click({ timeout: 3000 }); await page.waitForTimeout(a.wait ?? 400); return 'ok'; },
  async drag(a) { await drag(a.x1, a.y1, a.x2, a.y2, a.steps); await page.waitForTimeout(a.wait ?? 400); return 'ok'; },
  async eval(a) { return await page.evaluate(a.js); },
  async wait(a) { await page.waitForTimeout(a.ms); return 'ok'; },
  async ff(a) { await ctx.clock.fastForward(a.ms); await page.waitForTimeout(300); return 'ff ' + a.ms; },
  async logs() { const l = logs.splice(0); return l; },
  async wheel(a) { await page.mouse.move(a.x, a.y); await page.mouse.wheel(a.dx || 0, a.dy || 0); await page.waitForTimeout(a.wait ?? 600); return 'ok'; },
  async perf(a) {
    const cdp = await ctx.newCDPSession(page);
    await cdp.send('Performance.enable');
    if (a.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: a.cpu });
    await page.evaluate(() => { window.__ft = []; let last = performance.now(); const f = t => { window.__ft.push(t - last); last = t; if (window.__ftOn) requestAnimationFrame(f); }; window.__ftOn = true; requestAnimationFrame(f); });
    const t0 = Date.now();
    for (const act of (a.acts || [])) { if (act.drag) await drag(...act.drag, 6); else await page.mouse.click(act[0], act[1]); await page.waitForTimeout(act.w || 150); }
    await page.waitForTimeout(a.ms || 2000);
    const ft = await page.evaluate(() => { window.__ftOn = false; return window.__ft.slice(2); });
    const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    if (a.cpu) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    ft.sort((x, y) => x - y);
    const q = p => ft[Math.floor(ft.length * p)];
    return { frames: ft.length, secs: (Date.now() - t0) / 1000, p50: +q(.5).toFixed(1), p95: +q(.95).toFixed(1), p99: +q(.99).toFixed(1), max: +ft[ft.length - 1].toFixed(1), over50: ft.filter(x => x > 50).length,
      heapMB: +(m.JSHeapUsedSize / 1048576).toFixed(1), nodes: m.Nodes, layouts: m.LayoutCount, recalcs: m.RecalcStyleCount };
  },
  async close() { await ctx.close(); ctx = null; return 'closed'; },
  async resize(a) { await page.setViewportSize({ width: a.w, height: a.h }); await page.waitForTimeout(400); return 'ok'; },
};

http.createServer(async (req, res) => {
  let body = ''; req.on('data', c => body += c);
  req.on('end', async () => {
    try {
      const a = JSON.parse(body || '{}');
      const r = await ops[a.op](a);
      res.end(JSON.stringify(r, null, 0));
    } catch (e) { res.statusCode = 500; res.end(String(e && e.stack || e)); }
  });
}).listen(+(process.env.PORT || 9333), () => console.log('ctl ready'));
