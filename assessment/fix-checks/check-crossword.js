// Batch 6: the weekly crossword. Builds 30 weeks of puzzles (size, word count), solves one by typing, uses a hint, checks prizes.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,outDir]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;const o={};
  const stats=[];for(let w=0;w<30;w++){const p=cwBuild('larkspur-test-'+w);stats.push([p.words.length,p.rows,p.cols])}
  o.words=[Math.min(...stats.map(x=>x[0])),Math.max(...stats.map(x=>x[0]))];o.maxSize=[Math.max(...stats.map(x=>x[1])),Math.max(...stats.map(x=>x[2]))];
  // every crossing letter agrees
  let bad=0;for(let w=0;w<30;w++){const p=cwBuild('x'+w),a={};p.words.forEach(x=>x.cells.forEach((k,i)=>{if(a[k]&&a[k]!==x.w[i])bad++;a[k]=x.w[i]}))}o.clashes=bad;
  // play this week's puzzle
  G.energy=50;openGift&&0;openCw();const p=cwNow();o.thisWeek=p.words.map(x=>x.n+(x.d?'D ':'A ')+x.w);const c0=G.coins,e0=G.energy;
  cwSel={w:0,k:0};cwHint();o.afterHint={energy:e0-G.energy,hints:G.cw.hints};
  p.words.forEach((x,i)=>{if(G.cw.solved.includes(i))return;cwSel={w:i,k:0};[...x.w].forEach(ch=>cwType(ch))});
  o.solved=G.cw.solved.length+'/'+p.words.length;o.done=G.cw.done;o.weeks=G.cw.weeks;o.coins=G.coins-c0;o.note=note;return o});
console.log(JSON.stringify(r,null,1));
if(outDir){await pg.evaluate(()=>{G.cw.done=0;G.cw.solved=[0];G.cw.fill={};cwNow().words[0].cells.forEach((k,i)=>G.cw.fill[k]=cwNow().words[0].w[i]);cwSel={w:1,k:1};const x=cwNow().words[1];G.cw.fill[x.cells[0]]=x.w[0];openCw()});
 await pg.waitForTimeout(300);await pg.screenshot({path:outDir+'/cw.png'});await pg.evaluate(()=>document.querySelector('#cwBox .cwlist').scrollIntoView());await pg.screenshot({path:outDir+'/cw2.png'});
 await pg.evaluate(()=>{openGift()});await pg.waitForTimeout(300);await pg.screenshot({path:outDir+'/cw-today.png'})}
console.log('errors',errs);await b.close()})();
