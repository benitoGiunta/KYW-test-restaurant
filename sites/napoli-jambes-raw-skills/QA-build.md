# QA build — napoli-jambes-raw-skills

Faits seulement (build, captures, audit). Serveur local : `dist/` sur 127.0.0.1:4504, arrêté après l'audit.

## Build

- `node scripts/build-site.mjs sites/napoli-jambes-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/napoli-jambes/raw-skills/`.
- Journal : `.logs/napoli-jambes-raw-skills-build-build.log`.

## Pages capturées

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| Accueil | /napoli-jambes/raw-skills/ | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/home/planche.png` |
| Carte | /napoli-jambes/raw-skills/carte/ | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/napoli-jambes-item/planche.png` |
| 404 | (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-build/404/planche.png` |

- Capture : `shoot.mjs --crawl --nav` a traité 3 pages (accueil, carte, 404). La page `infos/` n'a pas été capturée, mais elle figure dans l'audit.
- Planches : 19 vignettes chacune, largeur 1920 px. `scripts/planche.py` n'a pas reconnu `--colonnes` ni `--largeur` (« ignoré »), donc la disposition par défaut a été utilisée.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (38 contrastes à vérifier) | 0 | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop (ms) | 104 | 76 | 40 |
| CLS desktop | 0 | 0 | 0 |
| Débordement X desktop | non | non | non |
| LCP mobile (ms) | 1776 | 916 | 232 |
| CLS mobile | 0 | 0 | 0 |
| Débordement X mobile | non | non | non |
| Éléments cachés (mouvement réduit, hiddenText) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 5 | 5 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : skipLinkFirst (champ brut) | false | false | false |

Sur la 404, les arrêts clavier sont « la page d'accueil », « Réalisé par » et « (body: focus left the page) ».

## Audit (audit.mjs)

- Résultat : 0 FAIL, 6 WARN. Pages explorées : 4 (accueil, carte, infos, 404).
- WARN `/napoli-jambes/raw-skills/carte/` : phrase répétée 2 fois, « 30 cm 13,00 € Fior di latte Tomates, mozzarella fior di latte. ».
- WARN `/napoli-jambes/raw-skills/infos/` : 12 tirets em/en dans le texte visible.
- WARN `/napoli-jambes/raw-skills/infos/` : phrase répétée 2 fois, « Avenue du Bourgmestre Jean Materne 55 5100 Jambes ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.
- WARN `/napoli-jambes/raw-skills/` : image de 780 KB (`pizzas-illustration…webp`), variante AVIF/WebP plus petite possible.
- Page la plus lourde : accueil, environ 897 KB (HTML 4, JS 1 gz, CSS 6 gz, polices 45, images 841).

## Journaux

- Build : `.logs/napoli-jambes-raw-skills-build-build.log`
- Captures : `.logs/napoli-jambes-raw-skills-build-shoot.log`
- Audit : `.logs/napoli-jambes-raw-skills-build-audit.log`
- Serveur : `.logs/serve-raw-skills.log`
