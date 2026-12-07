#!/usr/bin/env node
/*
 * Records the App Store preview video from the real game: store-assets/app-preview/larkspur-preview-886x1920.mp4
 * (886 x 1920, 30 fps, about 28 s, with a silent stereo track as App Store Connect expects; the limit is 30 s).
 *
 * Needs Playwright with Chromium and ffmpeg. From the project folder, either serve www/ (python3 -m http.server 8765 in www)
 * or point it at the file with LJ_URL="file://$PWD/www/index.html", then:
 *   node tools/record-preview.js /tmp/frames
 *   cd /tmp/frames && ffmpeg -f concat -safe 0 -i list.txt -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=48000 \
 *     -map 0:v -map 1:a -vf "scale=886:1920:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -profile:v high -level 4.0 \
 *     -b:v 9M -maxrate 10M -bufsize 20M -c:a aac -b:a 256k -shortest -t 28 -movflags +faststart preview.mp4
 *
 * The script sets up a level 30 town, then:
 *   0-3 s   the title art, and Tap to play
 *   3-9 s   two buildings on Front Street come back to life, one after the other, each with its reveal
 *   9-13 s  merges in the yard
 *   13-19 s the town panorama: a stroll along the street, then a swipe on to the next one
 *   19-23 s the General Store's upgrades: buy the delivery vehicle, which drives in
 *   23-26 s a storm rolls in (just the warning: rain and wobbling parts)
 *   26-28 s the title logo again, as the end card
 * The time zone is picked so it is early afternoon on the street whenever this runs.
 */
