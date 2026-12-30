# QA build : royal-snail / raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/royal-snail-raw-skills` : exit 0, 5 pages, dist/royal-snail/raw-skills/.
Serveur local : port 4504 (arrêté après captures). Journaux : `.logs/royal-snail-raw-skills-build-*.log`.

## Captures et planches

Le shoot a couvert 3 dossiers (sous `.shots-royal-snail-raw-skills-build/`) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/royal-snail/raw-skills/` | `.shots-royal-snail-raw-skills-build/home/` | `.shots-royal-snail-raw-skills-build/home/planche.png` |
| Carte `/carte/` (dossier `royal-snail-item`) | `.shots-royal-snail-raw-skills-build/royal-snail-item/` | `.shots-royal-snail-raw-skills-build/royal-snail-item/planche.png` |
| 404 | `.shots-royal-snail-raw-skills-build/404/` | `.shots-royal-snail-raw-skills-build/404/planche.png` |

Remarque : `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (lues comme fichiers) ; les planches sont en largeur 1920 px, 19 images chacune, 5280 px de haut.
Remarque : l'audit a parcouru 4 URL (accueil, `/carte/`, `/la-table/`, `/infos/`) ; le shoot n'a pas couvert `/la-table/` ni `/infos/`.

## Chiffres (report.json / summary.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | aucune relevée (champ absent) | idem | idem |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast` x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 104 (img) | 64 (img) | 44 (p) |
| LCP mobile throttlé (ms) | 848 (img) | 896 (img) | 244 (p) |
| FPS scroll desktop / mobile | 59 / 60 | 61 / 61 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 1 (téléphone en pied, 118x20) | 1 (idem) | 1 (lien accueil, 128x20) |
| Éléments cachés gardés (glHidden) | 0 | 0 | 0 |
| Mouvement réduit (movingReduced) | false | false | false |
| Texte caché réduit | 0 | 0 | 0 |
| Contraste seul porteur d'info (colorOnly) | 1 | 1 | 0 |
| Hover sans changement (noHoverChange) | 0 | 0 | 2 |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : pièges (stuck) | false | — | — |

Clavier (accueil) : 12 arrêts de tabulation ; le premier est « Aller au contenu ».

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - `/royal-snail/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/carte/` : 2 tirets em/en
  - `/la-table/` : 2 tirets em/en
  - `/infos/` : 11 tirets em/en
  - `/infos/` : phrase répétée 2 fois « Instagram (nouvel onglet) Facebook (nouvel onglet) »
  - site : pas de robots.txt
  - site : pas de sitemap

Page la plus lourde selon l'audit : `/infos/`, environ 459 Ko.

## Journaux

- Build : `.logs/royal-snail-raw-skills-build-build.log`
- Captures : `.logs/royal-snail-raw-skills-build-shoot.log`
- Audit : `.logs/royal-snail-raw-skills-build-audit.log`
