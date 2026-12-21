// Roadmap #14: during a gold rush, golden parts come at the crate's best level instead of level 1-3.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;
  const ci=G.board.findIndex(x=>x&&x.g);if(ci<0)return 'no crate';const crate=G.board[ci];
  const run=gold=>{G.ev=gold?{k:'gold',until:Date.now()+9e6}:null;const lv={};for(let n=0;n<400;n++){G.board=G.board.map((x,i)=>i===ci?crate:null);G.energy=999;spawn(ci);G.board.forEach((x,i)=>{if(x&&x.c&&x.gold)lv[x.l]=(lv[x.l]||0)+1})}return lv};
  return {crate:crate.g,level:crateLv(crate.g),noRush:run(false),rush:run(true)}});
console.log(JSON.stringify(r));console.log('errors',errs);await b.close()})();
