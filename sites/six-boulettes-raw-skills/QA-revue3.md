# QA revue 3 — six-boulettes / raw-skills (phase test)

Build : `sites/six-boulettes-raw-skills` → `dist/six-boulettes/raw-skills/` (exit 0, 5 pages). Serveur local port 4504, arrêté après captures.

## Captures et planches

Dossiers de captures (`report.json` dans chacun) et planches (`planche.png`, 4 colonnes, 480 px) :

| Page | Dossier | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/home/planche.png` |
| Carte (`carte/`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/six-boulettes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-revue3/404/planche.png` |

Écarts constatés :
- La capture (`shoot.mjs --crawl --nav`) ne couvre que 3 pages : accueil, carte, 404. Les pages `maison/` et `infos/` ne sont pas capturées, alors que l'audit les parcourt.
- Une première tentative de capture a échoué (serveur non démarré, `ERR_CONNECTION_REFUSED`) ; elle a été refaite après démarrage du serveur. Les captures retenues sont celles de la seconde passe.
- `planche.py` a reçu `--colonnes` et `--largeur` sans les prendre en compte : il a ignoré `4` et `480` comme fichiers. Les planches produites font quand même 1920 px de large (4 × 480), 19 images chacune.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds) |
| Violations axe sérieuses | 0 | 0 | 1 |
| Contrastes à revoir (axe, needs review) | 10 | 4 | 0 |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP mobile / desktop (ms) | 1220 / 224 | 1120 / 116 | 244 / 56 |
| Élément LCP | img / img | img / img | p / p |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Cibles tactiles petites (mobile / desktop) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Éléments hors-texte réduits (hiddenTextReduced) | 1 | 0 | n.d. |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | n.d. |
| Ordre clavier | lien « Aller au contenu » en premier : non (skipLinkFirst false) | n.d. | « la page d'accueil », « Réalisé par », focus sorti de la page |

Détail des violations axe sur 404 : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**. 4 pages crawlées, poids le plus lourd : `/carte/` (~557 Ko).

WARN :
- Tirets cadratin/demi-cadratin dans le texte visible : `/` (2), `/carte/` (2), `/maison/` (2), `/infos/` (10).
- Site : pas de `robots.txt`.
- Site : pas de `sitemap`.

Note : le `sitemap-index.xml` est bien produit par le build (`@astrojs/sitemap`) ; l'audit ne le trouve pas à l'URL attendue.
