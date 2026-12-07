#!/usr/bin/env python3
"""Replaces the two caption lines on the store screenshots with Rye captions, keeping the background,
divider and phone. Usage, from the project folder (needs numpy, Pillow, Node and Playwright):
  python3 tools/recaption-screenshots.py store-assets/app-store-screenshots /tmp/as as "$PWD/www/fonts/rye-latin-400-normal.woff2"
  python3 tools/recaption-screenshots.py store-assets/google-play-screenshots /tmp/gp gp "$PWD/www/fonts/rye-latin-400-normal.woff2"
then copy the results back. Edit CAP to change the wording."""
import sys,os,json,subprocess,random,tempfile
import numpy as np
from PIL import Image
SRC,OUT,KIND,FONT=sys.argv[1:5]
CAP={'1-merge-yard':('Merge parts to','rebuild a town'),'2-town-view':('Watch your town','come back to life'),'3-harbor-row':('Restore five','railway streets'),
 '4-story':('Get to know','the townsfolk'),'5-daily':('A fresh set of','tasks every day'),'6-festival':('Celebrate at','weekly festivals'),
 '7-market':('Find rare parts','at Rosa’s market'),'8-album':('Fill your','collection album'),'9-winter-lights':('Light up the town','for Winter Lights'),
 '10-storm':('Weather the storms','that hit town')}
# caption band to clear, background sample columns, line tops, font size, max line width, shadow offset
G={'as':dict(y0=66,y1=305,x0=195,x1=1095,sl=(100,190),sr=(1100,1190),tops=(86,197),fs=100,maxw=880,sh=6),
   'gp':dict(y0=44,y1=209,x0=200,x1=880,sl=(80,190),sr=(890,1000),tops=(59,136),fs=69,maxw=660,sh=4)}[KIND]
os.makedirs(OUT,exist_ok=True);OUT=os.path.abspath(OUT);SRC=os.path.abspath(SRC);FONT=os.path.abspath(FONT)
TMP=tempfile.mkdtemp(prefix='recaption-');os.chdir(TMP)  # working files stay out of the project
# 1) render every caption line once, as transparent PNGs, through Chromium (Rye ships as woff2)
lines=[l for k in CAP for l in CAP[k]]
html='<!doctype html><meta charset=utf-8><style>@font-face{font-family:Rye;src:url(%s)}body{margin:0;background:transparent}'\
 'div{font:%dpx/1.3 Rye;white-space:nowrap;display:inline-block;padding:4px 10px 14px;letter-spacing:.5px}</style>'%('file://'+FONT,G['fs'])
open('_cap.html','w').write(html+''.join('<div id="l%d" style="color:%s;text-shadow:0 %dpx 0 #18282b">%s</div><br>'%(i,'#fff4dd' if i%2==0 else '#f2c77f',G['sh'],l.replace('’','&#8217;')) for i,l in enumerate(lines)))
js="""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1});
await p.goto('file://'+process.cwd()+'/_cap.html');await p.evaluate(()=>document.fonts.ready);
for(let i=0;i<%d;i++){await p.locator('#l'+i).screenshot({path:'_l'+i+'.png',omitBackground:true})}await b.close()})();"""%len(lines)
open('_cap.js','w').write(js);subprocess.run(['node','_cap.js'],check=True)
rng=np.random.default_rng(3)
for k,(a,b) in CAP.items():
    if not os.path.exists(os.path.join(SRC,k+'.png')):continue
    im=np.array(Image.open(os.path.join(SRC,k+'.png')).convert('RGB')).astype(float)
    # 2) clear the old caption: per row, fit a smooth curve to the background on both sides and repaint it
    xs=np.r_[np.arange(*G['sl']),np.arange(*G['sr'])];X=np.arange(G['x0'],G['x1'])
    for y in range(G['y0'],G['y1']):
        for c in range(3):
            co=np.polyfit(xs,im[y,xs,c],2);im[y,X,c]=np.polyval(co,X)+rng.normal(0,.6,len(X))
    out=Image.fromarray(np.clip(im,0,255).astype('uint8'))
    # 3) place the new lines, centred, glyph tops where the old ones were
    for j,top in enumerate(G['tops']):
        i=lines.index((a,b)[j]) if j==0 else lines.index(b,lines.index(a)+1)
        L=Image.open('_l%d.png'%i).convert('RGBA');bb=L.getbbox();L=L.crop(bb)
        # top of the coloured glyphs (not the shadow below them)
        arr=np.array(L);col=(arr[:,:,3]>128)&(arr[:,:,0]>150);gt=int(np.argmax(col.any(1)))
        if L.width>G['maxw']:s=G['maxw']/L.width;L=L.resize((G['maxw'],round(L.height*s)),Image.LANCZOS);gt=round(gt*s)
        out.paste(L,((out.width-L.width)//2,top-gt),L)
    out.save(os.path.join(OUT,k+'.png'));print(KIND,k,'ok')
