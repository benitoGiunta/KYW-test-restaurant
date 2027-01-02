# QA revue 2 : sabai-sabai / raw-skills

Build : `scripts/build-site.mjs sites/sabai-sabai-raw-skills` exit 0 (5 pages, sortie `dist/sabai-sabai/raw-skills/`).
Serveur statique : port 4504, arrêté après captures.
Captures : `.shots-sabai-sabai-raw-skills-revue2/` (crawl + nav). Journaux : `.logs/sabai-sabai-raw-skills-revue2-*.log`.

## Pages captées

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/sabai-sabai/raw-skills/` | `.shots-sabai-sabai-raw-skills-revue2/home/` | `.shots-sabai-sabai-raw-skills-revue2/home/planche.png` |
| Carte `/sabai-sabai/raw-skills/carte/` | `.shots-sabai-sabai-raw-skills-revue2/sabai-sabai-item/` | `.shots-sabai-sabai-raw-skills-revue2/sabai-sabai-item/planche.png` |
| Page 404 (URL inexistante, crawl) | `.shots-sabai-sabai-raw-skills-revue2/404/` | `.shots-sabai-sabai-raw-skills-revue2/404/planche.png` |

Le crawl a trouvé 4 pages : accueil, carte, infos (`/infos/`), et la 404. Le dossier `infos` n'a pas de capture séparée dans ce dossier.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 |
| Axe : contrastes à vérifier | 4 | 3 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 156 | 588 | 36 |
| LCP mobile (ms) | 924 | 1552 | 236 |
| FPS défilement bureau / mobile | 61 / 60 | 60 / 60 | 60 / 60 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 3 | 0 / 3 | 1 / 1 |
| Clavier : focus invisible | 1 (« OUVRIR LA CARTE ») | 0 | 0 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |

Détail des cibles trop petites en mobile :
- Accueil : `A 4x65`, `A 4x65`, `A 4x83`.
- Carte : `A 8x65`, `A 4x65`, `A 4x83`.
- 404 : « la page d'accueil » 128x20 (bureau et mobile).

Accueil : 6 cibles testées au survol ; 4 notes de méthode dans le rapport (FPS bureau sur GPU logiciel, mobile à ralentissement CPU x4).

## Audit (audit.mjs)

Résultat : **0 FAIL, 12 WARN**.

WARN :
- Accueil : phrase répétée 2 fois, « Rue Marguerite Bervoets 59, 1190 Forest » ; phrase répétée 2 fois, « Tous les jours, de 12 h à 22 h 30 ».
- Carte : 1 tiret long ou demi-cadratin dans le texte visible ; 7 phrases répétées 2 fois (entrées et plats de la carte : Pad Thai, Quatuor du Chef, Luam Mit, Popia Koong, Tom Yam Koong (L), Masaman).
- Infos : phrase répétée 2 fois, « Rue Marguerite Bervoets 59, 1190 Forest ».
- Site : pas de `robots.txt` ; pas de `sitemap`.

Poids de la page la plus lourde : carte, environ 782 Ko (718 Ko d'images, 45 polices, 7 CSS, 1 JS compressé).

Notes :
- Le script `scripts/planche.py` traite `--colonnes` et `--largeur` comme des fichiers (avertissements « ignoré 4 / 480 »). La planche est tout de même produite à 4 colonnes de 480 px (1920 px de large, 19 vignettes par page).
- La page 404 vient du crawl (URL volontairement absente) et n'est pas une page du site.
