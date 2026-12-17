# QA build : la-cittadella / portfolio

Passe : build · Phase : test · Serveur local : `dist/` servi sur http://127.0.0.1:4501 (arrêté après usage).

## Captures et planches

Le shoot a produit 3 dossiers de page (le crawl de l'audit en voit 5, voir plus bas).

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4501/la-cittadella/portfolio/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/home/planche.png` |
| Carte (item) | http://127.0.0.1:4501/la-cittadella/portfolio/carte/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/la-cittadella-item/planche.png` |
| 404 (route inexistante) | http://127.0.0.1:4501/__shoot-missing-page-1797522971513 | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/404/planche.png` |

Synthèse du shoot : `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-build/summary.json`.
Journal du shoot : `.logs/la-cittadella-portfolio-build-shoot.log`.

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers à assembler (messages « ignoré 4 », « ignoré 480 ») ; les planches ont été produites quand même, en 1920 px de large, 19 vignettes chacune.

## Chiffres par page (extraits des report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / graves) | 0 / 0 | 0 / 0 | 1 / 1 |
| Contraste à vérifier (axe, needs review) | 26 | 17 | 0 |
| LCP desktop (ms) | 88 | 68 | 32 |
| CLS desktop | 0,021 | 0,005 | 0 |
| LCP mobile (ms, 4x CPU, 4G lente) | 1128 | 1080 | 208 |
| CLS mobile | 0,054 | 0,003 | 0 |
| Débordement horizontal mobile | non | non | non |
| Éléments hors écran (offenders) mobile | 0 | 0 | 0 |
| Cibles tactiles trop petites mobile | 0 | 0 | 1 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Piège clavier | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| Cibles de survol testées | 6 | 7 | 2 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| Chargement desktop (ms, load) | 160 | 88 | 16 |
| Chargement mobile (ms, load) | 3480 | 2277 | 397 |

Détail des violations et cibles :
- 404 : `color-contrast` (grave), 2 nœuds.
- 404 : cible trop petite sur mobile : « la page d'accueil » 128x20.

Notes du rapport (à garder en tête) : FPS desktop mesuré sur GPU logiciel (plancher, pas une mesure réelle) ; les chiffres mobiles sont ceux qui comptent.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 12 WARN**. Journal : `.logs/la-cittadella-portfolio-build-audit.log`.
- Pages crawlées : 5 (accueil, carte, histoire, livraison, reservation).
- WARN, phrases répétées : « Horaires du jour Midi et soir, samedi le soir seulement, fermé le merc » (2 occurrences par page, 5 pages) ; « 10h30 à 14h15, 17h00 à 22h45 » (5 ou 10 occurrences selon la page).
- WARN, site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : environ 502 Ko ; JS 20 Ko (gz), CSS 7 Ko (gz), polices 69, images 400.

## Fichiers et états

- Aucun fichier source modifié, aucun commit.
- Build : `sites/la-cittadella-portfolio/` vers `dist/la-cittadella/portfolio/`, exit 0.
- Serveur 4501 : arrêté (PID dans `.logs/serve-portfolio.pid`, arrêt forcé avec SIGKILL après un SIGTERM sans effet).
- Une tentative de `curl` direct a été refusée par le hook de sobriété ; le contrôle a été refait via `scripts/q.sh` (sans effet sur les données).
