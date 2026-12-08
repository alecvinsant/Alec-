// Batch 6: the four fair twists. Runs each fair by moving the clock into its season, fills every slot, checks prizes and errors.
const {chromium}=require('playwright');const fs=require('fs');
const shim=iso=>`(()=>{const D=Date,off=new D('${iso}').getTime()-D.now();class FD extends D{constructor(...a){if(a.length)super(...a);else super(D.now()+off)}static now(){return D.now()+off}};window.Date=FD;window.__skip=(ms)=>{off2+=ms};})()`;
(async()=>{const [,,www,save,outDir]=process.argv;const b=await chromium.launch();
for(const [k,iso] of [['blossom','2028-04-01T13:00:00'],['regatta','2028-07-01T13:00:00'],['harvest','2028-10-01T13:00:00'],['lights','2028-12-20T19:30:00']]){
 const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
 await pg.addInitScript(shim(iso).replace('window.__skip=(ms)=>{off2+=ms};',''));
 await pg.addInitScript(s=>{localStorage.setItem('larkspur-save',s)},fs.readFileSync(save,'utf8'));
 await pg.goto('file://'+www+'/index.html');await pg.waitForTimeout(1500);
 const r=await pg.evaluate(()=>{for(const id of ['#sheet','#lvlup','#scene'])document.querySelector(id).hidden=true;sceneQ.length=0;lvPend=null;const o={};
  fairState();openFair();o.fair=fairDef().n;o.tw=!!document.querySelector('[data-tw]')||!!document.querySelector('.twbed');o.r0=fairOn().r;
  const give=x=>{const i=G.board.findIndex(v=>!v);G.board[i]={c:x.c,l:x.l}};
  const w=twState();o.kind=w.k;
  if(w.k==='blossom'){G.board[G.board.findIndex(v=>!v)]={c:'evblossom',l:3};twAct('plant',0);o.bed=w.beds[0];w.beds[0].t-=3*3600e3+1;twAct('pick',0);o.picked=G.board.concat(G.pending).some(v=>v&&v.c==='evblossom'&&v.l===5);}
  if(w.k==='regatta'){twAct('race',0);o.wanted=twWants().length;w.race.gates.forEach((g,i)=>{give(g);twAct('gate',i)});o.won=w.race.won;o.wins=w.wins}
  if(w.k==='harvest'){o.seats=w.seats.length;w.seats.forEach((g,i)=>{give(g);twAct('seat',i)});o.fed=w.fed}
  if(w.k==='lights'){w.lamps.slice(0,8).forEach((g,i)=>{give(g);twAct('lamp',i)});o.all=w.all;view=0;drawTown();o.glows=document.querySelectorAll('#town .twglow').length}
  o.r1=fairOn().r;o.note=note;openFair();return o});
 await pg.evaluate(()=>{document.querySelector('#scene').hidden=true;const s=[...document.querySelectorAll('#sheet h3')].find(h=>/twist/.test(h.textContent));if(s)s.scrollIntoView()});await pg.waitForTimeout(300);
 if(outDir)await pg.screenshot({path:outDir+'/tw-'+k+'.png'});
 if(k==='lights'&&outDir){await pg.evaluate(()=>{document.querySelector('#sheet').hidden=true;view=0;drawTown()});await pg.waitForTimeout(300);await pg.screenshot({path:outDir+'/tw-lights-street.png',clip:{x:0,y:90,width:390,height:250}})}
 console.log(k,JSON.stringify(r),'errors',errs);await pg.close()}
await b.close()})();
