// Batch 5: pay dial from level 8, paint styles (coin sink), heart perks.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;const o={};
  const L=G.lvl;o.lvl=L;o.pay={};for(const l of [8,10,12,16,20,30]){G.lvl=l;o.pay[l]=+payMul().toFixed(3)}G.lvl=L;
  const i=G.done.findIndex(d=>d===2);o.bld=BLD[i].n;o.cost=paintCost(i);G.coins=o.cost+500;openBuilding(i);
  o.swatches=[...document.querySelectorAll('.pnt')].map(b=>b.textContent);
  document.querySelector('.pnt[data-k="3"]').click();o.paintAfter=paintOf(i);o.coinsAfter=G.coins;
  const im=[...document.querySelectorAll('#town .bimg')].map(e=>e.getAttribute('style')).filter(Boolean);o.townStyle=im;
  G.coins=0;openBuilding(i);document.querySelector('.pnt[data-k="1"]').click();o.shortSheet=document.querySelector('#sheet h2,#sheet .hd')?.textContent||document.querySelector('#sheet').textContent.slice(0,60);
  // perks
  const id=Object.keys(FOLK)[0];G.friend=G.friend||{};G.friend[id]=6;o.line6=friendLine(id);G.friend[id]=10;o.line10=friendLine(id);G.friend[id]=2;o.line2=friendLine(id);
  return o});
console.log(JSON.stringify(r,null,1));
await pg.evaluate(()=>{document.querySelector('#sheet').hidden=true;render()});
if(shot)await pg.screenshot({path:shot});
console.log('errors',errs);await b.close()})();
