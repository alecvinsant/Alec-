exec(open('tools/patches/lib.py').read())
# ---- R4: level-up and "new in Larkspur" cards wait for a pause; minor levels become a banner ----
rep("function showLevel(){\n  if(!lvPend||!$('#scene').hidden||drag||!$('#lvlup').hidden)return;\n  const u=lvPend;lvPend=null;",
"""let luShown=0,lbT=0;
function showLevel(){
  if(!lvPend||!$('#scene').hidden||drag||!$('#lvlup').hidden)return;
  if(Date.now()-lastAct<1500){clearTimeout(showLevel.t);showLevel.t=setTimeout(showLevel,1600-(Date.now()-lastAct));return} /* never under a tap streak */
  const u=lvPend;
  /* a level with nothing new is a banner that does not stop play; levels with an unlock, every fifth level and news keep the card */
  u.unlocks=u.unlocks.filter(k=>!((k==='xp0'&&expOn())||(k==='county'&&G.done.every(d=>d===2))));
  if(!u.news&&!u.unlocks.length&&u.to%5!==0&&!uiBusy()){lvPend=null;lvBanner(u);return}
  if(uiBusy())return;
  lvPend=null;luShown=Date.now();""")
rep("function luCards(keys){",
"""function lvBanner(u){let b=$('#lvbanner');if(!b){b=document.createElement('button');b.id='lvbanner';b.onclick=()=>{b.hidden=true;openProgress()};document.body.appendChild(b)}
  b.innerHTML='<img src="art/ui-star.png" alt=""><span><b>Level '+u.to+'</b><small>+'+u.zap+' energy · +'+fmtN(u.coins)+' coins'+(u.parcels?' · '+(u.parcels>1?u.parcels+' parcels':'a parcel'):'')+(u.chest?' · a level 5 part':'')+'</small></span>';
  b.setAttribute('aria-label','Level '+u.to+'. Tap to see what each level unlocks');b.hidden=false;b.classList.remove('in');void b.offsetWidth;b.classList.add('in');sfx('level');buzz('light');
  clearTimeout(lbT);lbT=setTimeout(()=>{b.hidden=true},4200)}
function luCards(keys){""")
rep("$('#luGo').onclick=()=>{$('#lvlup').hidden=true;render()};","$('#luGo').onclick=()=>{if(Date.now()-luShown<350)return;$('#lvlup').hidden=true;render()};")
css = """
#lvbanner{position:fixed;left:50%;top:calc(8px + var(--sat,0px));transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:10px;padding:8px 16px 8px 10px;min-height:48px;border-radius:24px;border:2px solid #b8860b;background:linear-gradient(#fffdf2,#f7e7b9);box-shadow:0 6px 18px rgba(0,0,0,.22);font:inherit;color:var(--ink);text-align:left}
#lvbanner img{width:34px;height:34px}#lvbanner b{display:block;font:400 18px var(--display)}#lvbanner small{display:block;font-size:12.5px;color:#5a4a2a}
#lvbanner.in{animation:lbin .45s cubic-bezier(.2,1.4,.4,1)}@keyframes lbin{from{transform:translate(-50%,-80px)}to{transform:translate(-50%,0)}}
@media(prefers-reduced-motion:reduce){#lvbanner.in{animation:none}}
</style>"""
rep("</style>",css)
# ---- R10: the Express starts the moment the fortieth building stands; later cars still open by level ----
rep("const expOn=()=>!!G&&G.lvl>=EXP_LV&&G.done.every(d=>d===2);","const expOn=()=>!!G&&G.done.every(d=>d===2);")
rep(" {n:'Locomotive',lv:25,"," {n:'Locomotive',lv:1,")
rep("note='The whole town is open again: all forty buildings stand.'+(G.lvl>=EXP_LV?' Next comes the Evening Express.':' At level '+EXP_LV+', Larkspur starts building an evening express of its own.');",
    "note='The whole town is open again: all forty buildings stand. Next comes the Evening Express: the locomotive is on your work orders.';")
rep("'Restore every building in town'+(G.lvl<EXP_LV?' and reach level '+EXP_LV:'')+', and Larkspur","'Restore every building in town, and Larkspur")
rep("at(EXP_LV,go('express')),L<EXP_LV);","at(EXP_LV,go('express')),!expOn());")
rep("$('#expBtn').hidden=G.lvl<EXP_LV;","$('#expBtn').hidden=!expOn();")
save()
