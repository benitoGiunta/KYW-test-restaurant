# QA revue 2 : lunch-garden, portfolio

Faits seuls (captures, shoot.mjs, audit.mjs). Build : OK (7 pages, `dist/lunch-garden/portfolio/`). Serveur local : port 4501, arrêté après contrôle.

## Captures et planches

| Page | Dossier des captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/lunch-garden-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-portfolio-revue2/404/planche.png` |

Chaque planche : 19 images, 1920 x 5280 px (4 colonnes, 480 px de large).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| axe : contrastNeedsReview | 24 | 15 | 0 |
| CLS desktop / mobile | 0 / 0,005 | 0,002 / 0,001 | 0 / 0 |
| LCP desktop (ms) | 124 (span.l2) | 56 (p.lead) | 28 (p) |
| LCP mobile (ms) | 1424 (img) | 1048 (p.lead) | 212 (p) |
| Chargement desktop / mobile (ms) | 108 / 2941 | 72 / 2042 | 15 / 395 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| FPS au défilement (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| WebGL actif desktop | non | non | non |
| Mouvement en réduit (mouvement / texte caché) | non / 0 | non / 0 | non / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué / arrêts de tabulation | non / 12 | non / 12 | non / 3 |
| Survol : couleur seule / pas de changement / recouvert | 0 / 0 / 0 | 2 / 0 / 0 | 0 / 2 / 0 |
| Survol : suiveur de curseur | oui | oui | non |

Survol « couleur seule » (carte) : `h-02 a "Lunch Garden"`, `h-05 a "+32 490 47 59 25"`.
Survol sans changement (404) : 2 cas.

## Audit (audit.mjs)

- Pages explorées : 6 (depuis l'accueil).
- FAIL : 0.
- WARN : 8.
  - 6 WARN identiques, une par page (`/`, `/carte/`, `/histoire/`, `/kids/`, `/groupes/`, `/venir/`) : « sentence repeated 2x : "Horaires du jour Ouvert tous les jours, de 8h30 à 21h30 Avenue Prince " ».
  - 1 WARN : site, pas de robots.txt.
  - 1 WARN : site, pas de sitemap.
- Poids de la page la plus lourde (`/`) : environ 722 Ko (HTML 8, JS 74 Ko gz, CSS 6 Ko gz, polices 69, images 565).
