"""Placeholder art for the seasonal part lines and their exclusive decorations (R9).

Each item borrows a sprite from an existing line, gets a light seasonal wash and a round seasonal emblem
in its top-right corner, so the line reads as its own thing in the yard. These are stand-ins until an
artist paints the real ones: the file names are final, so new art can simply replace these files.

Run from the repository root: python3 tools/art/make_event_art.py
Writes www/art/ev<event>-<1..8>.png, www/art/gen-ev<event>.png and www/art/deco-<key>.png.
"""
import math
from PIL import Image, ImageDraw

A = 'www/art/'
OUTLINE = (58, 40, 28, 255)

EVENTS = {
    'blossom': dict(wash=(244, 170, 196), disc=(241, 169, 191), mark='flower', gen='gen-seed',
                    src=['seed-2', 'seed-3', 'seed-4', 'cloth-4', 'seed-5', 'cloth-5', 'seed-7', 'seed-8'],
                    deco=('blossom-cart', 'deco-flower-cart')),
    'regatta': dict(wash=(90, 167, 199), disc=(31, 122, 128), mark='pennant', gen='gen-river',
                    src=['river-1', 'cloth-1', 'river-3', 'river-4', 'cloth-5', 'river-6', 'river-7', 'river-8'],
                    deco=('regatta-mast', 'deco-flagpole')),
    'harvest': dict(wash=(227, 163, 58), disc=(217, 119, 43), mark='wheat', gen='gen-bake',
                    src=['bake-1', 'farm-4', 'bake-4', 'farm-5', 'bake-5', 'farm-6', 'bake-7', 'bake-8'],
                    deco=('harvest-wagon', 'deco-wagon')),
    'lights': dict(wash=(170, 205, 235), disc=(192, 57, 43), mark='snow', gen='gen-lamp',
                   src=['lamp-1', 'lamp-3', 'cloth-4', 'lamp-4', 'lamp-5', 'cloth-5', 'seed-6', 'lamp-8'],
                   deco=('frost-fountain', 'deco-fountain')),
}


def wash(im, col, a):
    """Blend a colour into the opaque pixels only, keeping the outline dark."""
    im = im.convert('RGBA')
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, al = px[x, y]
            if al == 0:
                continue
            lum = (r + g + b) / 3
            k = a * min(1, lum / 110)  # dark outline pixels stay dark
            px[x, y] = (int(r + (col[0] - r) * k), int(g + (col[1] - g) * k), int(b + (col[2] - b) * k), al)
    return im


def emblem(d, cx, cy, r, mark, disc):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=disc + (255,), outline=OUTLINE, width=max(2, r // 6))
    w = (255, 250, 236, 255)
    s = r * 0.62
    lw = max(2, r // 7)
    if mark == 'snow':
        for k in range(3):
            t = k * math.pi / 3
            dx, dy = s * math.cos(t), s * math.sin(t)
            d.line([cx - dx, cy - dy, cx + dx, cy + dy], fill=w, width=lw)
        d.ellipse([cx - lw, cy - lw, cx + lw, cy + lw], fill=w)
    elif mark == 'flower':
        pr = r * 0.26
        for k in range(5):
            t = k * 2 * math.pi / 5 - math.pi / 2
            px, py = cx + r * 0.36 * math.cos(t), cy + r * 0.36 * math.sin(t)
            d.ellipse([px - pr, py - pr, px + pr, py + pr], fill=w)
        d.ellipse([cx - pr * .8, cy - pr * .8, cx + pr * .8, cy + pr * .8], fill=(242, 193, 78, 255))
    elif mark == 'pennant':
        d.line([cx - s * .7, cy - s, cx - s * .7, cy + s], fill=w, width=lw)
        d.polygon([(cx - s * .6, cy - s), (cx + s, cy - s * .55), (cx - s * .6, cy - s * .1)], fill=(242, 193, 78, 255))
    elif mark == 'wheat':
        d.line([cx, cy + s, cx, cy - s * .6], fill=w, width=lw)
        for k in range(3):
            y = cy - s * .5 + k * s * .45
            for sgn in (-1, 1):
                d.ellipse([cx + sgn * s * .38 - s * .2, y - s * .14, cx + sgn * s * .38 + s * .2, y + s * .14], fill=w)


def badge(im, mark, disc, frac=0.22):
    im = im.copy()
    d = ImageDraw.Draw(im)
    r = int(im.width * frac / 2 + .5)
    emblem(d, im.width - r - 4, r + 4, r, mark, disc)
    return im


for ev, E in EVENTS.items():
    for k, src in enumerate(E['src']):
        im = wash(Image.open(A + src + '.png'), E['wash'], .32)
        badge(im, E['mark'], E['disc']).save(A + 'ev%s-%d.png' % (ev, k + 1), optimize=True)
    g = wash(Image.open(A + E['gen'] + '.png'), E['wash'], .4)
    badge(g, E['mark'], E['disc'], .3).save(A + 'gen-ev%s.png' % ev, optimize=True)
    key, dsrc = E['deco']
    di = wash(Image.open(A + dsrc + '.png'), E['wash'], .38)
    badge(di, E['mark'], E['disc'], .2).save(A + 'deco-%s.png' % key, optimize=True)
    print(ev, 'done')
