# QA build : lunch-garden / raw-skills

Faits extraits des report.json (dossier `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/`). Aucune analyse de design.

## Build

- `node scripts/build-site.mjs sites/lunch-garden-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/lunch-garden/raw-skills/`.

## Pages capturées

Le shoot a produit 3 dossiers de pages (crawl et navigation) ; l'audit a crawlé 4 URL (home, carte, maison, infos).

| Page | Capture | Planche |
|---|---|---|
| home (`/lunch-garden/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/home/planche.png` |
| carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/lunch-garden-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-build/404/planche.png` |

Chaque planche fait 1920 x 5280 px, 19 images. Les pages `maison` et `infos` ne sont pas capturées (présentes seulement dans l'audit).

## Chiffres par page (desktop / mobile)

| Indicateur | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrast à vérifier (axe) | 8 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile | 100 ms / 1064 ms (`img.marli__img`) | 68 ms / 876 ms (`h1#titre`) | 32 ms / 232 ms (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 x 20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement en réduit-motion | non | non | non |

Pour la home, les H1 desktop et mobile sont identiques : « La brasserie familiale de Jambes ».

## Audit (audit.mjs)

- Résultat : 0 FAIL, 10 WARN.
- WARN :
  - `twitter:card` absent sur `/`, `/carte/`, `/maison/`, `/infos/` (4).
  - Tirets cadratins ou demi-cadratins dans le texte visible : `/` (1), `/carte/` (3), `/maison/` (1), `/infos/` (4).
  - Site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (`/`) : environ 646 Ko ; HTML 15, JS 1 (gz), CSS 6 (gz), polices 38, images 587.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-build-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-build-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-build-audit.log`
- Planches : `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-build-planche-*.log`

Serveur arrêté (PID 2979).
