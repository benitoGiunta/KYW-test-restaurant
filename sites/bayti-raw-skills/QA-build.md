# QA build : bayti · raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/bayti-raw-skills` : rc 0, 5 pages, `dist/bayti/raw-skills/`.
Serveur local : `serve.mjs dist --port 4504` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bayti/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/home/planche.png` |
| Carte `/bayti/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/bayti-item/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/bayti-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-build/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes de 480 px, 19 images chacune). Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissements « ignoré 4 » et « ignoré 480 ») ; la planche est quand même produite à la largeur attendue.

Les captures comptent 28 à 36 fichiers par page (`d-*`, `m-*`, `h-*`, `k-*`, `r-*`, `report.json`).

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0, contraste à vérifier 56) | 0 (serious 0, contraste à vérifier 50) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 156 (élément `div.mur__titre`) | 124 (élément `h1#titre-carte`) | 36 (élément `p`) |
| LCP mobile (ms) | 1288 (élément `img.pose`) | 856 (élément `h1#titre-carte`) | 224 (élément `p`) |
| FPS défilement desktop | 61 | 60 | 61 |
| FPS défilement mobile | 60 | 60 | 61 |
| Hauteur desktop / mobile (px) | 4721 / 5439 | 8444 / 9938 | 900 / 844 |
| Débordement horizontal | non relevé dans le rapport (aucune entrée) | idem | idem |
| Éléments de focus invisibles | 1 : « Réserver une table (nouvel onglet) » | 0 | 0 |
| Arrêts au clavier | 12 | 12 | 3 |
| Survol sans changement | 1 : h-01 « Réserver une table (nouvel onglet) » | 0 | 2 : h-01 « la page d'accueil », h-02 « Réalisé par » |
| Survol changeant seulement la couleur | 1 : h-04 « La carte » | 0 | 0 |
| Texte caché (mode réduit) | 0 | 0 | 0 |

Le rapport indique que les FPS desktop sont mesurés sur GPU logiciel headless (plancher, pas une mesure matérielle). Les mesures mobiles sont faites à 4× de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`, URL d'accueil)

- FAIL : 0
- WARN : 6
  - `/bayti/raw-skills/` : 5 tirets em/en dans le texte visible
  - `/bayti/raw-skills/carte/` : 5 tirets em/en
  - `/bayti/raw-skills/maison/` : 2 tirets em/en
  - `/bayti/raw-skills/infos/` : 12 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Crawl : 4 pages. Page la plus lourde : `/bayti/raw-skills/`, environ 1153 Ko (images 1110 Ko, fontes 32 Ko, CSS 5 fichiers, JS 1 fichier).

Les pages `/maison/` et `/infos/` ont été crawlées par l'audit mais n'ont pas de dossier de captures : le shoot a produit 3 pages (accueil, carte, 404).
