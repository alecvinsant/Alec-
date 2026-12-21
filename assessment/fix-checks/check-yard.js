const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const g=G.board.findIndex(x=>x&&x.g);if(g<0)return 'no crate';for(let i=0;i<G.board.length;i++)if(!G.board[i])G.board[i]={c:G.board[g].g,l:1};G.energy=Math.max(G.energy,5);spawn(g);return note});
console.log(r,errs);await pg.evaluate(()=>{for(const id of ['#sheet','#scene','#lvlup'])document.querySelector(id).hidden=true;render()});if(shot)await pg.screenshot({path:shot});await b.close()})();
