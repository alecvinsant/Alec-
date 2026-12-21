// Batch 6b: from level 31, crates at level 5 and up take 2 energy a tap; lower crates take 1; badge; 1-energy refusal; the level 20 save is unchanged.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;const o={lvl:G.lvl};
  const gens=G.board.map((x,i)=>x&&x.g?i:-1).filter(i=>i>=0);o.crates=gens.map(i=>G.board[i].g+':L'+(crateLv(G.board[i].g)+1)+':'+tapCost(G.board[i].g));
  const free=()=>{for(let q=0,m=0;q<G.board.length&&m<4;q++)if(G.board[q]&&!G.board[q].g){G.board[q]=null;m++}};
  const one=i=>{free();G.energy=50;const save=CRATE.map(c=>c.f);CRATE.forEach(c=>c.f=0);spawn(i);CRATE.forEach((c,k)=>c.f=save[k]);return 50-G.energy};
  const hi=gens.find(i=>tapCost(G.board[i].g)===2),lo=gens.find(i=>tapCost(G.board[i].g)===1);
  if(hi!==undefined){o.hiCost=one(hi);free();G.energy=1;G.res=0;spawn(hi);o.oneLeft={energy:G.energy,note}}
  if(lo!==undefined)o.loCost=one(lo);
  render();o.badges=document.querySelectorAll('#board .tc2').length;openWorkshop();o.ws=document.querySelector('#sheet p').textContent.slice(-60);document.querySelector('#sheet').hidden=true;return o});
console.log(JSON.stringify(r,null,1));if(shot)await pg.screenshot({path:shot});console.log('errors',errs);await b.close()})();
