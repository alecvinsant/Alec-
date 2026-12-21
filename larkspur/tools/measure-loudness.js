// Renders 60 s of typical play offline through the game's real audio chain (music + effects + ambience)
// and reports integrated loudness and true peak with ffmpeg's EBU R128 meter.
// Run: serve larkspur/www on port 8766, then: node tools/measure-loudness.js [day|eve|morn|fair] [music]
// URL=... measures another build.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path'), os = require('os'), { execSync } = require('child_process');
const song = process.argv[2] || 'day', SECS = 60, MUSIC_ONLY = process.argv[3] === 'music';
(async () => {
  const b = await chromium.launch(); const page = await b.newPage();
  await page.goto(process.env.URL || 'http://localhost:8766/index.html'); await page.waitForTimeout(1500); await page.mouse.click(5, 300);
  const wav = await page.evaluate(async ({ song, SECS, MUSIC_ONLY }) => {
    const SR = 48000, oc = new OfflineAudioContext(2, SR * SECS, SR); let fakeT = 0;
    Object.defineProperty(oc, 'currentTime', { get: () => fakeT });
    window.AudioContext = window.webkitAudioContext = function () { return oc }; AC = null; G.muted = false; G.music = true;
    if (!audio()) return null; oc.resume = () => Promise.resolve();
    if (typeof musTrim === 'function') { musBus.gain.value = MUS_LV * (SONGS[song].trim || 1) }
    const S = SONGS[song]; for (const e of S.s.ev) { const t = e.b * S.spb + .1; if (t < SECS - 1) S.play(e, t, S.spb, 0) }
    // a steady session: a crate tap every 1.1 s, a merge every 2.3 s, a delivery every 20 s, a level-up chime at 40 s
    const at = (t, f) => { fakeT = t; try { f() } catch (e) {} };
    if (!MUSIC_ONLY) {
    for (let t = .5; t < SECS - 1; t += 1.1) at(t, () => sfx('spawn'));
    for (let t = 1.2, n = 0; t < SECS - 1; t += 2.3, n++) at(t, () => sfx('merge', 2 + (n % 5)));
    for (let t = 10; t < SECS - 2; t += 20) at(t, () => sfx('deliver'));
    at(40, () => sfx('level')); }
    if (typeof ambSound === 'function') for (let t = 3; t < SECS - 2; t += 8) { fakeT = t; ambSndT = 0; musOn = true; try { ambSound() } catch (e) {} }
    fakeT = 0; const buf = await oc.startRendering();
    const L = buf.getChannelData(0), R = buf.getChannelData(1), n = L.length, out = new DataView(new ArrayBuffer(44 + n * 4));
    const ws = (o, s) => { for (let i = 0; i < s.length; i++) out.setUint8(o + i, s.charCodeAt(i)) };
    ws(0, 'RIFF'); out.setUint32(4, 36 + n * 4, true); ws(8, 'WAVE'); ws(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 2, true);
    out.setUint32(24, SR, true); out.setUint32(28, SR * 4, true); out.setUint16(32, 4, true); out.setUint16(34, 16, true); ws(36, 'data'); out.setUint32(40, n * 4, true);
    for (let i = 0; i < n; i++) { out.setInt16(44 + i * 4, Math.max(-1, Math.min(1, L[i])) * 32767, true); out.setInt16(46 + i * 4, Math.max(-1, Math.min(1, R[i])) * 32767, true) }
    let s = ''; const u8 = new Uint8Array(out.buffer); for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s);
  }, { song, SECS, MUSIC_ONLY });
  await b.close(); if (!wav) { console.log('no audio'); return }
  const f = path.join(os.tmpdir(), 'larkspur-loudness-' + song + '.wav'); fs.writeFileSync(f, Buffer.from(wav, 'base64'));
  const r = execSync('ffmpeg -hide_banner -nostats -i ' + f + ' -af ebur128=peak=true -f null - 2>&1').toString();
  const I = (r.match(/I:\s+(-?[\d.]+) LUFS/g) || []).pop(), P = (r.match(/Peak:\s+(-?[\d.]+) dBFS/g) || []).pop(), LRA = (r.match(/LRA:\s+(-?[\d.]+) LU/g) || []).pop();
  console.log(JSON.stringify({ song, mode: MUSIC_ONLY ? 'music only' : 'music and effects', integrated: I, truePeak: P, range: LRA, wav: f }));
})();
