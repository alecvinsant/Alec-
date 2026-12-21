// Street chapters: the crews work for a while between stages. Checks the card, the build lock and the end-of-wait note.
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,pre]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const put=`(()=>{const x=chapCur();x.req.forEach(([c,l])=>{const i=G.board.findIndex(v=>!v);G.board[i]={c,l}});G.coins=1e6;render()})()`;
const out=await pg.evaluate(async put=>{for(const id of ['#sheet','#lvlup'])document.querySelector(id).hidden=true;G.fund=null;G.chap={k:0,s:0,told:0};render();
  const shut=()=>{document.querySelector('#scene').hidden=true;sceneQ&&(sceneQ.length=0)};
  eval(put);document.querySelector('.order.chap .btn').click();shut();
  const r={afterBuild:JSON.stringify(G.chap),note};render();const btn=document.querySelector('.order.chap .btn');
  r.btnText=btn.textContent;r.disabled=btn.disabled;r.wanted=[...wanted()].filter(w=>chapCur().req.some(q=>q[0]+q[1]===w)).length;
  eval(put);btn.click();r.sAfterBlockedClick=G.chap.s;
  G.chap.wait=Date.now()-1;chapTell();r.noteAfterWait=note;render();const b2=document.querySelector('.order.chap .btn');r.btn2=b2.textContent;r.dis2=b2.disabled;
  eval(put);b2.click();shut();r.after2=JSON.stringify(G.chap);r.btn3=document.querySelector('.order.chap .btn').textContent;return r},put);
console.log(JSON.stringify(out,null,1));
await pg.evaluate(()=>{view=0;render()});await pg.waitForTimeout(500);await pg.screenshot({path:pre+'-wait.png'});
console.log('errors',errs);await b.close()})();
