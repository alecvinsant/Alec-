# R6: the Evening Express as something you see. It waits at the depot on Front Street and grows car by car (the car
# being built in dashed outline); each finished car gets a full-screen reveal; once complete it is the train that runs
# past the street.
import sys
p = sys.argv[1] if len(sys.argv) > 1 else 'www/index.html'
s = open(p).read()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a[:80], s.count(a))
    s = s.replace(a, b)

rep("function expSvg(){",
"""/* the Express on the street drawing (800 x 190): cars from the newest on the left to the locomotive on the right */
const XP_SC=.21,XP_W=121*XP_SC;
function expTrainG(n,x1,y1,cur){let h='';for(let k=n-1;k>=0;k--){const x=x1-(k+1)*XP_W+(k?0:-2);h+='<g transform="translate('+x.toFixed(1)+' '+(y1-86*XP_SC).toFixed(1)+') scale('+XP_SC+')">'+expCarSvg(k,k===cur?1:2)+'</g>';if(k>0)h+='<path d="M'+(x+108*XP_SC).toFixed(1)+' '+(y1-16*XP_SC).toFixed(1)+'h'+(15*XP_SC).toFixed(1)+'" stroke="#5b4a3a" stroke-width=".7"/>'}return h}
function expParked(v){if(v!==0||!G||!expOn())return'';const e=expSt(),x=expCur(),cur=x&&x.open?e.c:-1,n=Math.min(CARS.length,e.c+(cur>=0?1:0));if(!n)return'';
  return '<g class="xpark" data-xp="1" role="img" aria-label="The Evening Express at the depot: '+Math.min(e.c,CARS.length)+' of '+CARS.length+' cars">'+'<rect x="'+(206-n*XP_W-4).toFixed(1)+'" y="'+(172-86*XP_SC-8).toFixed(1)+'" width="'+(n*XP_W+8).toFixed(1)+'" height="'+(86*XP_SC+14).toFixed(1)+'" fill="transparent"/>'+expTrainG(n,206,172,cur)+'</g>'}
function revealCar(k,then){const el=$('#reveal');if(!el){if(then)then();return}const c=CARS[k],all=k===CARS.length-1;
  el.querySelector('.rv-k').textContent=all?'The Evening Express is complete':'Evening Express · car '+(k+1)+' of '+CARS.length;
  el.querySelector('.rv-n').textContent=c.n;
  const art=el.querySelector('.rv-art');art.classList.add('car');let sv=art.querySelector('.rv-car');if(!sv){sv=document.createElement('div');sv.className='rv-car';art.appendChild(sv)}
  sv.innerHTML='<svg viewBox="-12 0 134 100" aria-hidden="true">'+expCarSvg(k,2)+'</svg>'+expSvg().replace('class="xtrain"','class="xtrain rv-tr"');
  el.querySelector('.rv-p').textContent=c.perk+(all?' It pulls in every evening from '+expRunTime()+'.':'');el.querySelector('.rv-who').hidden=true;
  el.classList.toggle('long',true);el.classList.toggle('big',all);el.classList.remove('go');void el.offsetWidth;el.classList.add('go');
  el.hidden=false;rvThen=()=>{art.classList.remove('car');if(then)then()};rvT=Date.now();sfx(all?'street':'restored');buzz('success');
  if(!RM)setTimeout(()=>{if(!el.hidden)burstAt(art.getBoundingClientRect(),all?26:14)},900);
  clearTimeout(reveal.t);reveal.t=setTimeout(revealEnd,all?6500:4200)}
function expSvg(){""")

# the reveal of a building must not keep the car drawing
rep("el.querySelector('.rv-ruin').src='art/hd/bld-'+CODE[bi]+'-ruin.png';",
    "el.querySelector('.rv-art').classList.remove('car');el.querySelector('.rv-ruin').src='art/hd/bld-'+CODE[bi]+'-ruin.png';")

# on the street
rep("  h+=decoArt(view)+civicArt(view);", "  h+=decoArt(view)+civicArt(view)+expParked(view);")

# a finished car: reveal first, then the scene that was already there
rep("    play('ex'+(x.k+1));setTimeout(()=>confettiAt(cR),400);",
    "    revealCar(x.k,()=>play('ex'+(x.k+1)));")

# once complete, the Evening Express is the train that runs past
rep("function ambTrain(){const g=document.getElementById('ambT');if(!g||RM||g.firstChild)return;g.innerHTML='<g class=\"train\">'+TRAIN_SVG+'</g>';",
    "function ambTrain(){const g=document.getElementById('ambT');if(!g||RM||g.firstChild)return;g.innerHTML='<g class=\"train\">'+(typeof expDoneAll==='function'&&expDoneAll()?expTrainG(CARS.length,0,182,-1):TRAIN_SVG)+'</g>';")
rep("  festTickets(20,btn);sfx('deliver');buzz('success');payFly(p.coins,cR,430);persist();render();\n}",
    "  festTickets(20,btn);sfx('deliver');buzz('success');payFly(p.coins,cR,430);persist();render();if(view===0)ambTrain();\n}")

# tapping the parked train opens the Express sheet
rep("$('#stPrev').onclick=", "$('#stPrev').onclick=")

rep(".rv-art img{", ".rv-art.car img{display:none}.rv-art .rv-car{display:none}.rv-art.car .rv-car{display:grid;place-items:center;gap:14px;height:100%}.rv-art.car{aspect-ratio:auto;width:min(340px,86vw)}\n.rv-car svg{width:78%;filter:drop-shadow(0 10px 14px rgba(0,0,0,.35))}.rv-car .rv-tr{width:100%}\n.xpark{cursor:pointer}\n.rv-art img{")
rep("function townTap(e){", "function townTap(e){if(e.clientX!==undefined&&document.elementsFromPoint(e.clientX,e.clientY).some(n=>n.closest&&n.closest('[data-xp]'))){sfx('open');openExpress();return} /* the Express at the depot */")
open(p, 'w').write(s)
print('ok')
