# Usage, from the project folder: python3 tools/art/make_paint_variants.py www/art www/art/paint  (needs numpy and Pillow)
# Selective repaint: finds each building's two main colour families (walls, then roof or trim) and moves only those
# to the scheme's hues, keeping the painted shading and texture. Windows, signs, greenery and outlines stay as they are.
import sys,os,numpy as np
from PIL import Image
SCHEMES={1:('Rosewood',[(6,.85),(28,.7)]),2:('Sage',[(95,.48),(48,.4)]),3:('Harbor blue',[(208,.8),(30,.35)]),4:('Heritage',[(32,.85),(14,.9)])}
def rgb2hsv(a):
    r,g,b=a[...,0],a[...,1],a[...,2];mx=a.max(-1);mn=a.min(-1);d=mx-mn+1e-9
    h=np.where(mx==r,((g-b)/d)%6,np.where(mx==g,(b-r)/d+2,(r-g)/d+4))*60;s=np.where(mx>0,(mx-mn)/(mx+1e-9),0);return h,s,mx
def hsv2rgb(h,s,v):
    c=v*s;x=c*(1-np.abs((h/60)%2-1));m=v-c;z=np.zeros_like(h);k=(h//60).astype(int)%6
    r=np.select([k==0,k==1,k==2,k==3,k==4,k==5],[c,x,z,z,x,c]);g=np.select([k==0,k==1,k==2,k==3,k==4,k==5],[x,c,c,x,z,z]);b=np.select([k==0,k==1,k==2,k==3,k==4,k==5],[z,z,x,c,c,x])
    return np.stack([r+m,g+m,b+m],-1)
def glow(h,s,v):return (h>28)&(h<66)&(v>.78)&(s>.35)
def families(h,s,v,al):
    base=(al>0.5)&(s>.2)&(v>.18)&~glow(h,s,v);leafy=(h>70)&(h<165)&(s>.35)&(v<.75)
    gw=(s*base*((h>70)&(h<165))).sum()/max(1e-9,(s*base).sum());m=base if gw>.3 else base&~leafy # green walls count when they dominate
    hist,_=np.histogram(h[m],bins=36,range=(0,360),weights=s[m]);hist=hist+np.roll(hist,1)*.5+np.roll(hist,-1)*.5
    a=int(hist.argmax());hist2=hist.copy()
    for d in range(-3,4):hist2[(a+d)%36]=0
    b=int(hist2.argmax());return [a*10+5,b*10+5],m
def paint(src,k):
    im=Image.open(src).convert('RGBA');A=np.asarray(im).astype(float)/255;h,s,v=rgb2hsv(A[...,:3]);fam,m=families(h,s,v,A[...,3])
    H,S=h.copy(),s.copy()
    for (c,(th,ss)) in zip(fam,SCHEMES[k][1]):
        dist=np.abs(((h-c+180)%360)-180);w=np.clip((32-dist)/14,0,1)*(s>.12)*(A[...,3]>.5)*~glow(h,s,v)
        nh=(th+((h-c+180)%360-180)*.5)%360;H=np.where(w>0,(H+(((nh-H+180)%360)-180)*w)%360,H);S=S*(1-w)+np.clip(s*ss,0,1)*w
    out=A.copy();out[...,:3]=hsv2rgb(H,S,v);return Image.fromarray((np.clip(out,0,1)*255).astype('uint8'),'RGBA')
if __name__=='__main__':
    src,dst=sys.argv[1],sys.argv[2];os.makedirs(dst,exist_ok=True)
    names=sys.argv[3:] or sorted(f[4:-9] for f in os.listdir(src) if f.startswith('bld-') and f.endswith('-done.png'))
    for n in names:
        for k in SCHEMES:
            im=paint(f'{src}/bld-{n}-done.png',k);im=im.quantize(colors=255,method=Image.Quantize.FASTOCTREE,dither=Image.Dither.NONE)
            im.save(f'{dst}/bld-{n}-p{k}.png',optimize=True)
