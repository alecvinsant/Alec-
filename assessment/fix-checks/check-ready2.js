const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,shot]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#scene','#lvlup'])document.querySelector(id).hidden=true;
 const order=()=>[...document.querySelectorAll('#orders .order')].map(e=>(e.classList.contains('ready')?'R':'.'));
 const before=order().join('');
 // give the parts the LAST card wants, so a card out of view becomes ready
 const w=[...wanted(true)];let k=0;const cards=[...document.querySelectorAll('#orders .order')];
 for(let i=0;i<G.board.length&&k<w.length;i++){if(G.board[i]&&!G.board[i].g&&!G.board[i].bin){const m=w[k++].match(/^(.*?)(\d+)$/);G.board[i]={c:m[1],l:+m[2]}}}
 const ob=document.querySelector("#orders");ob.scrollLeft=300;const sl0=ob.scrollLeft; render();const after=order().join('');return {n:cards.length,before,after,sl0,scroll:ob.scrollLeft,cls:document.querySelector('#orders').className}});
console.log(JSON.stringify(r),errs);if(shot)await pg.screenshot({path:shot});await b.close()})();
