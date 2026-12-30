# QA revue 1 : loco-lunch / raw-skills

Faits uniquement (captures, rapports et audit). Build : `scripts/q.sh loco-lunch-raw-skills-revue1-build` exit 0. Serveur local : `dist/` sur http://127.0.0.1:4504/ (arrêté après les captures).

Racine des captures : `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/`

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/loco-lunch/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/home/planche.png` |
| Carte `/loco-lunch/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/loco-lunch-item/planche.png` |
| 404 (URL absente) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue1/404/planche.png` |

Le crawl (audit) annonce 4 pages ; la capture en a produit 3 dossiers (accueil, carte, 404).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » (contraste) | 3 | 1 | 0 |
| LCP bureau (ms) | 92 | 84 | 36 |
| LCP mobile, bridé (ms) | 996 | 892 | 248 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cible tactile (smallTargets) bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments masqués (glHidden) | 0 | 0 | 0 |
| Focus clavier : arrêts / focus invisible / focus sans trace | 12 / 0 / 0 | 12 / 0 / 0 | 3 / 0 / 0 |
| Piège clavier | non | non | non |
| Survols testés / sans changement | 7 / 0 | 7 / 0 | 2 / 2 (« la page d'accueil », « Réalisé par ») |
| Hauteur de page bureau (px) | 3231 | 4445 | 900 |
| FPS défilement bureau / mobile | 60 / 61 | n.d. dans l'extrait | n.d. dans l'extrait |

Le 404 : premier arrêt clavier « la page d'accueil » ; le lien « Réalisé par » est le second arrêt.

## Audit (audit.mjs)

- FAIL `/loco-lunch/raw-skills/carte/` : `<h3>` au texte dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Bilan : 1 FAIL, 2 WARN. Page la plus lourde : `/loco-lunch/raw-skills/` (~327 KB ; HTML 4, JS 1 gz, CSS 5 gz, polices 39, images 277).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/loco-lunch-raw-skills-revue1-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/loco-lunch-raw-skills-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/loco-lunch-raw-skills-revue1-audit.log`
