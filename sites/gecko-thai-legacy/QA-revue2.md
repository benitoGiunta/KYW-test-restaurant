# QA revue 2 : captures (gecko-thai, legacy)

Build : `scripts/q.sh gecko-thai-legacy-revue2-build`, exit 0, `dist/gecko-thai/legacy/`, 9 pages.
Serveur local : `dist/` sur http://127.0.0.1:4503/gecko-thai/legacy/ (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav`, exit 0, 3 dossiers de pages. Audit : exit 0.

## Pages et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/gecko-thai/legacy/`) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/home/planche.png` |
| Gecko Namur (`/gecko-thai/legacy/namur/`) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/gecko-thai-item/planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/404/planche.png` |

Index de la session : `/home/user/KYW-test-restaurant/.shots-gecko-thai-legacy-revue2/summary.json`.
Les planches ont 4 colonnes de 480 px (1920 px de large, 19 vignettes chacune). Les avertissements « ignoré 4 / ignoré 480 » de `planche.py` viennent du parsage des options : la mise en page reste correcte.

## Chiffres (report.json, un par dossier)

| Mesure | Accueil | Namur | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (serious) |
| LCP desktop (ms) | 88 | 72 | 44 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, 4G lente, CPU x4) | 1048 | 1000 | 220 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles < 24 px (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement desktop / mobile | 60 / 61 | 61 / 61 | 61 / 60 |
| Arrêts clavier | 12 | 12 | 3 |
| Focus invisible / sans focus visible | 0 / 0 | 1 / 0 | 0 / 0 |
| Survol sans changement | 3 | 2 | 2 |
| Texte caché / mouvement sous réduction | 0 / non | 0 / non | 0 / non |

Détails :
- Accueil : 1 H1, titre « Gecko Thai Kitchen, cuisine thaïlandaise à emporter, Namur et Grez-Doiceau ». Vignettes de survol : 5 cibles, 1 avec transformation (« Grez-Doiceau Chaussée de Wavre 331 »).
- Namur : `colorOnly` = 3 (éléments distinguables seulement par la couleur). Focus invisible = 1.
- 404 : violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1). Cible trop petite : « la page d'accueil » 128 x 20 px (desktop et mobile).
- Sur les trois pages, l'option `skipLinkFirst` est à false.

## Audit (`audit.mjs`, racine du site, 8 pages explorées)

- FAIL : 0
- WARN : 16
  - Titre de `/gecko-thai/legacy/` : 74 caractères (limite 70).
  - Phrases répétées (7 avertissements) : horaires « 11:30 à 14:30 17:30 à 21:30 » et « 11:00 à 14:00 17:00 à 21:30 » (accueil, namur, grez-doiceau, galerie, carte-namur) ; prix « Namur cornet dès 8,50 € Grez-Doiceau boîte dès 14,50 € » (accueil, 2x).
  - Cartes : répétitions de prix dans `carte-namur` (3 avertissements dont 15x et 5x) et `carte-grez-doiceau` (3 avertissements dont 16x).
  - Site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde : `/gecko-thai/legacy/galerie/`, environ 715 Ko (670 images, 34 polices).

## Limites de la mesure

- Les FPS desktop sont ceux d'un rendu logiciel headless : valeur plancher seulement.
- Les captures ne couvrent que 3 pages (accueil, Namur, 404). L'audit a exploré 8 pages (dont carte-namur, carte-grez-doiceau, galerie, contact, traiteur) : leurs chiffres ne sont pas dans ce dossier.
- Aucun fichier source modifié, aucun commit.
