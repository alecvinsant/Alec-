const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,pre]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
const r1=await pg.evaluate(()=>{for(const id of ['#sheet','#scene','#lvlup'])document.querySelector(id).hidden=true;note='';sel=-1;lastGen=-1;render();
  return {free:G.board.filter(x=>!x).length,clut:clutter(false).length,clutG:clutter(true).length,btn:!!document.querySelector('#clutBtn')&&document.querySelector('#clutBtn').textContent,w:[...wanted()].join(' ')}});
console.log('start',JSON.stringify(r1));
await pg.screenshot({path:pre+'-yard.png'});
if(r1.clut){await pg.click('#clutBtn');await pg.waitForTimeout(400);await pg.screenshot({path:pre+'-sheet.png'});
 const c0=await pg.evaluate(()=>[G.coins,G.board.filter(x=>!x).length]);await pg.click('#clutGo');await pg.waitForTimeout(300);
 const c1=await pg.evaluate(()=>[G.coins,G.board.filter(x=>!x).length,note]);console.log('before',c0,'after',c1);await pg.screenshot({path:pre+'-after.png'});
 // check nothing wanted was sold
 await pg.click('text=Undo');await pg.waitForTimeout(300);console.log('undo',await pg.evaluate(()=>[G.coins,G.board.filter(x=>!x).length,clutter(false).length]))}
console.log(errs);await b.close()})();
