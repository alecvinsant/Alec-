"""R7: fewer, clearer sheets. R10: measure how many players keep the sound on.

R7
- Every sheet belongs to a family with its own header colour and icon: Today (gold), Town (teal),
  Yard (brown), Shop (red), Help (blue).
- The Today hub (the gift button) is the one home for the day's things: the festival, seasonal event and
  contracts sheets open from it and carry a "< Today" link back to it.
- "Earn and grow" lists only what is already open, and names what is still to come in one line.
- A 'sheet' event records each sheet opened (family and title), so taps from opening a sheet to acting
  in it can be measured.
R10
- 'sound' events record each sound and music toggle, and the session event carries both settings, so the
  share of players who keep sound on can be tracked.
Run from the repository root: python3 tools/patches/p4_sheets.py
"""
import sys
P = 'www/index.html'
s = open(P).read()


def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d of %r, found %d' % (n, old[:80], c))
    s = s.replace(old, new)


# R7: families
rep("function openSheet(t,h){const was=$('#sheet').hidden;",
    """/* sheet families (R7): one colour and icon per kind of sheet, so they stop looking alike */
const SFAM=[['today',/^(Today|Weekly festival|Seasonal events|Contracts)$/,'ui-gift'],['town',/^(Town till|Town museum|The Evening Express|Express routes|Decorate |Your progress)/,'ui-train'],
 ['yard',/^(Workshop|Storage shed|The peddler|Collection album)/,'ui-shed'],['shop',/^(Shop|Out of energy|Earn and grow)/,'ui-coin']];
const SKIND={gift:'today',fest:'today',fair:'today',con:'today',bld:'town',till:'town',museum:'town',express:'town',routes:'town',decor:'town',prog:'town',workshop:'yard',shed:'yard',ped:'yard',album:'yard',market:'yard',shop:'shop',zap:'shop',earn:'shop'};
function famOf(t){const r=SFAM.find(f=>f[1].test(t));if(r)return r;if(FAIRS.some(F=>F.n===t))return SFAM[0];if(BLD.some(b=>b.n===t))return['town',0,'ui-star'];const k=SKIND[sheetKind];return k?SFAM.find(f=>f[0]===k):['help',0,'ui-help']} /* the title first; the kind for titles that change (the weekly festival) */
let lastSheetT='';
function openSheet(t,h){const was=$('#sheet').hidden,fm=famOf(t);
  if(fm[0]==='today'&&t!=='Today')h='<button class="btn alt totoday" id="toToday" aria-label="Back to Today">‹ Today</button>'+h; /* the day's things all hang off the Today hub */
  $('#sheet').dataset.fam=fm[0];if(was||t!==lastSheetT)track('sheet',{f:fm[0],name:t.slice(0,32)});lastSheetT=t;""")
rep("$('#shT').textContent=t;$('#shB').innerHTML=h;",
    "$('#shT').textContent=t;{const ic=document.createElement('img');ic.className='shic';ic.src='art/'+fm[2]+'.png';ic.alt='';$('#shT').prepend(ic)}$('#shB').innerHTML=h;")
rep("if(e.target.closest('#toEarn')){openEarn();return}",
    "if(e.target.closest('#toEarn')){openEarn();return}if(e.target.closest('#toToday')){openGift('today');return}")

# R7: Earn and grow shows only what is open
rep("  const row=(img,n,d,right,off)=>'<div class=\"wk sm'+(off?' off':'')+'\"><img src=\"art/'+img+'.png\" alt=\"\"><div><b>'+n+'</b><small>'+d+'</small></div>'+(right||'')+'</div>';",
    "  const soon=[],row=(img,n,d,right,off)=>{if(off){soon.push(n.toLowerCase());return''}return'<div class=\"wk sm\"><img src=\"art/'+img+'.png\" alt=\"\"><div><b>'+n+'</b><small>'+d+'</small></div>'+(right||'')+'</div>'}; /* only what is open (R7) */")
rep("  h+=row('ui-train','The Evening Express','Once the town is restored, build Larkspur its own train, car by car. Each car makes the town better for good, and the finished express pays coins every evening.',at(EXP_LV,go('express')),!expOn());",
    "  h+=row('ui-train','The Evening Express','Build Larkspur its own train, car by car. Each car makes the town better for good, and the finished express pays coins every evening.',go('express'),!expOn());\n"
    "  h+=row('ui-train','Silver Lake','The branch line: a second town to restore, at the end of the Express run.',go('silver','Go there'),!branchOpen());\n"
    "  h+=row('ui-gift','Seasonal events','Four times a year, a fair with its own crate of parts and a decoration you can only win there.',go('gift','Today'),L<FAIR_LV);\n"
    "  if(soon.length)h+='<p class=\"hintline\">Still to come: '+soon.join(', ')+'. Tap your level star to see when each one opens.</p>';")
rep("else if(k==='decor')openDecor(view);", "else if(k==='decor')openDecor(view);else if(k==='silver'){$('#sheet').hidden=true;view=NS-1;drawTown();render()}")

# R10: sound settings in analytics
rep("$('#sound').onclick=()=>{G.muted=!G.muted;persist();render();sfx('merge',2)};",
    "$('#sound').onclick=()=>{G.muted=!G.muted;track('sound',{k:'sfx',on:!G.muted});persist();render();sfx('merge',2)};")
rep("$('#music').onclick=()=>{G.music=G.music===false;persist();",
    "$('#music').onclick=()=>{G.music=G.music===false;track('sound',{k:'music',on:G.music});persist();")
rep("track('session',{gap:G.ts?Math.round((Date.now()-G.ts)/60000):-1,built:G.done.filter(d=>d===2).length});",
    "track('session',{gap:G.ts?Math.round((Date.now()-G.ts)/60000):-1,built:G.done.filter(d=>d===2).length,sfx:!G.muted,music:G.music!==false});")

rep("</style>", """.shic{width:26px;height:26px;vertical-align:-4px;margin-right:7px}
#sheet .box{border-top:5px solid var(--fam,#1f7a80)}#sheet h2{color:var(--fam,var(--teal))}
#sheet[data-fam=today]{--fam:#a8740a}#sheet[data-fam=town]{--fam:#1f7a80}#sheet[data-fam=yard]{--fam:#8a5a2b}#sheet[data-fam=shop]{--fam:#b5483a}#sheet[data-fam=help]{--fam:#4f6d9a}
.btn.totoday{justify-self:start;min-height:36px;padding:6px 14px;font-size:14px}
</style>""")
open(P, 'w').write(s)
print('sheets and sound tracking applied')
