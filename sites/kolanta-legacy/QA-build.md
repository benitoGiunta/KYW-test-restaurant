# QA build : kolanta-legacy (passe build, phase test)

Serveur : `dist/` servi sur http://127.0.0.1:4503/kolanta/legacy/ (arrêté après la passe).
Build : `scripts/build-site.mjs sites/kolanta-legacy` exit 0, 5 pages construites (index, menu, galerie, contact, 404).

## Captures et planches

Les captures ont été faites par `shoot.mjs --crawl --nav` : 3 dossiers de page seulement (voir « Écarts »).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/kolanta/legacy/` | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/home/planche.png |
| Carte `/kolanta/legacy/menu/` | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/kolanta-item/ | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/kolanta-item/planche.png |
| 404 (URL inexistante) | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-kolanta-legacy-build/404/planche.png |

Chaque dossier contient 13 captures desktop (`d-*`) et 6 mobile (`m-*`), plus `h-*` (hover), `k-*` (focus clavier), `r-*` (réduction de mouvement) et `report.json`. Chaque planche regroupe les 19 captures `d-*` et `m-*`.

## Chiffres (report.json)

| Mesure | Accueil | Carte (menu) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| LCP desktop (ms) | 536 | 844 | 40 |
| CLS desktop | 0,001 | 0,003 | 0 |
| LCP mobile (ms, 4x CPU, 4G lent) | 1504 | 776 | 228 |
| CLS mobile | 0,001 | 0,025 | 0 |
| FPS scroll mobile | 60 | 60 | 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop / mobile (px) | 5049 / 5520 | 5252 / 9086 | 900 / 844 |
| Cibles tactiles < 24 px desktop / mobile | 5 / 1 | 6 / 1 | 1 / 1 |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Cibles au survol / sans changement | 7 / 2 | 6 / 1 | 2 / 2 |
| Mouvement au repos | non | non | non |

Détail utile :
- 404 : violation color-contrast sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- Accueil : 4 contrastes à vérifier manuellement (contrastNeedsReview), 0 violation automatique.
- Carte : LCP mobile sur `li`, CLS mobile 0,025.
- Notes du rapport : les FPS desktop sont ceux d'un rendu logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

0 FAIL, 19 WARN, 4 pages crawlées (accueil, carte, galerie, contact).

WARN :
- Accueil : phrase répétée 2 fois « Derrière le centre médical, en face du club nautique, côté Meuse. »
- Carte, galerie, contact : `og:image` absent.
- Carte, galerie, contact : `twitter:card` absent.
- Galerie : niveaux de titre sautent de h1 à h3.
- Contact : niveaux de titre sautent de h1 à h3.
- Contact : même phrase répétée 2 fois que sur l'accueil.
- Site : pas de `robots.txt`, pas de `sitemap`.
- Les 4 pages : police `.ttf` livrée (format woff2 recommandé), même fichier `ieVq2YZ…Ncs2Za4Q.ttf`.

Poids : page la plus lourde `/kolanta/legacy/galerie/`, environ 1683 Ko (images 1569 Ko, polices 103 Ko).

## Écarts constatés

- Captures : `shoot.mjs --crawl` a produit 3 dossiers (accueil, carte, 404). Les pages galerie et contact, crawlées par l'audit, n'ont pas de dossier de captures ; aucune planche pour elles.
- Résumé `summary.json` : accueil, carte et 404 seulement.
- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont bien prises en compte, mais le script affiche des lignes « ignoré 4 » et « ignoré 480 » (valeurs d'options traitées comme fichiers). Sans effet sur la planche produite.

## Non modifié

Aucun fichier source modifié, aucun commit. Seul ce fichier QA-build.md a été créé.
