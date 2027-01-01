# QA revue 1 — dolce-vita-wepion / raw-skills

Build : `scripts/q.sh dolce-vita-wepion-raw-skills-revue1-build` → exit 0, 5 pages construites, `dist/dolce-vita-wepion/raw-skills/`.
Serveur : `dist` sur port 4504 (arrêté après capture). Captures : `shoot.mjs --crawl --nav`, 3 pages (crawl de 4 URL, dont une page 404 sondée).
Audit : `audit.mjs` → 0 FAIL, 4 WARN.

## Planches (captures par page)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/dolce-vita-wepion/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/dolce-vita-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/dolce-vita-wepion-item/planche.png` |
| Page 404 (sonde du crawl) | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue1/404/planche.png` |

Note : `scripts/planche.py` a lu `--colonnes 4 --largeur 480` comme fichiers (avertissements « ignoré ») ; les planches sont produites en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| axe contrastNeedsReview | 31 | 37 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 | 100 | 32 |
| LCP mobile (ms, throttlé) | 1060 | 1340 | 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (desktop) | 8 | non relevé | non relevé |
| Clavier : focus invisible | 0 | 1 (`input`) | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : piège de focus | non | non | non |
| Mouvement (reduced motion) : texte caché / animation | 0 / non | 0 / non | 0 / non |
| FPS de défilement mobile | 60 | 61 | 61 |

Notes fournies par l'outil : les FPS desktop sont mesurés sur GPU logiciel (plancher, pas une mesure réelle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- FAIL : aucun.
- WARN (4) :
  - `/dolce-vita-wepion/raw-skills/infos/` — phrase répétée 2x : « Chaussée de Dinant 1080 5100 Wépion (Namur) ».
  - `/dolce-vita-wepion/raw-skills/infos/` — phrase répétée 2x : « Instagram (nouvel onglet) Facebook (nouvel onglet) ».
  - site — pas de `robots.txt`.
  - site — pas de `sitemap` (l'audit ne voit pas le `sitemap-index.xml` créé par le build dans `dist/`).

## Lignes FAIL

Aucune.
