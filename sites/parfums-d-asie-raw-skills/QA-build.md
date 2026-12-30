# QA build : parfums-d-asie / raw-skills

Faits uniquement. Serveur de prévisualisation : `dist/` sur http://127.0.0.1:4504/parfums-d-asie/raw-skills/ (arrêté après les mesures).

## Étapes

- Build (`scripts/build-site.mjs sites/parfums-d-asie-raw-skills`) : exit 0, 5 pages, sitemap créé. Journal : `.logs/parfums-d-asie-raw-skills-build-build.log`.
- Captures (`shoot.mjs --crawl --nav`) : exit 0, 3 dossiers de pages écrits (le crawl a trouvé 4 URL : accueil, carte, salle, infos ; seuls accueil, carte et une URL inexistante ont été capturés). Journal : `.logs/parfums-d-asie-raw-skills-build-shoot.log`.
- Audit (`audit.mjs`) : exit 0. Journal : `.logs/parfums-d-asie-raw-skills-build-audit.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/parfums-d-asie/raw-skills/` (accueil) | `.shots-parfums-d-asie-raw-skills-build/home/` (28 fichiers) | `.shots-parfums-d-asie-raw-skills-build/home/planche.png` |
| `/parfums-d-asie/raw-skills/carte/` | `.shots-parfums-d-asie-raw-skills-build/parfums-d-asie-item/` | `.shots-parfums-d-asie-raw-skills-build/parfums-d-asie-item/planche.png` |
| `/__shoot-missing-page-…` (URL inexistante, test 404) | `.shots-parfums-d-asie-raw-skills-build/404/` | `.shots-parfums-d-asie-raw-skills-build/404/planche.png` |

Les planches font 1920 x 5280 px (4 colonnes de 480 px, 19 images chacune). Note : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (les valeurs 4 et 480 sont signalées « ignoré »), mais la mise en page est correcte.

## Mesures (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, à vérifier (contraste) | 32 | 2 | 0 |
| CLS bureau | 0 | 0,002 | 0 |
| LCP bureau (ms) | 116 (img) | 84 (h1) | 32 (p) |
| LCP mobile throttlé (ms) | 1144 (img) | 1044 (img) | 220 (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (bureau) | 7 | 7 | 1 |
| Éléments sans changement au survol | 0 | 0 | 2 |
| Survol changeant seulement la couleur | 1 | 1 | 0 |
| Focus clavier sans indicateur visible | aucun | aucun | aucun |
| Focus clavier bloqué | non | non | non (focus quitte la page) |
| Lien d'évitement en premier | non | non | non |
| FPS défilement bureau / mobile | 61 / 61 | 59 / 61 | 60 / 61 |
| Animation au repos | oui (accueil) | non | non |

Cibles tactiles < 24 px sur l'accueil et la carte : téléphone « 081 73 88 22 » (87x19), adresse e-mail (228x19), lien Facebook (85x23), liens de navigation Accueil, La carte, La salle, Infos pratiques (19 px de haut).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - `/parfums-d-asie/raw-skills/` : 2 tirets cadratins ou demi-cadratins dans le texte visible
  - `/parfums-d-asie/raw-skills/carte/` : méta-description de 177 caractères (cible 50 à 160) ; 2 tirets
  - `/parfums-d-asie/raw-skills/salle/` : 2 tirets
  - `/parfums-d-asie/raw-skills/infos/` : 15 tirets
  - site : pas de `robots.txt`
  - site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`)
- Poids le plus lourd : `/parfums-d-asie/raw-skills/salle/`, environ 287 Ko.
