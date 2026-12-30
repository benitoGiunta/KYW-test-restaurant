# QA build : oh-la-vache / raw-skills

Build : `sites/oh-la-vache-raw-skills` → `dist/oh-la-vache/raw-skills/` (exit 0, 5 pages construites).
Serveur local : `dist/` sur port 4504, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-oh-la-vache-raw-skills-build/`

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/oh-la-vache/raw-skills/` | `.shots-oh-la-vache-raw-skills-build/home/` | `.shots-oh-la-vache-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `.shots-oh-la-vache-raw-skills-build/oh-la-vache-item/` | `.shots-oh-la-vache-raw-skills-build/oh-la-vache-item/planche.png` |
| Page 404 | `.shots-oh-la-vache-raw-skills-build/404/` | `.shots-oh-la-vache-raw-skills-build/404/planche.png` |

Note : `scripts/planche.py` a traité `4` et `480` (valeurs de `--colonnes` et `--largeur`) comme des images et les a ignorées (message « ignoré »). Les planches sont tout de même produites en 4 colonnes × 480 px (1920 px de large, 19 images chacune).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 108 ms (img) | 132 ms (img) | 44 ms (p) |
| LCP mobile | 1584 ms (img) | 3600 ms (img) | 228 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier (entrées du rapport) | 5 | 5 | 5 |

Détails :
- 404, color-contrast : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Cible petite (404, desktop et mobile) : « la page d'accueil » 128×20 px.
- Page la plus lourde (audit) : `/oh-la-vache/raw-skills/maison/`, ~855 KB.

## Audit (audit.mjs)

- Pages explorées : 4 (accueil, carte, maison, infos).
- FAIL : 0.
- WARN : 6.
  - Tirets cadratins ou demi-cadratins dans le texte visible : accueil 2, carte 2, maison 2, infos 9.
  - `site` : pas de robots.txt.
  - `site` : pas de sitemap.
