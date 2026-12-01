# QA revue 1 — yang-guo-fu-legacy (faits)

Build : `sites/yang-guo-fu-legacy` → `dist/yang-guo-fu/legacy/` (OK, 2 pages, journal `.logs/yang-guo-fu-legacy-revue1-build.log`).
Serveur de test : `dist/` sur http://127.0.0.1:4503/ (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav` (3 dossiers). Audit : `audit.mjs` sur `/yang-guo-fu/legacy/`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yang-guo-fu/legacy/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/home/planche.png` |
| Contact `/yang-guo-fu/legacy/contact/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/yang-guo-fu-item/planche.png` |
| Page inexistante (sonde 404, URL `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-legacy-revue1/404/planche.png` |

Remarque planche : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers positionnels (ignorés, « ignoré 4 », « ignoré 480 ») ; les planches ont été produites en 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Contact | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 78 | 0 |
| Requêtes en échec | 0 | 78 (403, tuiles Google Maps) | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1) |
| LCP bureau / mobile (ms) | 536 / 904 | 492 / 788 | 52 / 228 |
| CLS bureau / mobile | 0 / 0,001 | 0,001 / 0,003 | 0 / 0 |
| Chargement bureau / mobile (ms) | 873 / 1708 | 2587 / 2243 | 26 / 403 |
| Débordement horizontal | non / non | non / non | non / non |
| Cibles tactiles petites (bureau / mobile) | 1 / 0 | 1 / 0 | 1 / 1 |
| Éléments cachés (offenders bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | 0 | 0 | 0 |
| Arrêts clavier | 12 | 12 | 3 |
| Survol : changement couleur seul / sans changement | 3 / 4 | 4 / 3 | 0 / 2 |
| Survol : éléments recouverts | 0 | 0 | 0 |
| Animations en mouvement réduit / texte caché | 0 / 0 | 0 / 0 | 0 / 0 |

H1 présent sur les trois pages (accueil : « Yangguofu Malatang Namur »).

## Audit (audit.mjs, `/yang-guo-fu/legacy/`)

- Résultat : **0 FAIL, 15 WARN**. Journal : `.logs/yang-guo-fu-legacy-revue1-audit.log`.
- Crawl : 2 pages ; page la plus lourde ~922 Ko ; 6 HTML, 1 JS (gz), 6 CSS (gz), polices 376 Ko, images 534 Ko.
- WARN :
  - phrases répétées : « Au poids 3,49 € / 100 g Commande minimum à partir de 400 g » (2x, accueil) ; « 12:00 à 15:00 et 18:00 à 22:00 » (6x, accueil ; 6x, contact) ;
  - site : pas de `robots.txt`, pas de `sitemap` (mesure audit ; le sitemap est pourtant écrit par le build dans `sites/yang-guo-fu-legacy/dist`) ;
  - polices TTF/OTF livrées (4 fichiers sur accueil et contact) : « use woff2 » ;
  - polices 376 Ko : « fewer weights, variable font, subset ».
