# QA build : don-dino / raw-skills

Build : `scripts/q.sh don-dino-raw-skills-build-build node scripts/build-site.mjs sites/don-dino-raw-skills` : exit 0, sortie `dist/don-dino/raw-skills/`.
Serveur : `serve.mjs dist --port 4504` (arrêté après les captures).

## Captures et planches

Les dossiers ont été produits par `shoot.mjs --crawl --nav` (3 dossiers, « 3 pages shot »). Les pages `maison` et `infos`, relevées par l'audit, n'ont pas de dossier de captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/don-dino/raw-skills/` | `.shots-don-dino-raw-skills-build/home/` | `.shots-don-dino-raw-skills-build/home/planche.png` |
| Carte `/don-dino/raw-skills/carte/` | `.shots-don-dino-raw-skills-build/don-dino-item/` | `.shots-don-dino-raw-skills-build/don-dino-item/planche.png` |
| 404 (page inexistante, test du shoot) | `.shots-don-dino-raw-skills-build/404/` | `.shots-don-dino-raw-skills-build/404/planche.png` |

Chaque dossier contient `d-*.png` (bureau), `m-*.png` (mobile), `h-*-rest/hover.png` (survol) et `report.json`. Les planches ont été faites avec les valeurs par défaut de `planche.py` (3 colonnes, 640 px) : les options `--colonnes` et `--largeur` sont lues comme des fichiers par le script et ignorées.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | LCP bureau | LCP mobile | CLS bureau / mobile | Débordement horizontal | Éléments hors écran (offenders) | Cibles tactiles < 24 px | Texte caché (reduced) |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (10 contrastes à vérifier) | 84 ms | 968 ms | 0 / 0 | non | 0 | 5 | 0 |
| Carte | 0 | 0 | 0 (1 contraste à vérifier) | 72 ms | 1548 ms | 0 / 0 | non | 0 | 4 | 0 |
| 404 | 0 | 0 | 1 (`color-contrast` x2) | 32 ms | 240 ms | 0 / 0 | non | 0 | 1 | 0 |

FPS défilement (bureau / mobile) : accueil 61 / 61, carte 60 / 60, 404 61 / 60. Les FPS bureau tournent sur GPU logiciel headless.

Clavier (`keyboard`) : aucun focus invisible, aucun focus sans indicateur visuel, aucun piège de focus sur les 3 pages. Lien d'évitement (`skipLinkFirst`) : faux sur les 3 pages (le premier arrêt est « Aller au contenu » sur accueil et carte ; la 404 n'a que « la page d'accueil » puis « Réalisé par »).

Survol (`hover`) :
- Accueil : 7 cibles testées, 0 sans changement ; 2 cibles ne changent que la couleur (« Voir la carte », « Les 115 plats de la carte »).
- Carte : 7 cibles testées, 0 sans changement, 0 couleur seule.
- 404 : 2 cibles sans changement au survol (« la page d'accueil », « Réalisé par »).

Mouvement réduit (`reduced`) : texte caché 0 et mouvement arrêté sur les 3 pages.

Contrastes relevés par axe, 404 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/don-dino/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/don-dino/raw-skills/carte/` : 2 tirets em/en.
- WARN `/don-dino/raw-skills/maison/` : 2 tirets em/en.
- WARN `/don-dino/raw-skills/infos/` : 16 tirets em/en.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Le journal de l'audit indique 4 pages explorées (accueil, carte, maison, infos) ; poids de la page la plus lourde : carte, environ 545 Ko, 484 Ko d'images.
