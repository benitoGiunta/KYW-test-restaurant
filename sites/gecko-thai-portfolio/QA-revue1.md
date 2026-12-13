# QA revue 1 : gecko-thai, variante portfolio

Faits seulement (captures, mesures, audit). Aucun fichier source modifié, aucun commit.
Serveur local : `dist/` servi sur http://127.0.0.1:4501/gecko-thai/portfolio/ (arrêté après les captures).

## Build

- `node scripts/build-site.mjs sites/gecko-thai-portfolio` : exit 0, 6 pages, sitemap créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/gecko-thai-portfolio-revue1-build.log`

## Pages capturées

| Page | Dossier des captures | Planche |
|---|---|---|
| Accueil `/gecko-thai/portfolio/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/home/planche.png` |
| Carte `/gecko-thai/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/gecko-thai-item/planche.png` |
| 404 (page de repli) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-revue1/404/planche.png` |

Rapports : `report.json` dans chaque dossier. Audit : `/home/user/KYW-test-restaurant/.logs/gecko-thai-portfolio-revue1-audit.log`.
Note : le script `planche.py` affiche « ignoré 4 » et « ignoré 480 » (les valeurs de `--colonnes`/`--largeur` sont lues comme fichiers). Sans effet : les planches font bien 4 colonnes de 480 px (1920 px de large).

## Mesures par page (desktop / mobile ralenti)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (serious : color-contrast, 8 nœuds) | 0 | 1 (serious : color-contrast, 2 nœuds) |
| Contraste « à vérifier » axe | 45 | 6 | 0 |
| CLS desktop / mobile | 0,02 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 56 / 1068 (`p.hero__baseline`) | 72 / 984 (`p.lead`) | 40 / 220 (`p`) |
| Chargement load desktop / mobile (ms) | 107 / 2203 | 102 / 1978 | 23 / 404 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (stuck) | non | non | non |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Survol : éléments couverts | 1 (« Commander ») | 0 | 0 |

Détail des violations axe :
- Accueil : `figcaption > .galerie__num` en `#f2601c` sur `#f4eedf`, 2,8:1 (seuil 3:1), 4 cas listés dans le rapport (8 nœuds au total).
- 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Parcours clavier (accueil) : 12 arrêts ; le premier est « Aller au contenu ».
Survol (accueil) : 6 cibles testées ; 4 réagissent par déplacement, 2 par changement de pixels.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 10 WARN**. Pages explorées : 5. Page la plus lourde : accueil, environ 691 Ko.
- WARN :
  1. `/gecko-thai/portfolio/` : titre de 75 caractères (limite 70).
  2. `/gecko-thai/portfolio/` : phrase répétée 2 fois (tarifs Namur Cornet / boîte).
  3. `/gecko-thai/portfolio/` : phrase répétée 2 fois (tarifs Grez-Doiceau).
  4. `/gecko-thai/portfolio/carte/` : 3 tirets cadratins ou demi-cadratins dans le texte visible.
  5. `/gecko-thai/portfolio/carte/` : phrase répétée 3 fois (tarifs Namur).
  6. `/gecko-thai/portfolio/carte/` : phrase répétée 3 fois (tarifs Grez-Doiceau).
  7. `/gecko-thai/portfolio/carte/` : phrase répétée 15 fois (Namur Cornet / boîte).
  8. `/gecko-thai/portfolio/carte/` : phrase répétée 16 fois (Grez-Doiceau).
  9. site : pas de `robots.txt`.
  10. site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `dist/` ; à vérifier.)

## Remarques de méthode

- Les FPS desktop sont mesurés en headless sur GPU logiciel : c'est un plancher, pas une mesure.
- La page 404 est une sonde : l'URL testée est `/__shoot-missing-page-…`, qui renvoie la page de repli.
