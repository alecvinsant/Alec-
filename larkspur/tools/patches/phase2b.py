exec(open('tools/patches/lib.py').read())
# ---- R6: every full restoration is a moment ----
rep('<div id="scene" hidden>','<div id="reveal" hidden role="dialog" aria-live="polite" aria-label="Building restored"><div class="rv-rays"></div><div class="rv-box"><small class="rv-k"></small><b class="rv-n"></b><div class="rv-art"><img class="rv-ruin" alt=""><img class="rv-done" alt=""><i class="rv-scaf"></i></div><p class="rv-p"></p><div class="rv-who" hidden><img alt=""><span></span></div><button class="btn rv-go">Wonderful</button></div></div>\n<div id="scene" hidden>')
rep("  if(G.done[bi]===2){play('b'+bi);const k=Math.floor(bi/8);if(streetDone(k))play('st'+k)}",
    "  if(G.done[bi]===2){const k=Math.floor(bi/8);setTimeout(()=>reveal(bi,()=>{play('b'+bi);if(streetDone(k))play('st'+k)}),900)}")
rep("function celebrate(bi){",
r"""/* the restoration reveal: the ruin gives way to the restored building, full screen. The long version plays for the first
   few buildings and for every finished street; after that a short one, and a tap skips it at any time. */
let rvThen=null,rvT=0;
function reveal(bi,then){
  const el=$('#reveal');if(!el||G.tut<9){if(then)then();return}
  const k=Math.floor(bi/8),all=G.done.every(d=>d===2),st=streetDone(k);G.rvN=(G.rvN||0)+1;persist(true);
  const long=all||st||G.rvN<=4,who=Object.keys(FOLK).find(id=>FOLK[id].at===bi);
  el.querySelector('.rv-k').textContent=all?'The whole town is restored':st?STREETS[k].n+' is complete':'Restored';
  el.querySelector('.rv-n').textContent=all?'Larkspur Junction':BLD[bi].n;
  el.querySelector('.rv-ruin').src='art/hd/bld-'+CODE[bi]+'-ruin.png';el.querySelector('.rv-done').src='art/hd/bld-'+CODE[bi]+'-done.png';
  el.querySelector('.rv-p').textContent=all?'Forty buildings, five streets, one town. Listen: a whistle, far down the line.':'It now earns '+fmtRate(bldRate(bi)*townMul())+' coins an hour for the town till.'+(st&&k+1<NS?' '+STREETS[k+1].n+' is open.':'');
  const w=el.querySelector('.rv-who');w.hidden=!who;if(who){w.querySelector('img').src='art/face-'+who+'-happy.png';w.querySelector('span').textContent=FOLK[who].n.split(' ')[0]+' is back in town.'}
  el.classList.toggle('long',long);el.classList.toggle('big',all||st);el.classList.remove('go');void el.offsetWidth;el.classList.add('go');
  el.hidden=false;rvThen=then||null;rvT=Date.now();sfx(all||st?'street':'restored');buzz('success');
  if(!RM)setTimeout(()=>{if(!el.hidden)burstAt(el.querySelector('.rv-art').getBoundingClientRect(),all||st?26:14)},long?1500:700);
  clearTimeout(reveal.t);reveal.t=setTimeout(revealEnd,long?(all||st?6500:4800):2600);
}
function revealEnd(){const el=$('#reveal');if(!el||el.hidden)return;el.hidden=true;const f=rvThen;rvThen=null;render();if(f)f();setTimeout(showLevel,300)}
$('#reveal').addEventListener('click',()=>{if(Date.now()-rvT>350)revealEnd()});
function celebrate(bi){""")
# the small in-town banner stays only for half-restorations; the reveal covers the rest
rep("  box.appendChild(b);const t=st?3000:2100;","  if(!$('#reveal').hidden)b.style.display='none';box.appendChild(b);const t=st?3000:2100;")
rep("const uiBusy=()=>['#sheet','#scene','#lvlup',","const uiBusy=()=>['#reveal','#sheet','#scene','#lvlup',")
rep("function showLevel(){\n  if(!lvPend||!$('#scene').hidden||","function showLevel(){\n  if(!lvPend||!$('#scene').hidden||!$('#reveal').hidden||")
rep("const BACK={guide:'#gSkip',","const BACK={reveal:'#reveal .rv-go',guide:'#gSkip',")
css = r"""
#reveal{position:fixed;inset:0;z-index:65;display:grid;place-items:center;background:radial-gradient(circle at 50% 42%,rgba(255,236,170,.96),rgba(242,193,78,.55) 38%,rgba(31,58,70,.88) 78%);overflow:hidden}
#reveal[hidden]{display:none}
#reveal .rv-rays{position:absolute;left:50%;top:42%;width:900px;height:900px;margin:-450px 0 0 -450px;background:repeating-conic-gradient(rgba(255,255,255,.22) 0 8deg,transparent 8deg 20deg);-webkit-mask:radial-gradient(circle,#000 18%,transparent 62%);mask:radial-gradient(circle,#000 18%,transparent 62%)}
#reveal.go .rv-rays{animation:rvspin 24s linear infinite}@keyframes rvspin{to{transform:rotate(360deg)}}
#reveal .rv-box{position:relative;display:grid;justify-items:center;gap:6px;width:min(340px,88vw);text-align:center;color:#2a2117}
#reveal .rv-k{font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:13px;color:#6b4a00}
#reveal .rv-n{font:400 34px/1.05 var(--display);color:#2a2117;text-shadow:0 2px 0 #fff4c2}
#reveal .rv-art{position:relative;width:min(300px,78vw);aspect-ratio:92/115;margin:4px 0}
#reveal .rv-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 10px 14px rgba(0,0,0,.35))}
#reveal .rv-done{clip-path:inset(0 0 0 0)}
#reveal .rv-scaf{position:absolute;inset:18% 6% 4%;border:5px solid #8a6a3a;border-top-width:0;background:linear-gradient(90deg,transparent 46%,#8a6a3a 46% 54%,transparent 54%),linear-gradient(transparent 30%,#8a6a3a 30% 34%,transparent 34% 62%,#8a6a3a 62% 66%,transparent 66%);opacity:0}
#reveal.go .rv-ruin{animation:rvruin 1.4s ease-in both}#reveal.go .rv-done{animation:rvdone 1.4s ease-out both}#reveal.go .rv-scaf{animation:rvscaf 1.3s ease-in both}
#reveal.go:not(.long) .rv-ruin,#reveal.go:not(.long) .rv-done,#reveal.go:not(.long) .rv-scaf{animation-duration:.6s}
@keyframes rvruin{0%,35%{opacity:1;filter:grayscale(.3) drop-shadow(0 10px 14px rgba(0,0,0,.35))}100%{opacity:0}}
@keyframes rvdone{0%,30%{clip-path:inset(100% 0 0 0)}100%{clip-path:inset(0 0 0 0)}}
@keyframes rvscaf{0%{opacity:.95;transform:none}40%{opacity:.95;transform:none}100%{opacity:0;transform:translateY(40%) rotate(4deg)}}
#reveal .rv-p{margin:0;font-size:15px;max-width:30ch}
#reveal .rv-who{display:flex;align-items:center;gap:10px;background:rgba(255,253,244,.92);border:1px solid #d6c7a8;border-radius:30px;padding:5px 14px 5px 5px;font-weight:700}
#reveal .rv-who[hidden]{display:none}#reveal .rv-who img{width:44px;height:44px;border-radius:50%;background:#f4e3b5}
#reveal .rv-go{min-width:170px;min-height:46px;margin-top:6px}
#reveal.go .rv-p,#reveal.go .rv-who,#reveal.go .rv-go{animation:rvin .5s ease-out both;animation-delay:1.1s}#reveal.go:not(.long) .rv-p,#reveal.go:not(.long) .rv-who,#reveal.go:not(.long) .rv-go{animation-delay:.45s}
#reveal.go .rv-n{animation:rvin .5s ease-out both}@keyframes rvin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
#reveal.big .rv-n{font-size:40px}
@media(prefers-reduced-motion:reduce){#reveal .rv-rays,#reveal.go *{animation:none!important}#reveal .rv-ruin,#reveal .rv-scaf{opacity:0}}
</style>"""
rep("</style>",css)
save()
