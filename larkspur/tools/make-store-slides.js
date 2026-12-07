#!/usr/bin/env node
/*
 * Step 2 of 2 for the store screenshots: builds the App Store (1290 x 2796) and Google Play (1080 x 1920) images
 * from the captures that tools/capture-screens.js made in store-assets/screenshots/.
 *   node tools/make-store-slides.js            (both sets)
 *   node tools/make-store-slides.js as         (App Store only; gp for Google Play only)
 * Needs Playwright with Chromium. Slide 1 is a before-and-after of Front Street drawn from the game's own art, with
 * no phone; the phone slides use a large phone that runs off the bottom of the slide so the game reads at a glance.
 * Edit SLIDES to change the order or the captions.
 */
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'..'),CAP=ROOT+'/store-assets/screenshots',ART=ROOT+'/www/art',FONTS=ROOT+'/www/fonts';
const SLIDES=[
 {n:'1-before-after',kind:'ba',cap:['Bring a railway town','back to life']},
 {n:'2-merge-yard',kind:'phone',img:'1-merge-yard',cap:['Merge parts to','rebuild the town']},
 {n:'3-panorama',kind:'phone',img:'2-panorama',cap:['Stroll five','restored streets']},
 {n:'4-harbor-row',kind:'phone',img:'3-harbor-row',cap:['Lamps glow','after dark']},
 {n:'5-express',kind:'train',img:'5-express',cap:['Build the','Evening Express']},
 {n:'6-silver-lake',kind:'phone',img:'9-silver-lake',cap:['Ride the branch line','to Silver Lake']},
 {n:'7-story',kind:'phone',img:'4-story',fit:1,cap:['Meet the townsfolk','and their stories']},
 {n:'8-winter-lights',kind:'phone',img:'6-winter-lights',cap:['Seasonal events','with their own parts']},
 {n:'9-storm',kind:'phone',img:'7-storm',cap:['Weather the storms','that hit town']},
 {n:'10-daily',kind:'phone',img:'8-daily',cap:['Gifts and tasks','every day']}]; /* Google Play takes the first eight */
