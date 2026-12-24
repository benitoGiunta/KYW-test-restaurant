# QA revue 2 — avocat-boudry / portfolio (version avocat-v1)

Faits uniquement, extraits des `report.json` de capture et du journal d'audit. Aucune analyse de design.

Build : `scripts/q.sh avocat-boudry-portfolio-revue2-build` — exit 0, 12 pages construites.
Serveur de test : `dist/` sur `http://127.0.0.1:4501/avocat-boudry/portfolio/` (arrêté après les captures).

## Captures et planches

| Page capturée | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-boudry/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/home/planche.png` |
| Matières `/avocat-boudry/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/avocat-boudry-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/avocat-boudry-item/planche.png` |
| Sonde 404 (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-portfolio-revue2/404/planche.png` |

Chaque dossier contient `report.json`, les captures `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (mouvement réduit).

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| Contraste à vérifier (axe) | 201 | 36 | 0 |
| CLS bureau / mobile | 0,007 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 104 (h1) | 56 (h1) | 28 (p) |
| LCP mobile (ms, élément) | 1096 (p) | 1032 (span.ligne__detail) | 208 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| H1 bureau / mobile | « Vos honoraires, écrits avant d'aller plus loin » | « Les matières du cabinet » | « Page introuvable » |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : éléments sans changement visuel | 0 | 0 (1 : « Matières ») | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : éléments à couleur seule | 1 (« Urbanisme, construction, immobilier et b… ») | 0 | 0 |
| Survol : éléments recouverts | 0 | 0 | 0 |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |

Pages les plus lourdes (audit) : `/avocat-boudry/portfolio/`, ~241 Ko ; HTML 7, JS 7 (gz), CSS 6 (gz), polices 142, images 78.

## Audit (`scripts/q.sh avocat-boudry-portfolio-revue2-audit`)

- Résultat : **0 FAIL, 6 WARN**. Crawl : 11 pages.
- WARN 1 : `/avocat-boudry/portfolio/` — phrase répétée 2 fois : « Sur rendez-vous, y compris le samedi. »
- WARN 2 : `/avocat-boudry/portfolio/` — phrase répétée 7 fois : « § 1 § 2 § 3 § 4 § 5 § 6 § 7 »
- WARN 3 : `/avocat-boudry/portfolio/avocat/` — phrase répétée 2 fois : « Sur rendez-vous, y compris le samedi. »
- WARN 4 : `/avocat-boudry/portfolio/contact/` — phrase répétée 2 fois : « Sur rendez-vous, y compris le samedi. »
- WARN 5 : site — pas de `robots.txt`
- WARN 6 : site — pas de `sitemap`

Remarque de périmètre : l'audit a crawlé 11 pages, mais les captures ne couvrent que les 3 pages ci-dessus (le `--crawl` de `shoot.mjs` a produit 3 dossiers).

## Remarques d'outil

- `scripts/planche.py` : les valeurs de `--colonnes` et `--largeur` sont bien appliquées (1920 px = 4 × 480), mais elles sont aussi lues comme fichiers source et signalées « ignoré 4 » et « ignoré 480 » dans la sortie. Résultat correct, message parasite.
