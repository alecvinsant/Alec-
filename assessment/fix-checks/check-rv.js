const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [,,www,save,pre]=process.argv;const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});
await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
await pg.evaluate(()=>{closeAll();G.rvN=10;reveal(1)});
for(const t of [0,100,250,450,700]){if(t)await pg.waitForTimeout(t-(pg._last||0));pg._last=t;
 const s=await pg.evaluate(()=>{const g=q=>getComputedStyle(document.querySelector('#reveal '+q));return {scaf:g('.rv-scaf').opacity,done:g('.rv-done').clipPath,ruin:g('.rv-ruin').opacity}});
 console.log(t,JSON.stringify(s));await pg.screenshot({path:pre+t+'.png',clip:{x:40,y:200,width:310,height:420}})}
await b.close()})();