const SETS={as:{dir:'app-store-screenshots',W:1290,H:2796,max:10},gp:{dir:'google-play-screenshots',W:1080,H:1920,max:8}};
const FOLK=['hattie','gus','rosa','pearl','abel','otis','tomas','ida','cornelius'];
const url=f=>'file://'+f;
function page(s,set){const {W,H}=set,tall=H/W>2,u=W/1290; /* u: one App Store pixel */
 const fs1=Math.round((tall?100:84)*u*(tall?1:1290/1080)),capTop=Math.round((tall?92:58)*(W/1290)*(tall?1:1.2));
 const capH=capTop+fs1*2.5+Math.round(40*u);
 let css=`@font-face{font-family:Rye;src:url(${url(FONTS+'/rye-latin-400-normal.woff2')})}@font-face{font-family:Bitter;font-weight:700;src:url(${url(FONTS+'/bitter-latin-700-normal.woff2')})}
 *{box-sizing:border-box}body{margin:0;width:${W}px;height:${H}px;overflow:hidden;position:relative;font-family:Bitter;
 background:radial-gradient(ellipse 90% 55% at 50% 0%,#2c8283,#1d585c 55%,#123338 85%) ,#0f2930}
 .cap{position:absolute;left:0;right:0;top:${capTop}px;text-align:center;font:${fs1}px/1.18 Rye;letter-spacing:${(.5*u).toFixed(1)}px;text-shadow:0 ${Math.round(6*u)}px 0 #18282b}
 .cap b{display:block;font-weight:400;color:#fff4dd}.cap b+b{color:#f2c77f}
 .rule{position:absolute;left:50%;top:${Math.round(capTop+fs1*2.42)}px;width:${Math.round(360*u)}px;height:${Math.max(2,Math.round(3*u))}px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#e9bd72 20%,#e9bd72 80%,transparent)}
 .rule::after{content:'';position:absolute;left:50%;top:50%;width:${Math.round(16*u)}px;height:${Math.round(16*u)}px;background:#e9bd72;transform:translate(-50%,-50%) rotate(45deg)}
 .phone{position:absolute;left:50%;transform:translateX(-50%);background:#14262b;border-radius:${Math.round(118*u)}px;padding:${Math.round(26*u)}px;box-shadow:0 ${Math.round(30*u)}px ${Math.round(70*u)}px rgba(0,0,0,.45),inset 0 0 0 ${Math.round(5*u)}px #2e4a50}
 .phone img{display:block;width:100%;border-radius:${Math.round(94*u)}px}
 .panel{position:absolute;left:50%;transform:translateX(-50%);overflow:hidden;border-radius:${Math.round(40*u)}px;border:${Math.round(8*u)}px solid #f6ecd8;box-shadow:0 ${Math.round(20*u)}px ${Math.round(50*u)}px rgba(0,0,0,.4);background:#c2dee4}
 .panel img{position:absolute;top:0;left:0;height:100%}
 .tag{position:absolute;left:${Math.round(28*u)}px;top:${Math.round(26*u)}px;font:700 ${Math.round(44*u)}px/1 Bitter;letter-spacing:${Math.round(5*u)}px;color:#fff;padding:${Math.round(14*u)}px ${Math.round(26*u)}px;border-radius:${Math.round(14*u)}px;box-shadow:0 ${Math.round(5*u)}px 0 rgba(0,0,0,.25)}
 .tag.b{background:#6b7478}.tag.a{background:#c0573a}
 .arrow{position:absolute;left:50%;transform:translate(-50%,-50%);width:${Math.round(120*u)}px;height:${Math.round(120*u)}px;border-radius:50%;background:#f2c77f;border:${Math.round(8*u)}px solid #f6ecd8;display:grid;place-items:center;z-index:2;box-shadow:0 ${Math.round(8*u)}px ${Math.round(20*u)}px rgba(0,0,0,.35)}
 .folk{position:absolute;left:0;right:0;display:flex;justify-content:center;gap:${Math.round(10*u)}px}.folk img{width:${Math.round(118*u)}px;height:${Math.round(118*u)}px;border-radius:50%;background:#fbf7ee;border:${Math.round(5*u)}px solid #f2c77f}
 .sub{position:absolute;left:0;right:0;text-align:center;color:#f6ecd8;font:700 ${Math.round(46*u)}px/1.3 Bitter;letter-spacing:${(.5*u).toFixed(1)}px}
 .train{position:absolute;left:50%;transform:translateX(-50%);width:${Math.round(1210*u)}px;padding:${Math.round(30*u)}px ${Math.round(24*u)}px ${Math.round(18*u)}px;background:linear-gradient(#f9e3c6,#fdf3e4);border:${Math.round(8*u)}px solid #f6ecd8;border-radius:${Math.round(36*u)}px;box-shadow:0 ${Math.round(20*u)}px ${Math.round(50*u)}px rgba(0,0,0,.4)}
 .train svg{display:block;width:100%;height:auto}`;
 let h=`<div class="cap"><b>${s.cap[0]}</b><b>${s.cap[1]}</b></div><div class="rule"></div>`;
 if(s.kind==='ba'){ /* Front Street, before and after, the same three buildings */
  const pw=Math.round((tall?1190:1000)*u*(tall?1:1290/1080)),crop=1900,sc=pw/crop,ph=Math.round(1200*sc),gap=Math.round((tall?120:70)*u);
  const y1=capH+Math.round((tall?40:10)*u),y2=y1+ph+gap,imgW=Math.round(5064*sc);
  const pan=(f,y,t,c)=>`<div class="panel" style="top:${y}px;width:${pw}px;height:${ph}px"><img src="${url(CAP+'/'+f+'.png')}" style="width:${imgW}px"><span class="tag ${c}">${t}</span></div>`;
  h+=pan('art-ruin',y1,'BEFORE','b')+pan('art-restored',y2,'AFTER','a');
  h+=`<div class="arrow" style="top:${y1+ph+gap/2}px"><svg viewBox="0 0 24 24" width="${Math.round(56*u)}" height="${Math.round(56*u)}"><path d="M12 4v14M5 12l7 7 7-7" fill="none" stroke="#14262b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
  const fy=y2+ph+Math.round((tall?90:40)*u);
  if(fy+Math.round(118*u)<H)h+=`<div class="folk" style="top:${fy}px">${FOLK.slice(0,tall?9:7).map(f=>`<img src="${url(ART+'/face-'+f+'.png')}">`).join('')}</div>`;
  if(tall)h+=`<div class="sub" style="top:${fy+Math.round(150*u)}px">Two towns · forty-eight buildings · nine friends</div>`}
 else{ /* a big phone that runs off the bottom */
  let top=capH+Math.round((tall?30:10)*u);
  if(s.kind==='train'){ /* the locomotive end of the finished train, large: five of its eight cars */
   const tw=Math.round(1210*u),th=Math.round((tw-48*u-16*u)*104/609+48*u+16*u);
   const svg=fs.readFileSync(CAP+'/art-train.svg','utf8').replace(/viewBox="[^"]*"/,'viewBox="357 -4 609 104"');
   h+=`<div class="train" style="top:${top}px">${svg}</div>`;top+=th+Math.round((tall?50:24)*u)}
  let pw=Math.round((tall?1150:900)*u*(tall?1:1290/1080));
  if(s.fit){const pad=Math.round(26*u)*2,room=H-top-Math.round(50*u);pw=Math.min(pw,Math.round((room-pad)*1329/2958+pad))} /* the whole screen, for scenes whose point is at the bottom */
  h+=`<div class="phone" style="top:${top}px;width:${pw}px"><img src="${url(CAP+'/'+s.img+'.png')}"></div>`}
 return `<!doctype html><meta charset="utf-8"><style>${css}</style><body>${h}</body>`}
(async()=>{const which=process.argv[2];const b=await chromium.launch();
 for(const [k,set] of Object.entries(SETS)){if(which&&which!==k)continue;
  const out=ROOT+'/store-assets/'+set.dir;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
  const p=await b.newPage({viewport:{width:set.W,height:set.H},deviceScaleFactor:1});
  for(const s of SLIDES.slice(0,set.max)){const tmp=path.join(require('os').tmpdir(),'lj-slide.html');fs.writeFileSync(tmp,page(s,set));
   await p.goto(url(tmp));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(250);
   await p.screenshot({path:out+'/'+s.n+'.png'});console.log(k,s.n)}
  await p.close()}
 await b.close()})();
