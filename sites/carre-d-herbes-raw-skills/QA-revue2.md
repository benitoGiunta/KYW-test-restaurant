# QA revue 2 : carre-d-herbes / raw-skills

Build : `scripts/q.sh carre-d-herbes-raw-skills-revue2-build` (exit 0, 5 pages construites, `dist/carre-d-herbes/raw-skills/`).
Serveur local : port 4504, arrêté après les captures.

## Captures et planches par page

Captures : `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue2/<page>/` (report.json dans chaque dossier).
Le crawl de capture a produit 3 pages (home, carte, 404) ; les pages `/maison/` et `/infos/` ne sont pas capturées, mais l'audit les a parcourues.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/carre-d-herbes/raw-skills/` | `.shots-carre-d-herbes-raw-skills-revue2/home/` (39 fichiers) | `.shots-carre-d-herbes-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` | `.shots-carre-d-herbes-raw-skills-revue2/carre-d-herbes-item/` (39 fichiers) | `.shots-carre-d-herbes-raw-skills-revue2/carre-d-herbes-item/planche.png` |
| 404 | `.shots-carre-d-herbes-raw-skills-revue2/404/` (27 fichiers) | `.shots-carre-d-herbes-raw-skills-revue2/404/planche.png` |

Note : `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (il les lit comme des fichiers) ; les planches sont sorties en 1920 x 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| axe : contrastes à revoir | 1 | 1 | 0 |
| LCP desktop (ms) | 108 | 76 | 28 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1180 | 1184 | 224 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 60 | 60 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Détail des entrées relevées :
- 404, color-contrast : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- 404, cible trop petite : « la page d'accueil » 128 x 20 px (desktop et mobile).
- Accueil et carte, contraste à revoir (1 nœud chacun) : non détaillé ici, voir `a11y.contrastNeedsReview` dans les report.json.
- Les report.json indiquent que le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure réelle).

## Audit (`audit.mjs`)

Sortie : **0 FAIL, 7 WARN**, 4 pages parcourues, page la plus lourde `/carre-d-herbes/raw-skills/maison/` (~1530 KB).

WARN :
1. `/infos/` : 14 tirets cadratins ou demi-cadratins (em/en dash) dans le texte visible.
2. `/infos/` : phrase répétée 4 fois, « Midi : 12 h – 16 h ».
3. `/infos/` : phrase répétée 3 fois, « Soir : 19 h – minuit ».
4. site : pas de `robots.txt`.
5. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`).
6. `/maison/` : image 635 KB (`05-parc-potager`), format AVIF/WebP plus léger possible.
7. `/infos/` : image 602 KB (`07-terrasse-table`), format AVIF/WebP plus léger possible.

## Fichiers

Aucun fichier source modifié, aucun commit. Seul ce fichier est ajouté.
