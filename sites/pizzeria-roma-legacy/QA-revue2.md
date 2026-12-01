# QA revue 2 : pizzeria-roma, variante legacy

Faits uniquement (captures, report.json, audit). Build : `dist/pizzeria-roma/legacy/`. Serveur : `http://127.0.0.1:4503/pizzeria-roma/legacy/` (serveur déjà actif, PID 16249, lancé avant ce run et non arrêté par cette session).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/pizzeria-roma/legacy/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/home/planche.png` |
| Carte (`/pizzeria-roma/legacy/menu/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/pizzeria-roma-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue2/404/planche.png` |

Note : `planche.py` n'a pas reconnu `--colonnes` ni `--largeur` (traités comme fichiers, « ignoré »). Les planches sont sorties au format par défaut : 1920 × 5280 px, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe « needs review » (contraste) | 13 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 72 | 48 | 28 |
| LCP mobile, throttlé (ms) | 1732 | 1224 | 212 |
| FPS défilement bureau / mobile | 60 / 61 | 60 / 61 | 61 / 61 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Hauteur de page bureau / mobile (px) | 4404 / 4818 | 11067 / 13026 | 900 / 844 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128×20 ») |
| Éléments cachés (texte masqué / mouvement) | 0 / non | 0 / non | 0 / non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles testées / sans changement | 7 / 1 | 7 / 2 | 2 / 2 |
| Animation au repos | non | non | non |

## Audit (audit.mjs)

- Lignes FAIL : aucune.
- WARN : 24 (dont « no sitemap »).
- 7 pages explorées ; page la plus lourde `/pizzeria-roma/legacy/` : environ 293 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 51, images 232.

Journal complet : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-legacy-revue2-audit.log`.
