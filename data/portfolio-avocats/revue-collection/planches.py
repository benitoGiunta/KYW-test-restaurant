"""Planches de la revue de collection avocats (heros bureau, aperçus, heros mobiles, frames de défilement)."""
import os, re, sys
from PIL import Image, ImageDraw, ImageFont

R = '/home/user/KYW-test-restaurant'
O = R + '/data/portfolio-avocats/revue-collection'
os.makedirs(O, exist_ok=True)
ids = sorted(d for d in os.listdir(R + '/gabarits') if re.match(r'avocats-d\d\d$', d))
try:
    F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 14)
except Exception:
    F = ImageFont.load_default()


def shots(i):
    js = sorted(f for f in os.listdir(f'{R}/gabarits/{i}') if re.match(r'JURY-\d\.md$', f))
    n = js[-1][5]
    return f'{R}/.shots-{i}-jury{n}'


def planche(name, files, tw, th, cols):
    rows = (len(files) + cols - 1) // cols
    g, lab = 10, 22
    W = cols * (tw + g) + g
    H = rows * (th + lab + g) + g
    im = Image.new('RGB', (W, H), (90, 90, 90))
    d = ImageDraw.Draw(im)
    for k, (label, p) in enumerate(files):
        x = g + (k % cols) * (tw + g)
        y = g + (k // cols) * (th + lab + g)
        d.text((x, y + 3), label, fill=(255, 255, 255), font=F)
        if p and os.path.exists(p):
            t = Image.open(p).convert('RGB')
            r = tw / t.width
            t = t.resize((tw, max(1, int(t.height * r))))
            t = t.crop((0, 0, tw, min(th, t.height)))
            im.paste(t, (x, y + lab))
        else:
            d.text((x, y + lab + 20), 'ABSENT', fill=(255, 80, 80), font=F)
    im.save(O + '/' + name, quality=85)
    print(name, im.size)


short = lambda i: i.split('-')[1]
planche('p-desktop.jpg', [(short(i), shots(i) + '/home/d-01-hero.png') for i in ids], 320, 200, 5)
planche('p-apercu.jpg', [(short(i), f'{R}/gabarits/{i}/apercu.png') for i in ids], 320, 200, 5)
planche('p-mobile.jpg', [(short(i), shots(i) + '/home/m-01-hero.png') for i in ids], 170, 368, 8)
for part, sl in (('a', ids[0:5]), ('b', ids[5:10]), ('c', ids[10:15])):
    fs = []
    for i in sl:
        for f in ('d-02-scroll', 'd-03-scroll', 'd-04-scroll', 'd-05-scroll'):
            fs.append((short(i) + ' ' + f[:4], shots(i) + f'/home/{f}.png'))
    planche(f'p-scroll-{part}.jpg', fs, 300, 188, 4)
