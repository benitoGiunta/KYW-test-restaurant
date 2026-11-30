# QA build : cote-meuse · portfolio (passe build, phase test)

Build : `scripts/build-site.mjs sites/cote-meuse-portfolio` → exit 0, 8 pages (dist/cote-meuse/portfolio/).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501` (arrêté après usage).
Captures : `.shots-cote-meuse-portfolio-build/` (dossiers `home`, `404`, `cote-meuse-item`, 103 PNG). Journal : `.logs/cote-meuse-portfolio-build-shoot.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/cote-meuse/portfolio/` | `.shots-cote-meuse-portfolio-build/home/` | `.shots-cote-meuse-portfolio-build/home/planche.png` |
| Fiche `/carte/` (item) | `.shots-cote-meuse-portfolio-build/cote-meuse-item/` | `.shots-cote-meuse-portfolio-build/cote-meuse-item/planche.png` |
| 404 | `.shots-cote-meuse-portfolio-build/404/` | `.shots-cote-meuse-portfolio-build/404/planche.png` |

Écart : le crawl de `shoot.mjs --crawl` n'a capturé que 3 pages, alors que l'audit en a parcouru 7 (accueil, `/bateau/`, `/carte/`, `/groupes/`, `/histoire/`, `/reservation/`, `/terrasse/`). Les pages `bateau`, `carte`, `groupes`, `histoire`, `reservation`, `terrasse` n'ont pas de dossier de captures.
Planches : `planche.py` a été lancé avec `--colonnes 4 --largeur 480` ; ces options ne sont pas reconnues (lues comme des fichiers, « ignoré ») et la planche a été produite avec les réglages par défaut (1920 × 5280, 19 vignettes). Un second essai avec les options placées avant les fichiers a échoué (`unknown file extension`) ; les planches de la première passe sont celles conservées.

## Chiffres (report.json)

| Mesure | home | 404 | cote-meuse-item (/carte/) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 0 |
| axe à vérifier (contrastNeedsReview) | 30 | 0 | 0 |
| CLS desktop | 0,121 | 0 | 0,002 |
| LCP desktop (ms) | 2444 (élément `span.nom__w`) | 36 | 60 |
| CLS mobile | 0,012 | 0 | 0 |
| LCP mobile (ms) | 1064 (élément `span.nom__w`) | 228 | 920 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 1 / 1 | 0 / 0 |
| Éléments GL cachés (desktop) | 0 | 0 | 0 |
| Texte caché en mouvement réduit | 0 (mouvement : non) | 0 | 0 |
| FPS scroll desktop (floor, GPU logiciel) / mobile | 60 / 60 | 60 / 61 | 60 / 60 |
| Clavier : saut « aller au contenu » premier | non (valeur `skipLinkFirst` = false ; le premier arrêt est le lien « Aller au contenu ») | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol (cibles mesurées) | 4 à 5 cibles (ex. « Réserver » : transform) | voir report | voir report |

## Audit (`audit.mjs`)

- 7 pages parcourues.
- Résultat : **0 FAIL, 3 WARN**.
- WARN :
  1. `/cote-meuse/portfolio/histoire/` : phrase répétée 2 fois : « Paris Match Belgique, 31 juillet 2024 ».
  2. `site` : pas de `robots.txt`.
  3. `site` : pas de `sitemap`.
- Poids de la page la plus lourde : `/cote-meuse/portfolio/terrasse/`, ~1030 Ko (images 971 ; 41 polices ; 7 JS et 6 CSS compressés).

## Lignes FAIL

Aucune au niveau de l'audit. Au niveau axe, la page 404 présente une violation sérieuse de contraste (footer, `kyw-footer__note`).
