// Records everything the page sends to the Web Audio destination (read-only tap).
(() => {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const orig = Object.getOwnPropertyDescriptor(AC.prototype.__proto__, 'destination') || Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'destination');
  window.__rec = { chunks: [], peaks: [] };
  Object.defineProperty(BaseAudioContext.prototype, 'destination', { get() {
    const real = orig.get.call(this);
    if (!this.__tap && this.createMediaStreamDestination) {
      this.__tap = true;
      const md = this.createMediaStreamDestination(); const an = this.createAnalyser(); an.fftSize = 2048;
      const g = this.createGain(); g.connect(real); g.connect(md); g.connect(an);
      this.__g = g;
      try { const r = new MediaRecorder(md.stream); r.ondataavailable = e => window.__rec.chunks.push(e.data); r.start(1000); window.__rec.r = r; } catch (e) { window.__rec.err = String(e); }
      const buf = new Float32Array(2048);
      setInterval(() => { an.getFloatTimeDomainData(buf); let p = 0, s = 0; for (const v of buf) { p = Math.max(p, Math.abs(v)); s += v * v; } window.__rec.peaks.push([Date.now(), +p.toFixed(3), +Math.sqrt(s / buf.length).toFixed(4)]); if (window.__rec.peaks.length > 5000) window.__rec.peaks.shift(); }, 100);
      return g;
    }
    return this.__g || real;
  } });
})();
