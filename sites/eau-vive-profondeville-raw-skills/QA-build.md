# QA build : eau-vive-profondeville / raw-skills

Passe : build · Phase : test · Faits seulement, aucune analyse de design.

## Build

- `scripts/build-site.mjs` : exit 0, 5 pages, polices 40 Ko. Journal : `.logs/eau-vive-profondeville-raw-skills-build-build.log`.
- Serveur de test sur `dist`, port 4504, arrêté ensuite.

## Captures et planches

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| `/eau-vive-profondeville/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/home/planche.png` |
| `/eau-vive-profondeville/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/eau-vive-profondeville-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-raw-skills-build/404/planche.png` |

Chaque planche : 19 images, 1920 × 5280 px. Journaux planche : `.logs/eau-vive-profondeville-raw-skills-build-planche-*.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 sérieuse (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 38 | 24 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 164 ms (`img.photo`) | 72 ms (`img.photo`) | 36 ms (`p`) |
| LCP mobile (4x CPU, 4G lente) | 2104 ms (`h1#titre-scene.scene__titre`) | 856 ms (`img.photo`) | 220 ms (`p`) |
| Chargement load desktop / mobile | 53 / 1411 ms | 30 / 830 ms | 20 / 405 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil ») |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : lien d'évitement premier arrêt | non (« Aller au contenu » est le premier arrêt) | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| FPS défilement desktop / mobile | 60 / 61 | n.d. dans ce résumé | n.d. dans ce résumé |
| Mouvement réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |

## Audit (`audit.mjs`)

- 4 pages explorées, poids de la plus lourde : environ 1178 Ko.
- Résultat : **0 FAIL, 8 WARN**.
- WARN :
  1. `/eau-vive-profondeville/raw-skills/` : titre de 77 caractères (limite 70).
  2. `/eau-vive-profondeville/raw-skills/` : 2 tirets em/en dans le texte visible.
  3. `/eau-vive-profondeville/raw-skills/carte/` : 2 tirets em/en.
  4. `/eau-vive-profondeville/raw-skills/maison/` : 2 tirets em/en.
  5. `/eau-vive-profondeville/raw-skills/infos/` : 11 tirets em/en.
  6. site : pas de `robots.txt`.
  7. site : pas de `sitemap`.
  8. `/eau-vive-profondeville/raw-skills/` : image 535 Ko (`06-cascade`), variante AVIF/WebP plus petite possible.

Journal audit : `.logs/eau-vive-profondeville-raw-skills-build-audit.log`. Journal capture : `.logs/eau-vive-profondeville-raw-skills-build-shoot.log`.

## Lignes FAIL

Aucune.
