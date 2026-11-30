# QA revue 1 — royal-snail / legacy (captures)

Build : `sites/royal-snail-legacy` → `dist/royal-snail/legacy/` (7 pages, exit 0, journal `.logs/royal-snail-legacy-revue1-build.log`).
Serveur local : `dist/` sur 127.0.0.1:4503 (arrêté après usage). Base : `http://127.0.0.1:4503/royal-snail/legacy/`.
Captures : `shoot.mjs --crawl --nav` (journal `.logs/royal-snail-legacy-revue1-shoot.log`). Audit : journal `.logs/royal-snail-legacy-revue1-audit.log`.

## Pages capturées

| Page | Dossier de captures | Planche | Note |
|---|---|---|---|
| `/royal-snail/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/home/planche.png` | |
| `/royal-snail/legacy/nos-chambres/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/royal-snail-item/planche.png` | dossier nommé `royal-snail-item` par le script |
| page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue1/404/planche.png` | |

Le crawl de l'audit a trouvé 6 pages (accueil, nos-chambres, wellness, seminaire, la-table-du-royal-snail, contact). Le shoot n'a capturé que les 3 pages ci-dessus : wellness, seminaire, la-table-du-royal-snail et contact n'ont pas de dossier de captures.

Planches : 19 vignettes par page, 1920 x 5280 px.

## Chiffres par page (report.json)

| Indicateur | Accueil | Nos-chambres | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, serious) |
| Éléments axe à revoir (incomplete) | 11 | 0 | 0 |
| LCP desktop (ms) | 168 | 112 | 36 |
| LCP mobile (ms) | 984 | 972 | 224 |
| CLS desktop | 0.001 | 0.001 | 0 |
| CLS mobile | 0.001 | 0.001 | 0 |
| Débordement horizontal | non | non | non |
| Petites cibles desktop | 8 | 8 | 1 |
| Petites cibles mobile | 2 | 2 | 1 |
| FPS défilement desktop | 60 | 60 | 60 |
| Chargement desktop (ms) | 106 | 114 | 25 |
| Chargement mobile (ms) | 1732 | 1580 | 399 |
| Tabulations (arrêts clavier) | 12 | 12 | 3 |
| Focus bloqué | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survols sans changement visible (colorOnly / noHoverChange) | 4 / 2 | 2 / 4 | 0 / 2 |

Détails utiles :
- 404 : violation `color-contrast` sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, ratio 4,36:1, 4,5:1 requis.
- Accueil : 11 éléments `contrastNeedsReview` (axe « à revoir », non comptés comme violations).
- Petites cibles (desktop, accueil) : « Voir la carte » 87x21, « info@theroyalsnail.com » 167x21, « Accueil » 52x21, « Nos chambres » 102x21, « Wellness » 64x21, « Séminaire » 70x21, « La Table » 60x21, « Contact » 57x21. Mobile : « +32 81 57 00 23 » 115x21, « info@theroyalsnail.com » 167x21.
- Nos-chambres (desktop) : petites cibles identiques, plus « Ouvrir la réservation » 148x21 ; mobile : « +32 81 57 00 23 », « info@theroyalsnail.com ».
- Clavier : `skipLinkFirst` vaut false sur les trois pages ; le premier arrêt de tabulation est pourtant le lien « Aller au contenu » (accueil et nos-chambres). 404 : arrêts « la page d'accueil », « Réalisé par », puis sortie du document.
- Les notes du rapport précisent : FPS desktop mesuré en headless (software GPU), à considérer comme un plancher ; FPS et vitals mobile sont les chiffres de référence (CPU x4, 4G lente).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 14
  - 12 × « sentence repeated 3x » (horaires « 19 h 00 à 21 h 00 » et « 12 h 00 à 14 h 00 19 h 00 à 21 h 00 ») sur accueil, nos-chambres, wellness, seminaire, la-table-du-royal-snail et contact.
  - 1 × « no robots.txt »
  - 1 × « no sitemap » (le build a pourtant écrit `sitemap-index.xml` dans `dist/`, journal build ligne 40)
- Page la plus lourde : accueil, environ 484 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 139, images 335.
