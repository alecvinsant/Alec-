const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{closeAll();const lines=new Set([...wanted()].map(k=>k.replace(/\d+$/,'')));
 const crates=G.board.map((it,i)=>it&&it.g?[i,it.g,lines.has(it.g)]:null).filter(Boolean);
 // fill yard
 for(let i=0;i<G.board.length;i++)if(!G.board[i])G.board[i]={c:'wood',l:1};
 const wantedCrate=crates.find(c=>c[2]);G.energy=50;const idle0=idleCrates().length;spawn(wantedCrate[0]);
 const after={idle:idleCrates().length,rack:G.shed.filter(x=>x&&x.g).map(x=>x.g),note,free:G.board.filter(x=>!x).length};
 // now make a card want a racked crate: take a racked line, free cells, add a request for it
 const rl=after.rack[0];{let k=0;for(let i=G.board.length-1;i>=0&&k<5;i--)if(G.board[i]&&G.board[i].c&&!G.board[i].bin){G.board[i]=null;k++}}
 G.req={who:'hattie',c:rl,l:3,pay:50};const dbg={free:G.board.filter(x=>!x).length,w:[...wanted()].join(' '),tut:G.tut,ar:G.autoRack,shed:G.shed.map(x=>x&&(x.g||x.c))};const n=autoReturn();
 return {dbg,crates,idle0,after,returned:n,note2:note,onBoard:G.board.some(x=>x&&x.g===rl)}});
console.log(JSON.stringify(r,null,1),errs);await b.close()})();
