"""The county exhibition: a lasting use for level 8 parts once the Evening Express is finished.
Applied to www/index.html: python3 tools/patches/p6_exhibition.py
Follow-up made directly in www/index.html: classes and the open class also take level 8 parts from the shed
(exhShed, exhShedOpen, the "open" Enter row in the museum)."""
import sys
P = sys.argv[1] if len(sys.argv) > 1 else 'www/index.html'
s = open(P, encoding='utf-8').read()


def ed(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (a[:80], c)
    s = s.replace(a, b)


# 1. the exhibition itself, after the museum
ed("""  openSheet('Town museum',h+'</div>');
}""", """  const xh=exhHtml();openSheet('Town museum',(xh?xh+'<h3 class="sec">Exhibits</h3>':'')+h+'</div>');
}
/* The county exhibition (v3). Once the Evening Express is finished it carries Larkspur's finest to the county show.
   Each week three classes each ask for one level 8 part of a line (+200 XP, +300 coins); all three win Best in show.
   Any other level 8 part can go in the open class at any time (+60 XP, +60 coins, against 35 coins for selling it),
   so a top part always has somewhere to go once the civic projects are done.
   G.exh={wk,cls:[line x3],got:[0|1 x3],best,shows,open} */
const EXH_PAY={cls:{xp:200,coins:300},open:{xp:60,coins:60},best:{xp:400,zap:40,parcel:1,part:7,gold:1}};
function exhOn(){return !!G&&G.lvl>=ulvl('museum')&&expDoneAll()}
function exhNow(){if(!exhOn())return null;const wk=weekStr(new Date());if(!G.exh||typeof G.exh!=='object')G.exh={wk:'',cls:[],got:[],best:0,shows:0,open:0};const e=G.exh;
  if(e.wk!==wk){let hs=7;for(const ch of wk)hs=(hs*31+ch.charCodeAt(0))>>>0;const r=routeSeed(hs%1000003),have=chainsIn(G).filter(c=>LINES.includes(c)),p=(have.length>=3?have:LINES).slice(),cls=[];
    while(cls.length<3&&p.length)cls.push(p.splice(Math.floor(r()*p.length),1)[0]);e.wk=wk;e.cls=cls;e.got=cls.map(()=>0);e.best=0}
  return e}
const exhOk=it=>!!it&&!!it.c&&it.l===8&&!evLine(it.c);
function exhPick(c){let i=G.board.findIndex(it=>it&&it.c===c&&it.l===8&&!it.gold);if(i<0)i=G.board.findIndex(it=>it&&it.c===c&&it.l===8);return i}
/* enter the part on board square i: in its line's class if that class is still open this week, else in the open class */
function exhibit(i,btn){const e=exhNow(),it=G.board[i];if(!e||!exhOk(it))return;const k=e.cls.findIndex((c,j)=>c===it.c&&!e.got[j]),nm=(it.gold?'golden ':'')+CH[it.c].names[7].toLowerCase();
  const cell=document.querySelector('.cell[data-i="'+i+'"]'),cR=cell&&cell.getBoundingClientRect();
  G.board[i]=null;sel=-1;lastGen=-1;lastAct=G.act=Date.now();let xp,coins;
  if(k>=0){e.got[k]=1;xp=EXH_PAY.cls.xp;coins=EXH_PAY.cls.coins*(it.gold?2:1);note='Your '+nm+' is entered in the '+CH[it.c].label.toLowerCase()+' class at the county exhibition. +'+xp+' XP and +'+coins+' coins.';track('exh',{c:it.c,cls:1})}
  else{e.open=(e.open||0)+1;xp=EXH_PAY.open.xp;coins=EXH_PAY.open.coins*(it.gold?3:1);note='Your '+nm+' is in the open class at the county exhibition. +'+xp+' XP and +'+coins+' coins.';track('exh',{c:it.c,cls:0})}
  G.coins+=coins;addXP(xp);
  if(k>=0&&!e.best&&e.got.every(Boolean)){e.best=1;e.shows=(e.shows||0)+1;const b=note;note='';grantPrize(EXH_PAY.best);const ex=note;
    note=b+' Best in show! Rosette number '+e.shows+' for Larkspur: +40 energy, a parcel and a golden level 7 part.'+(ex?' '+ex:'');addXP(EXH_PAY.best.xp);
    track('exh',{best:e.shows});setTimeout(()=>{if(cR)confettiAt(cR);fireworks(4)},300)}
  if(cR)rise('+'+coins+' coins',cell);sfx(k>=0?'build':'coin');buzz('success');placePending();persist();render()}
function exhEnter(k){const e=exhNow();if(!e||e.got[k])return;const c=e.cls[k],f=exhPick(c);
  if(f<0){note='The '+CH[c].label.toLowerCase()+' class wants '+aName(CH[c].names[7].toLowerCase())+' (level 8).';sfx('no');openMuseum();return}
  exhibit(f);openMuseum()}
function exhHtml(){const e=exhNow();if(!e)return'';
  let h='<h3 class="sec">County exhibition · this week</h3><p>The Evening Express carries Larkspur\\'s finest to the county show. Each class wants one level 8 part; enter all three for Best in show. Any other level 8 part can go in the open class, from the yard, for '+EXH_PAY.open.xp+' XP and '+EXH_PAY.open.coins+' coins.</p><div class="prods">';
  e.cls.forEach((c,k)=>{const got=e.got[k],has=!got&&exhPick(c)>=0;
    h+='<div class="wk sm'+(got?' done':has?' ready':'')+'"><img src="art/'+c+'-8.png" alt=""><div><b>'+CH[c].label+' class</b><small>'+(got?'Entered: '+aName(CH[c].names[7].toLowerCase())+'.':'One '+CH[c].names[7].toLowerCase()+' (level 8)'+(has?', which you have':'')+'. +'+EXH_PAY.cls.xp+' XP, +'+EXH_PAY.cls.coins+' coins.')+'</small></div>'
      +(got?'<span class="own">Entered ✓</span>':'<button class="btn'+(has?'':' alt')+'" data-exh="'+k+'"'+(has?'':' disabled')+'>Enter</button>')+'</div>'});
  return h+'</div><p class="hintline">'+(e.best?'Best in show this week! ':'Best in show: +40 energy, a parcel and a golden level 7 part. ')+'Rosettes: '+(e.shows||0)+' · open class entries: '+(e.open||0)+'. New classes on Monday, in '+untilMonday()+'.</p>'}""")

# 2. the classes' parts get gold borders like any order (but the Exhibit button ignores them)
ed("function wanted(){const w=new Set();", "function wanted(noExh){const w=new Set();if(!noExh){const e=exhNow();if(e)e.cls.forEach((c,k)=>{if(!e.got[k])w.add(c+8)})}")

# 3. the yard: a spare level 8 part offers Exhibit in place of Sell
ed("""'. Nothing left to build needs one, so it sells for '+sellVal(it)+' coins')(needLater(it.c,it.l))""",
   """(exhOn()&&exhOk(it)?'. Nothing left to build needs one: enter it at the county exhibition for XP and coins':'. Nothing left to build needs one, so it sells for '+sellVal(it)+' coins'))(needLater(it.c,it.l))""")
ed("""    w.appendChild(b1);w.appendChild(b2);info.appendChild(w)}""",
   """    if(exhOn()&&exhOk(it)&&!wanted(1).has(it.c+8)){const i=sel;b2.className='btn';b2.textContent='Exhibit';b2.setAttribute('aria-label','Enter it at the county exhibition for XP and coins');b2.onclick=()=>exhibit(i)}
    w.appendChild(b1);w.appendChild(b2);info.appendChild(w)}""")

# 4. the museum sheet's Enter buttons
ed("{const mu=e.target.closest('[data-museum]');if(mu){donate(mu.dataset.museum);return}",
   "{const mu=e.target.closest('[data-museum]');if(mu){donate(mu.dataset.museum);return}const xb=e.target.closest('[data-exh]');if(xb){exhEnter(+xb.dataset.exh);return}")

# 5. the scene that opens it, once
ed("""br0:[['hattie',""", """exh0:[['cornelius',"A letter from the county. They want Larkspur at the exhibition this year, and the Express can carry whatever we send."],['otis',"Three classes a week, partner, and a rosette for Best in show! They'll take any other top-notch piece in the open class, too."],['cornelius',"So no more selling your finest for pocket money. The entry forms are in the town museum, in the menu."]],
br0:[['hattie',""")
ed("""  if(Date.now()-(G.rpT||0)<600000)return;""", """  if(exhOn()&&!G.told.exh0){note='The county exhibition is open: enter level 8 parts from the town museum, or with Exhibit in the yard.';play('exh0');render();return}
  if(Date.now()-(G.rpT||0)<600000)return;""")
ed("const UNDESC={museum:'Donate a level 8 part of each line to open its exhibit. Each one adds 3% to all XP.'",
   "const UNDESC={museum:'Donate a level 8 part of each line to open its exhibit. Each one adds 3% to all XP. Once the Evening Express is finished, it also takes level 8 parts to the weekly county exhibition.'")

open(P, 'w', encoding='utf-8').write(s)
print('ok')
