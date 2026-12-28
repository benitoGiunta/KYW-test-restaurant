# Lavis haute définition : la silhouette et les tons du lavis du logo (lavis-source.webp, 485x159),
# refaits à 2425 px avec bords en poils de pinceau et grain de papier synthétisés (REVUE-1, finding 2).
import numpy as np
from PIL import Image
from pathlib import Path
ici = Path(__file__).parent
rng = np.random.default_rng(22)
W, H = 2425, 795
src = Image.open(ici / 'lavis-source.webp').convert('RGBa').resize((W, H), Image.BICUBIC)
src = np.asarray(src, np.float32)

def bruit(cw, ch):
    """Bruit lisse dans [-1, 1], cellules de cw x ch pixels (cw grand = stries horizontales)."""
    g = rng.uniform(0, 255, (H // ch + 2, W // cw + 2)).astype(np.uint8)
    return np.asarray(Image.fromarray(g).resize((W, H), Image.BICUBIC), np.float32) / 127.5 - 1

# Déformation : les bords flous de l'agrandissement deviennent des poils.
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
x = np.clip(xx + 22 * bruit(70, 3) + 5 * bruit(5, 5), 0, W - 1).astype(int)
y = np.clip(yy + 4 * bruit(90, 4) + 3 * bruit(5, 5), 0, H - 1).astype(int)
p = src[y, x]
a = p[..., 3] / 255
rgb = np.where(a[..., None] > .004, p[..., :3] / np.maximum(a[..., None], .004), 0)

poils = .6 * bruit(160, 3) + .4 * bruit(45, 2)
grain = .6 * bruit(3, 3) + .4 * bruit(2, 2)
bord = 4 * a * (1 - a)                         # 1 au milieu du dégradé, 0 dans l'aplat et le vide
a = a + bord * (.30 * poils + .16 * grain)
a = np.clip(.5 + (a - .5) * (1 + .7 * bord), 0, 1)
a = np.where(a > .97, 1, a)
rgb = np.clip(rgb * (1 + .045 * poils + .045 * grain)[..., None], 0, 255)
out = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8), 'RGBA')
pub = ici.parent / 'public'
out.save(pub / 'lavis.webp', quality=68, alpha_quality=80, method=6)
out.resize((1400, round(1400 * H / W)), Image.LANCZOS).save(pub / 'lavis-m.webp', quality=68, alpha_quality=80, method=6)
