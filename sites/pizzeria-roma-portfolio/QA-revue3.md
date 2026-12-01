# QA revue 3 — pizzeria-roma / portfolio (faits uniquement)

Build : `scripts/q.sh pizzeria-roma-portfolio-revue3-build` : exit 0, sortie `dist/pizzeria-roma/portfolio/` (6 pages).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, arrêté après usage (PID 32316).
Capture : `shoot.mjs --crawl --nav` : 3 dossiers de pages capturés (home, pizzeria-roma-item = /carte/, 404). Résumé : `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/summary.json`.
Audit : `audit.mjs` : 5 pages explorées (home, carte, histoire, livraison, reservation), **0 FAIL, 12 WARN**.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-roma/portfolio/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/home/planche.png` |
| Carte `/pizzeria-roma/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/pizzeria-roma-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-revue3/404/planche.png` |

Note : `planche.py` a ignoré `--colonnes 4 --largeur 480` (ces options ne sont pas reconnues ; les arguments sont lus comme des images). Les planches produites font 1920 × 5280 px, 19 images chacune.

Histoire, livraison et réservation sont explorées par l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : `color-contrast` (2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 21 | 12 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| CLS desktop / mobile | 0,019 / 0,006 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 72 (p.hero__slogan) | 88 | 24 |
| LCP mobile (ms) | 2104 (img) | 1072 | 208 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Hauteur page desktop / mobile (px) | 8362 / 7824 | n.d. | n.d. |
| Clavier (arrêts / focus sans contour / focus invisible / bloqué) | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 3 / 0 / 0 / non (`body: focus left the page`) |
| Hover (cibles / éléments recouverts) | 6 / 2 | 6 / 1 | 2 / 0 |
| Mouvement réduit | `moving: false`, `hiddenText: 0` | idem | idem |

Accueil : `h1` « Buon appetito ! » ; titre « Pizzeria Roma | Pizzeria à Namur ». Mouvement d'inactivité présent (`idleMotion: true`, idle en haut de page).

## Audit (audit.mjs) : lignes WARN (12 au total, 0 FAIL)

- `sentence repeated 2x` « Horaires du jour Ouvert du lundi au samedi Rue Général Michel 23, 5000 » : accueil, carte, histoire, livraison, réservation.
- `sentence repeated 10x` « 11 h 30 à 14 h, 18 h à 22 h » : accueil et réservation.
- `sentence repeated 5x` « 11 h 30 à 14 h, 18 h à 22 h » : carte, histoire, livraison.
- `site` : pas de `robots.txt`.
- `site` : pas de `sitemap`.

Poids le plus lourd : `/pizzeria-roma/portfolio/`, environ 626 Ko (HTML 7, JS 74 gz, CSS 7 gz, polices 69, images 469).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-portfolio-revue3-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-portfolio-revue3-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-portfolio-revue3-audit.log`
