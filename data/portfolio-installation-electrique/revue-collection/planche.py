#!/usr/bin/env python3
"""Planche contact : ie-revue-planche.py <sortie.png> <cols> <largeur_vignette> <hauteur_max> label=chemin ..."""
import sys
from PIL import Image, ImageDraw, ImageFont

out, cols, tw, hmax = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
items = [a.split('=', 1) for a in sys.argv[5:]]
thumbs = []
for label, path in items:
    try:
        im = Image.open(path).convert('RGB')
    except Exception as e:
        im = Image.new('RGB', (tw, tw // 2), (255, 0, 255))
    r = tw / im.width
    im = im.resize((tw, max(1, int(im.height * r))))
    if im.height > hmax:
        im = im.crop((0, 0, tw, hmax))
    thumbs.append((label, im))
lab = 28
rows = (len(thumbs) + cols - 1) // cols
cellh = max(t.height for _, t in thumbs) + lab
W = cols * (tw + 10) + 10
H = rows * (cellh + 10) + 10
sheet = Image.new('RGB', (W, H), (128, 128, 128))
d = ImageDraw.Draw(sheet)
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 20)
except Exception:
    font = ImageFont.load_default()
for i, (label, t) in enumerate(thumbs):
    x = 10 + (i % cols) * (tw + 10)
    y = 10 + (i // cols) * (cellh + 10)
    d.rectangle([x, y, x + tw, y + lab], fill=(0, 0, 0))
    d.text((x + 6, y + 3), label, fill=(255, 255, 0), font=font)
    sheet.paste(t, (x, y + lab))
sheet.save(out)
print(out, sheet.size)
