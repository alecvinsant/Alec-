#!/usr/bin/env python3
"""Puts a plain game capture (from tools/capture-screens.js) into the phone of an existing store slide,
keeping that slide's background and frame. Then run tools/recaption-screenshots.py for the caption.
  python3 tools/swap-screen.py BASE_SLIDE.png CAPTURE.png OUT.png as|gp
The 9th App Store slide was made from 4-story.png's frame:
  python3 tools/swap-screen.py store-assets/app-store-screenshots/4-story.png store-assets/screenshots/9-winter-lights.png /tmp/9.png as"""
import sys
from PIL import Image,ImageFilter
BASE,CAP,OUT,KIND=sys.argv[1:5]
# the phone screen, measured on the store slides; the corner shape is read from slide 1, whose corners show light sky
x0,x1,y0,y1,REF={'as':(120,1169,380,2717,'store-assets/app-store-screenshots/1-merge-yard.png'),
                 'gp':(179,899,261,1865,'store-assets/google-play-screenshots/1-merge-yard.png')}[KIND]
W,H=x1-x0+1,y1-y0+1
px=Image.open(REF).convert('RGB').load();mask=Image.new('L',(W,H),0);m=mask.load()
for y in range(H):
    inset=next((x-x0 for x in range(x0-2,x0+120) if sum(px[x,y0+y])>560),None)
    if inset is None:continue
    for x in range(max(0,inset),W-max(0,inset)):m[x,y]=255
base=Image.open(BASE).convert('RGB')
base.paste(Image.open(CAP).convert('RGB').resize((W,H),Image.LANCZOS),(x0,y0),mask.filter(ImageFilter.GaussianBlur(.7)))
base.save(OUT);print('saved',OUT)
