// Google Play feature graphic, 1024 x 500, from the game's title painting and logo.
// Run from the project folder: node tools/make-feature-graphic.js store-assets/google-play-feature-graphic.png
// Chromium writes an opaque 24-bit PNG, which is what Google Play asks for (no transparency).
const { chromium } = require('playwright');
const path = require('path'), ROOT = path.resolve(__dirname, '..'), A = ROOT + '/www/art/', F = ROOT + '/www/fonts/';
const OUT = process.argv[2];
const html = `<!doctype html><html><head><style>
@font-face{font-family:Bitter;font-weight:700;src:url(file://${F}bitter-latin-700-normal.woff2)}
*{margin:0;box-sizing:border-box}
body{width:1024px;height:500px;overflow:hidden;position:relative;font-family:Bitter;
 background:linear-gradient(#fbb09d 0%,#fcb28f 38%,#fec689 62%,#e9b06a 80%,#df9954 100%)}
.scene{position:absolute;right:0;top:-308px;width:690px;height:1035px;background:url(file://${A}title-bg.jpg) 0 0/690px 1035px no-repeat;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 30%)}
.logo{position:absolute;left:40px;top:92px;width:440px;filter:drop-shadow(0 6px 10px rgba(80,40,20,.35))}
.tag{position:absolute;left:52px;top:300px;width:420px;color:#4a2a1c;font-size:26px;line-height:1.25;text-shadow:0 1px 0 rgba(255,240,220,.7)}
</style></head><body><div class="scene"></div><img class="logo" src="file://${A}logo.png"><p class="tag">Merge parts, rebuild a railway town and bring it back to life.</p></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
  const tmp = require('os').tmpdir() + '/lj-feature.html'; require('fs').writeFileSync(tmp, html); await p.goto('file://' + tmp); await p.waitForTimeout(600); await p.screenshot({ path: OUT }); await b.close() })();