const {chromium}=require('playwright');const fs=require('fs');
// a time zone where it is early afternoon right now, so the street is always in daylight
function dayZone(){let o=13-new Date().getUTCHours();if(o>14)o-=24;if(o<-12)o+=24;return o===0?'Etc/GMT':'Etc/GMT'+(o>0?'-':'+')+Math.abs(o)}
const OUT=process.argv[2]||'rec',LEN=28.2;
(async()=>{
 const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:443,height:960},deviceScaleFactor:2,isMobile:true,hasTouch:true,timezoneId:dayZone(),locale:'en-US'});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const URL=process.env.LJ_URL||'http://127.0.0.1:8765/index.html';
 await p.goto(URL);await p.waitForTimeout(1200);
 await p.evaluate(()=>{
  const now=Date.now(),t=dayStr(new Date());
  dayHold=false;ambPhase='';document.querySelectorAll('.modal').forEach(m=>m.hidden=true);sceneQ=[];$('#scene').hidden=true;$('#title').hidden=true;
  window.play=()=>{}; /* no story scenes in the video */
  const B=Array(N).fill(null),put=(i,o)=>{B[i]=o};
  [[0,{c:'tool',l:1}],[1,{c:'tool',l:2}],[2,{c:'tool',l:3}],[5,{bin:1}],[6,{c:'wood',l:1}],[7,{c:'tool',l:4}],[8,{c:'tool',l:2}],[9,{g:'seed'}],
   [13,{c:'wood',l:2}],[14,{g:'tool'}],[15,{c:'wood',l:3}],[16,{c:'wood',l:3}],[20,{c:'wood',l:2}],
   [22,{g:'lamp'}],[23,{c:'seed',l:2}],[27,{g:'wood'}],[28,{c:'seed',l:3}],[29,{c:'seed',l:1}],
   [33,{c:'lamp',l:1}],[35,{c:'lamp',l:2}],[39,{c:'seed',l:4}],[40,{c:'tool',l:3}],[41,{c:'seed',l:5}]].forEach(([i,o])=>put(i,o));
  Object.assign(G,{ctx:{routes:1,rods:1,vehicles:1,lights:1,longtrain:1,express:1,gold:1},board:B,tut:9,guided:1,lvl:30,xp:0,energy:104,last:now,coins:9820,ts:now,act:now,festIntro:1,
   done:BLD.map((_,i)=>i<5||i===7||(i>=8&&i<13)?2:i<7?1:0),pending:[],train:null,nextTrain:now+600000,
   req:null,friend:{rosa:4,hattie:3,gus:5,pearl:2,abel:1},
   spruce:{0:5,1:4,2:3,3:5,4:5,7:4,8:5,9:4,10:5,11:3,12:4},rod:{4:1},till:0,tillT:now,shed:[],shedCap:6,dmg:{},ev:null,evT:0,evGap:9e9,
   gift:{next:3,last:t},hello:{d:'',g:{}},shift:{c:'tool',t:now,n:5},
   fest:{wk:weekStr(new Date()),t:640,got:[0,1,2,3,4]},market:null,con:null,story:{}});
  G.told=toldByNow(G);G.told.intro=1;
  /* the parts for the Hotel's and the Clock Tower's last stages, ready in the yard */
  const free=[3,4,10,11,12,17,18,19,21,24,25,26,30,31,32,34,36,37,38];let f=0;[5,6].forEach(bi=>BLD[bi].st[1].forEach(r=>{G.board[free[f++]]={c:r[0],l:r[1]}}));
  G.seen={};LINES.forEach(c=>{for(let l=1;l<=6;l++)G.seen[c+l]=1});
  G.tasks={d:t,list:pickTasks().slice(0,3).concat([{k:'parcel',n:1,got:0,claimed:0,coins:63}]),chest:0};
  conBoard();lvPend=null;note='';sel=-1;view=0;achTold={};ACH.forEach(a=>{if(achReadyOne(a))achTold[a.k+achAt(a)]=1});
  dogT=Date.now()+600000;lifeT=0;G.rule=null;ruleNow();if(G.rule)G.rule.told=1;persist(true);render();drawTown();ambDraw(true);
  const sc=$('#townScroll');sc.scrollLeft=Math.max(0,600/800*sc.scrollWidth-sc.clientWidth/2);
 });
 await p.waitForTimeout(9000); // townsfolk start walking the street
 await p.evaluate(()=>{note='';sel=-1;lastGen=-1;render();showTitle()});await p.waitForTimeout(1500);
 const cdp=await ctx.newCDPSession(p);const frames=[];
 cdp.on('Page.screencastFrame',async f=>{frames.push({t:f.metadata.timestamp,d:f.data});try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId})}catch(e){}});
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:95,maxWidth:886,maxHeight:1920,everyNthFrame:1});
 const t0=Date.now(),at=async s=>{const w=t0+s*1000-Date.now();if(w>0)await p.waitForTimeout(w)};
 const ctr=sel=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return{x:b.left+b.width/2,y:b.top+b.height/2}},sel);
 const tapEl=async sel=>{const r=await ctr(sel);if(r)await p.mouse.click(r.x,r.y);else errs.push('missing '+sel)};
 const dragCells=async(a,z)=>{const A=await ctr('.cell[data-i="'+a+'"]'),Z=await ctr('.cell[data-i="'+z+'"]');if(!A||!Z){errs.push('drag '+a+'>'+z);return}await p.mouse.move(A.x,A.y);await p.mouse.down();
   for(let k=1;k<=12;k++){await p.mouse.move(A.x+(Z.x-A.x)*k/12,A.y+(Z.y-A.y)*k/12);await p.waitForTimeout(25)}await p.mouse.up()};
 const buildBtn=bi=>p.evaluate(bi=>{const o=[...document.querySelectorAll('#orders .order')].find(e=>e.textContent.includes(BLD[bi].n));const b=o&&o.querySelector('.btn');if(!b)return null;const r=b.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}},bi);
 // the title art, then Tap to play
 await at(2.4);await tapEl('#tgo');
 // the Hotel comes back to life, then the Clock Tower
 await at(3.6);await p.evaluate(()=>{const sc=$('#townScroll');sc.scrollTo({left:Math.max(0,550/800*sc.scrollWidth-sc.clientWidth/2),behavior:'smooth'})});
 await at(4.4);{const r=await buildBtn(5);if(r)await p.mouse.click(r.x,r.y);else errs.push('no hotel build')}
 /* each finished building gets its full-screen reveal: show it for a moment, then tap Wonderful as a player would */
 const wonderful=async()=>{if(await p.evaluate(()=>!$('#reveal').hidden))await tapEl('#reveal .rv-go')};
 await at(6.2);await wonderful();
 await at(6.6);await p.evaluate(()=>{const sc=$('#townScroll');sc.scrollTo({left:Math.max(0,650/800*sc.scrollWidth-sc.clientWidth/2),behavior:'smooth'})});
 await at(7.0);for(let k=0;k<3&&await p.evaluate(()=>G.done[6]<2);k++){const r=await buildBtn(6);if(r)await p.mouse.click(r.x,r.y);else{errs.push('no clock tower build');break}await p.waitForTimeout(150)}
 await at(8.7);await wonderful();
 // merges
 await at(9.2);await p.evaluate(()=>{note='';render()});await dragCells(8,1);
 await at(10.3);await dragCells(15,16);
 await at(11.4);await dragCells(29,23);
 await at(12.3);await dragCells(13,20);
 // the panorama
 await at(13.4);await p.evaluate(()=>{view=0;drawTown()});await tapEl('#tvBtn');
 await p.evaluate(()=>{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollLeft=Math.max(0,120*k-sc.clientWidth/2);
   document.querySelectorAll('#walk .wk').forEach(w=>w.remove());
   addWalker('rosa',180,520,14);addWalker('pearl',470,250,14);addWalker('gus',90,300,14);addWalker('biscuit',140,620,30,1)});
 await at(14.2);await p.evaluate(()=>{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollTo({left:430*k-sc.clientWidth/2,behavior:'smooth'})});
 await at(16.0);await p.evaluate(()=>{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollTo({left:720*k-sc.clientWidth/2,behavior:'smooth'})});
 await at(17.6);await p.evaluate(()=>{$('#stNext').click()}); /* the same as swiping past the end of the street */
 await at(18.4);await p.evaluate(()=>{const sc=$('#townScroll'),k=sc.scrollWidth/800;sc.scrollTo({left:200*k-sc.clientWidth/2,behavior:'smooth'})});
 // the General Store's upgrades: buy the vehicle
 await at(19.4);await tapEl('#tvX');await p.evaluate(()=>{view=0;drawTown()});
 await at(19.8);await p.evaluate(()=>openBuilding(2));
 await at(20.2);await p.evaluate(()=>{const e=document.querySelector('[data-spruce="2"]');if(e)e.scrollIntoView({block:'center'})});
 await at(21.0);await tapEl('[data-spruce="2"]');
 await at(21.9);await p.evaluate(()=>{freshVeh=2});await tapEl('#shX');
 await p.evaluate(()=>{const sc=$('#townScroll');sc.scrollTo({left:Math.max(0,250/800*sc.scrollWidth-sc.clientWidth/2),behavior:'smooth'})});
 // a storm rolls in: just the warning
 await at(23.4);await p.evaluate(()=>{const now=Date.now();G.ev={k:'storm',hit:now+60000,until:now+66000,safe:0,t:2};G.evKind='storm';lastAct=G.act=now;
   note='A tempest is coming! Merge up loose parts, shed them or batten down. Lightning rods guard buildings.';sfx('thunder');evBar();render()});
 // the end card
 await at(26.4);await p.evaluate(()=>{G.ev=null;evBar&&evBar();showTitle()});
 await at(LEN);
 await cdp.send('Page.stopScreencast');await p.waitForTimeout(300);
 fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT);
 let list='';frames.forEach((f,i)=>{const n=OUT+'/f'+String(i).padStart(5,'0')+'.jpg';fs.writeFileSync(n,Buffer.from(f.d,'base64'));const d=i+1<frames.length?frames[i+1].t-f.t:1/30;list+="file '"+n.split('/').pop()+"'\nduration "+d.toFixed(4)+'\n'});
 fs.writeFileSync(OUT+'/list.txt',list+"file 'f"+String(frames.length-1).padStart(5,'0')+".jpg'\n");
 const span=frames.length?frames[frames.length-1].t-frames[0].t:0;
 console.log('frames',frames.length,'span',span.toFixed(2)+'s','avg fps',(frames.length/span).toFixed(1),'errors',errs.length?errs:'none',
   'done:',await p.evaluate(()=>G.done.slice(0,8).join('')));if(await p.evaluate(()=>G.done.slice(0,8).join(''))!=='22222222')console.log('WARNING: Front Street did not finish');
 await b.close()})();
