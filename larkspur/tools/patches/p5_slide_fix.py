"""Fix: changing street left the slide class on the street, and while it stayed, Chromium collapsed the street's
box to 1px: the town strip went blank and the street name sat over the order cards until a reload. It shows in
the original store preview video at 22-26 s. The class now comes off when the slide ends (or after 0.5 s).
Run from the repository root: python3 tools/patches/p5_slide_fix.py
"""
import sys
P = 'www/index.html'
s = open(P).read()
old = "function slideTown(d){sfx('swish');if(RM)return;const t=document.querySelector('#townScroll .tw');if(!t)return;t.classList.remove('sl','sr');void t.offsetWidth;t.classList.add(d<0?'sl':'sr')}"
new = ("function slideTown(d){sfx('swish');if(RM)return;const t=document.querySelector('#townScroll .tw');if(!t)return;t.classList.remove('sl','sr');void t.offsetWidth;t.classList.add(d<0?'sl':'sr');"
       "const off=()=>t.classList.remove('sl','sr');t.addEventListener('animationend',off,{once:true});clearTimeout(t._sl);t._sl=setTimeout(off,500)} /* a left-over slide class collapsed the strip */")
if s.count(old) != 1:
    sys.exit('slideTown not found')
open(P, 'w').write(s.replace(old, new))
print('slide fix applied')
