// Renders 60 s of each street's ambience on its own (no music, no effects) through the game's real audio chain, by day and
// by night, and reports integrated loudness, true peak and how many sounds played, with ffmpeg's EBU R128 meter.
// "before" is the old ambience: the same birdsong by day and crickets by night on every street.
// Run: serve larkspur/www on port 8766, then: node tools/measure-ambience.js
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os'), { execSync } = require('child_process');
const SECS = 60;
(async () => {
  const b = await chromium.launch(); const page = await b.newPage();
  await page.goto(process.env.URL || 'http://localhost:8766/index.html'); await page.waitForTimeout(1500); await page.mouse.click(5, 300);
  const rows = [];
  for (const ph of ['day', 'night']) for (const k of ['before', 0, 1, 2, 3, 4, 5]) {
    const res = await page.evaluate(async ({ k, ph, SECS }) => {
      const SR = 48000, oc = new OfflineAudioContext(2, SR * SECS, SR);
      stopMusic(); window.AudioContext = window.webkitAudioContext = function () { return oc }; AC = null; G.muted = false; G.music = true;
      if (!audio()) return null; oc.resume = () => Promise.resolve(); musBus.gain.value = MUS_LV;
      let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647; let n = 0;
      for (let t = 1; t < SECS - 3; n++) { const ms = k === 'before' ? (ph === 'night' ? AMB_ST.crickets(t, r) : AMB_ST.birds(t, r)) : AMB_ST[k](t, r, ph); t += ms / 1000 }
      const buf = await oc.startRendering(); const L = buf.getChannelData(0), R = buf.getChannelData(1), len = L.length, out = new DataView(new ArrayBuffer(44 + len * 4));
      const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)) };
      ws(0, 'RIFF'); out.setUint32(4, 36 + len * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
      out.setUint32(24, SR, true); out.setUint32(28, SR * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, len * 4, true);
      for (let i = 0; i < len; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true) }
      let s = ''; const u8 = new Uint8Array(out.buffer); for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return { wav: btoa(s), n };
    }, { k, ph, SECS });
    const f = path.join(os.tmpdir(), 'larkspur-amb-' + ph + '-' + k + '.wav'); fs.writeFileSync(f, Buffer.from(res.wav, 'base64'));
    const r = execSync('ffmpeg -hide_banner -nostats -i ' + f + ' -af ebur128=peak=true -f null - 2>&1').toString();
    const I = ((r.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop() || '').replace(/[^\d.-]/g, ''), P = ((r.match(/Peak:\s+(-?[\d.]+) dBFS/g) || []).pop() || '').replace(/[^\d.-]/g, '');
    rows.push({ phase: ph, street: k === 'before' ? 'before (every street)' : ['Front Street', 'Fairground Row', 'Orchard Lane', 'Harbor Row', 'Summit Road', 'Silver Lake'][k], sounds: res.n, lufs: +I, peak: +P });
    console.log(JSON.stringify(rows[rows.length - 1]));
  }
  await b.close();
})();
