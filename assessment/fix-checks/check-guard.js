// I-10: merging away the last pair of a needed part asks once; a second merge goes ahead. Unneeded pairs merge at once.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup'])document.querySelector(id).hidden=true;
  const w=[...wanted()],k=w.find(x=>{const c=x.replace(/\d+$/,''),l=+x.match(/\d+$/)[0];return l<8&&!w.includes(c+(l+1))&&CH[c]});const c=k.replace(/\d+$/,''),l=+k.match(/\d+$/)[0];
  G.board=G.board.map((x,n)=>n>=20?null:x);G.board=G.board.map(x=>x&&x.c===c&&x.l===l?null:x);const free=()=>G.board.findIndex(x=>!x);const i=free();G.board[i]={c,l};const j=free();G.board[j]={c,l};
  const cnt=()=>G.board.filter(x=>x&&x.c===c&&x.l===l).length;const o={part:k,before:cnt(),ij:[i,j],cells:[JSON.stringify(G.board[i]),JSON.stringify(G.board[j])]};
  act(i,j);o.afterFirst=cnt();o.cellsAfter=[JSON.stringify(G.board[i]),JSON.stringify(G.board[j])];o.note=note;act(i,j);o.afterSecond=cnt();
  // three of them: merges at once
  const a=free();G.board[a]={c,l};const b2=free();G.board[b2]={c,l};const d=free();G.board[d]={c,l};o.three=cnt();act(a,b2);o.threeAfter=cnt();
  // unneeded pair: find a line+level not wanted
  let u=null;for(const cc of LINES)for(let ll=1;ll<6;ll++)if(!w.includes(cc+ll)&&!u)u=[cc,ll];G.board=G.board.map(x=>x&&x.c===u[0]&&x.l===u[1]?null:x);
  const e=free();G.board[e]={c:u[0],l:u[1]};const f=free();G.board[f]={c:u[0],l:u[1]};act(e,f);o.unneededLeft=G.board.filter(x=>x&&x.c===u[0]&&x.l===u[1]).length;return o});
console.log(JSON.stringify(r,null,1));console.log('errors',errs);await b.close()})();
