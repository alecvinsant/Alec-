const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save]=process.argv;const b=await chromium.launch();const pg=await b.newPage();
const sv=fs.readFileSync(save,'utf8');await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},sv);
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r=await pg.evaluate(()=>{const w=[...wanted()];const out=[];
 const k=w.find(x=>{const m=x.match(/^(.*?)(\d+)$/),c=m[1],l=+m[2];return l>=2&&l<=7&&!w.includes(c+(l+1))});if(!k)return {w,err:'no candidate'};
 const m=k.match(/^(.*?)(\d+)$/),c=m[1],l=+m[2];const R=Math.random;
 for(const mode of ['needed','unneeded']){const lv=mode==='needed'?l-1:l;
  if(mode==='unneeded'&&w.includes(c+(lv+1)))continue;
  G.board[0]={c,l:lv};G.board[1]={c,l:lv};Math.random=()=>0;try{act(0,1)}finally{Math.random=R}
  out.push({mode,from:c+lv,to:JSON.stringify(G.board[1]),spare:JSON.stringify(G.board[0])})}
 return {k,out}});console.log(JSON.stringify(r,null,1));await b.close()})();
