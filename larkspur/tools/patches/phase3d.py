exec(open('tools/patches/lib.py').read())
# ---- R14/R20: civic projects. Once the Evening Express is finished, the mayor's office takes on eight projects, one at a
#      time. Each wants top parts and real coins, and each changes a street you can see. ----
rep("const postcard=(k,got)=>{",
r'''const CIVIC=[
 {n:'Gas lamps on Front Street',st:0,who:'hattie',line:"Gas lamps the whole length of Front Street. I used to light these by hand, every one.",req:[[['lamp',7],['tool',7]],[['lamp',8],['tool',7],['wood',7]]]},
 {n:'Fairground lights',st:1,who:'otis',line:"A thousand bulbs, partner! They'll see Fairground Row from the next county!",req:[[['lamp',7],['cloth',7]],[['lamp',8],['cloth',8],['tool',7]]]},
 {n:'The orchard avenue',st:2,who:'tomas',line:"Young trees all down the lane. My grandchildren will pick apples from these.",req:[[['seed',7],['farm',7]],[['seed',8],['farm',7],['wood',7]]]},
 {n:'Harbor pennants',st:3,who:'ida',line:"Every mast flying a pennant. Fine. It's handsome. Don't tell the railway I said so.",req:[[['river',7],['cloth',7]],[['river',8],['cloth',7],['post',7]]]},
 {n:"The agent's statue",st:4,who:'cornelius',line:"The town voted. The agent who came to close us down, cast in bronze outside Town Hall. Hold still.",req:[[['tool',8],['post',7]],[['tool',8],['wood',8],['post',8]]]},
 {n:'Flower boxes on Front Street',st:0,who:'rosa',line:"Petunias under every window. Customers stop to look, and then they come in.",req:[[['seed',7],['wood',7]],[['seed',8],['bake',7],['wood',7]]]},
 {n:'Saturday fireworks',st:1,who:'otis',line:"Every Saturday night, a show over the fairground. One night only, every week!",req:[[['lamp',8],['farm',7]],[['lamp',8],['cloth',8],['bake',8]]]},
 {n:'The Larkspur banner',st:4,who:'hattie',line:"Our name across the sky, big enough to read from the 5:15. Larkspur Junction. We're on the map.",req:[[['cloth',8],['post',7]],[['cloth',8],['post',8],['river',8]]]}];
const civicOn=()=>!!G&&expDoneAll();
const civicSt=()=>{if(!G.civic||typeof G.civic!=='object')G.civic={k:0,s:0};return G.civic};
const civicHas=k=>!!(G&&G.civic&&G.civic.k>k);
function civicCur(){if(!civicOn()||routeCur())return null;const c=civicSt();if(c.k>=CIVIC.length)return null;const p=CIVIC[c.k];return{k:c.k,p,s:c.s,req:p.req[c.s],cost:Math.round((8000+4000*c.k)*(c.s?1.5:1)/500)*500}}
function buildCivic(btn){const x=civicCur();if(!x)return;const found=findReq(x.req);if(found.some(f=>f<0))return;
  if(G.coins<x.cost){note=x.p.n+' needs '+fmtN(x.cost)+' coins, and you have '+fmtN(G.coins)+'.';sel=-1;sfx('no');render();return}
  const card=btn&&btn.closest('.order'),cR=card&&card.getBoundingClientRect(),flyIt=grabCells(found),gb=goldBonus(found,2);
  found.forEach(f=>G.board[f]=null);G.coins+=gb-x.cost;const c=civicSt();sel=-1;lastGen=-1;lastAct=G.act=Date.now();let xp=x.req.reduce((a,q)=>a+6*q[1],0);
  if(c.s===0){c.s=1;note=x.p.n+': halfway there, for '+fmtN(x.cost)+' coins.'}
  else{c.k++;c.s=0;xp+=500;view=x.p.st;note=x.p.n+' is finished. Look at '+STREETS[x.p.st].n+'!';bump('civic');setTimeout(()=>{confettiAt(cR);fireworks(6)},500);setTimeout(()=>sayLine(x.p.who,x.p.line,'happy'),900)}
  addXP(xp);taskEvent('deliver');festTickets(10,btn);buzz('success');rise('−'+fmtN(x.cost)+' coins',btn);sfx('build');placePending();persist();render();flyImgs(flyIt,cR);
}
/* what the finished projects look like on each street (in the 800 x 190 street drawing) */
function civicArt(v){let h='';if(!G||!G.civic)return h;
  const lamp=x=>'<g class="cv"><path d="M'+x+' 172V128" stroke="#2f3a40" stroke-width="2.6"/><path d="M'+(x-5)+' 128h10l-2-9h-6z" fill="#ffe08a" stroke="#2f3a40" stroke-width="1.4"/><circle cx="'+x+'" cy="124" r="10" fill="#ffd76a" opacity=".3"/></g>';
  if(v===0&&civicHas(0))for(let x=0;x<=800;x+=100)h+=lamp(x);
  if(v===0&&civicHas(5))for(let i=0;i<8;i++){const x=i*100+50;h+='<g class="cv"><rect x="'+(x-16)+'" y="164" width="32" height="5" rx="1.5" fill="#8a5a33"/>'+[-12,-6,0,6,12].map((d,j)=>'<circle cx="'+(x+d)+'" cy="162" r="2.6" fill="'+['#e2574c','#f2d24e','#c05483','#f29a4a','#8a6cc4'][j]+'"/>').join('')+'</g>'}
  if(v===1&&civicHas(1)){let p='M0 40';for(let x=0;x<=800;x+=100)p+=' Q'+(x+50)+' 70 '+(x+100)+' 40';h+='<path d="'+p+'" fill="none" stroke="#3a3328" stroke-width="1"/>';for(let x=10;x<800;x+=20){const t=(x%100)/100,y=40+30*4*t*(1-t)*.5+2;h+='<circle class="tw2" cx="'+x+'" cy="'+y.toFixed(1)+'" r="2.6" fill="'+['#ffd76a','#ff8a7a','#8fe0d4','#fff4c2','#c6a8ff'][(x/20)%5]+'"/>'}}
  if(v===2&&civicHas(2))for(let x=0;x<=800;x+=100)h+='<g class="cv"><path d="M'+x+' 174v-14" stroke="#6b4f33" stroke-width="3"/><circle cx="'+x+'" cy="152" r="11" fill="#5f9a4a"/><circle cx="'+(x-4)+'" cy="150" r="2" fill="#e2574c"/><circle cx="'+(x+4)+'" cy="155" r="2" fill="#e2574c"/></g>';
  if(v===3&&civicHas(3))for(let x=0;x<=800;x+=100)h+='<g class="cv"><path d="M'+x+' 172V96" stroke="#5a4a3a" stroke-width="2"/><path d="M'+x+' 96l16 5-16 5z" fill="'+['#c2574f','#2f8f8a','#f2c14e'][(x/100)%3]+'"/></g>';
  if(v===4&&civicHas(4)){const x=708;h+='<g class="cv"><rect x="'+(x-10)+'" y="150" width="20" height="22" fill="#cfc4b0" stroke="#6f6656" stroke-width="1.2"/><circle cx="'+x+'" cy="122" r="5" fill="#8a6a3a"/><path d="M'+(x-6)+' 150l2-22h8l2 22z" fill="#8a6a3a"/><path d="M'+(x+5)+' 132l8-8" stroke="#8a6a3a" stroke-width="3" stroke-linecap="round"/></g>'}
  if(v===4&&civicHas(7))h+='<g class="cv"><path d="M120 22h560" stroke="#3a3328" stroke-width="1"/><rect x="250" y="20" width="300" height="22" rx="3" fill="#fff4dc" stroke="#b5532f" stroke-width="2"/><text x="400" y="36" text-anchor="middle" font-family="Rye,serif" font-size="14" fill="#b5532f">LARKSPUR JUNCTION</text></g>';
  return h}
const postcard=(k,got)=>{''')
rep("  h+=decoArt(view);","  h+=decoArt(view)+civicArt(view);")
# the card on the work orders
rep("  if(expRunReady()){const p=expRunPay(),el=document.createElement('div');el.className='order exp run';",
r'''  {const x=civicCur();if(x){const found=findReq(x.req,used),el=document.createElement('div');el.className='order exp civic';const btn=document.createElement('button');btn.className='btn';
    el.innerHTML='<div><b>'+x.p.n+'</b><small>Civic project · '+(x.k+1)+' of '+CIVIC.length+' · stage '+(x.s+1)+' of 2</small></div>'+needHtml(x.req,found);
    btn.innerHTML='Build<img src="art/ui-coin.png" alt="">'+fmtK(x.cost);btn.setAttribute('aria-label','Build for '+x.cost+' coins');btn.disabled=found.some(f=>f<0);if(G.coins<x.cost)btn.classList.add('poor');else if(!btn.disabled)el.classList.add('ready');btn.onclick=()=>buildCivic(btn);el.appendChild(btn);os.appendChild(el)}}
  if(expRunReady()){const p=expRunPay(),el=document.createElement('div');el.className='order exp run';''')
rep("const want=Math.max(0,2-activeOrders().length-(expCur()||routeCur()?1:0));","const want=Math.max(0,2-activeOrders().length-(expCur()||routeCur()||civicCur()?1:0));")
# wanted() and the Next pill know about it
rep("{const x=routeCur();if(x)x.req.forEach(r=>w.add(r[0]+r[1]))}return w}","{const x=routeCur();if(x)x.req.forEach(r=>w.add(r[0]+r[1]))}{const x=civicCur();if(x)x.req.forEach(r=>w.add(r[0]+r[1]))}return w}")
rep(".stag.otag{background:#b5532f}",".stag.otag{background:#b5532f}\n.order.civic{border-top-color:#b5532f}\n.tw2{animation:tw2 1.6s ease-in-out infinite alternate}@keyframes tw2{from{opacity:.45}to{opacity:1}}@media(prefers-reduced-motion:reduce){.tw2{animation:none}}")
save()
