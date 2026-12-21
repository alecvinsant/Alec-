"""R5 pilot, follow-up to p2_branch.py: the borrowed Silver Lake sprites keep their tint in the reveal,
the restored banner and the restore effect, not only on the street."""
import sys
P = 'www/index.html'
s = open(P).read()


def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n:
        sys.exit('expected %d of %r, found %d' % (n, old[:80], c))
    s = s.replace(old, new)


rep("el.querySelector('.rv-art').classList.remove('car');", "el.querySelector('.rv-art').classList.remove('car');el.querySelector('.rv-art').classList.toggle('br',bi>=TOWN);")
rep("b.innerHTML='<img src=\"art/bld-'+CODE[bi]+'-done.png\" alt=\"\">", "b.innerHTML='<img'+(bi>=TOWN?' class=\"br\"':'')+' src=\"art/bld-'+CODE[bi]+'-done.png\" alt=\"\">")
rep("el.innerHTML=(full?'<image href=\"art/bld-'+CODE[bi]+'-ruin.png\"", "el.innerHTML=(full?'<image'+(bi>=TOWN?' class=\"br\"':'')+' href=\"art/bld-'+CODE[bi]+'-ruin.png\"")
rep(".bimg.br{filter:", ".rv-art.br img,img.br,image.br,.bimg.br{filter:")
open(P, 'w').write(s)
print('branch art tint applied')
