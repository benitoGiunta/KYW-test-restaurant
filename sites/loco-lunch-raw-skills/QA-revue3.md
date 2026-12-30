# QA revue 3 — loco-lunch / raw-skills (rôle : captures, passe revue3, phase test)

Serveur local : `dist/` servi sur `http://127.0.0.1:4504/loco-lunch/raw-skills/` (arrêté après la passe).
Build : `scripts/build-site.mjs sites/loco-lunch-raw-skills`, exit 0 (5 pages, journal `.logs/loco-lunch-raw-skills-revue3-build.log`).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de pages, journal `.logs/loco-lunch-raw-skills-revue3-shoot.log`.

## Pages captées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/loco-lunch/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/home/planche.png` |
| Carte `/loco-lunch/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/loco-lunch-item/planche.png` |
| 404 (page introuvable servie par le serveur) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-raw-skills-revue3/404/planche.png` |

Rapports : `report.json` dans chaque dossier.

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrôles axe « à vérifier » (contraste) | 3 | 1 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 128 / 1028 | 88 / 932 | 48 / 240 |
| Chargement load desktop / mobile (ms) | 77 / 1083 | — | — |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil`, 128×20) |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier arrêt | oui | oui | non |
| Arrêts clavier | 12 | 12 | 3 |
| FPS défilement desktop / mobile | 61 / 61 | 61 / 61 | 60 / 60 |
| Mouvement en réduit (reduced motion) | non | non | non |

Notes du rapport : FPS desktop mesuré en rendu logiciel headless (plancher, pas une mesure) ; mobile en ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- FAIL : `/loco-lunch/raw-skills/carte/` — `<h3>` texte dupliqué (« T’chin T’chin ») : déplacer les copies décoratives hors du titre.
- WARN : 2 (site sans `robots.txt`, site sans `sitemap`).
- Bilan : 1 FAIL, 2 WARN, 4 pages explorées (dont la 404), page la plus lourde `/loco-lunch/raw-skills/` (~444 KB).

## Lignes à traiter (revue 3)

- F0 (FAIL audit) : doublon « T’chin T’chin » dans le `<h3>` de la carte.
- Contraste (axe serious) : `.kyw-footer__note` et un `span` en #6b787d sur #fbfaf8 (4,36:1) sur la 404 ; même couleur de texte à vérifier sur les autres pages (3 nœuds à vérifier sur l'accueil).
- Cible petite sur la 404 : texte « la page d'accueil » 128×20 px.
- Robots.txt et sitemap absents (WARN audit).
