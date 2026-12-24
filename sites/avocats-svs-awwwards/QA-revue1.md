# QA revue 1 — avocats-svs-awwwards (variante awwwards)

Faits seulement, extraits des `report.json` et de l'audit. Aucune analyse de design.

Build : `scripts/q.sh avocats-svs-awwwards-revue1-build` → exit 0, 6 pages, `dist/avocats-svs/awwwards/`.
Serveur de contrôle : `http://127.0.0.1:4502/avocats-svs/awwwards/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocats-svs/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/home/planche.png` |
| Fiche matière (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/avocats-svs-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/404/planche.png` |

Synthèse : `/home/user/KYW-test-restaurant/.shots-avocats-svs-awwwards-revue1/summary.json`.

Remarque : `shoot.mjs` annonce 3 pages capturées ; `audit.mjs` a exploré 5 pages (`cabinet`, `matieres`, `mentions`, `rendez-vous` non capturées dans ce lot).

## Mesures par page

| Mesure | Accueil | Matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations graves | 0 | 0 | 1 (`color-contrast` ×2) |
| Axe : à vérifier (contraste) | 11 | 18 | 0 |
| LCP desktop (ms) | 44 | 36 | 28 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile throttlé (ms) | 880 | 860 | 240 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (piège clavier) | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Éléments interactifs testés au survol | 7 | 7 | 2 |
| Survol sans changement | 0 | 0 | 2 |
| Survol changeant seulement la couleur | 3 | 2 | 0 |
| FPS défilement desktop (headless) | 60 | 60 | n/d |
| FPS défilement mobile | 60 | 60 | n/d |
| Lien d'évitement en premier focus | non | non | non |
| Mouvement en réduction (`prefers-reduced-motion`) | clés `moving`, `hiddenText` présentes | idem | idem |

Accueil, détail : `desktop.vitals.lcpElement` et `mobile.vitals.lcpElement` = `p.lead` ; titre H1 « Quel avocat pour votre question ? » ; hauteur de page desktop 3425 px, mobile 3081 px ; `glOn` = false ; `idleMotion` = false.

404 : `axeViolations` = `color-contrast x2`.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
- Pages explorées : 5 ; page la plus lourde `/avocats-svs/awwwards/` ≈ 116 KB (HTML 4, JS 61 gz, CSS 5 gz, polices 36, images 11).

Note : le build produit `sitemap-index.xml` dans `sites/avocats-svs-awwwards/dist` ; l'audit ne le trouve pas à la racine publiée (WARN « no sitemap » conservé tel quel).

## Fichiers

Aucun fichier source modifié. Aucun commit.
