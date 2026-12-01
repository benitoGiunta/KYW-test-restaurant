# QA revue 2 : pho-bo / portfolio (faits, sans analyse de design)

Statut : **incomplet**. Build OK. Capture : la page d'accueil est complète (39 fichiers, report.json). La page `pho-bo-item` (carte) a 11 fichiers et pas de report.json (capture non terminée). La page `404` a 0 fichier (summary.json indique 3 pages shootées, dont celle-ci, sans fichier). Les autres pages du crawl (5 au total) ne sont pas capturées. Le run a dépassé le délai et a été arrêté. Serveur arrêté.

## Build
- `pnpm build:site` (scripts/build-site.mjs) : exit 0, 6 pages, dist/pho-bo/portfolio/. Journal : `.logs/pho-bo-portfolio-revue2-build.log`.

## Pages
| Page | Dossier de captures | Planche |
|---|---|---|
| `/pho-bo/portfolio/` (accueil) | `.shots-pho-bo-portfolio-revue2/home/` (38 fichiers, report.json présent) | `.shots-pho-bo-portfolio-revue2/home/planche.png` (19 images) |
| `/pho-bo/portfolio/carte/` | `.shots-pho-bo-portfolio-revue2/pho-bo-item/` (11 fichiers, incomplet) | non faite |
| autres pages du crawl (a-emporter, commander, la-maison) | non capturées | non faite |

Remarque : la planche a été produite avec les fichiers en argument sans les options `--colonnes 4 --largeur 480` (le script les a lus comme des fichiers ignorés) ; elle reste lisible à 1920 px de large.

## Chiffres de l'accueil (home/report.json)
- Console : 0 erreur. Requêtes en échec : 0.
- axe : 0 violation, 0 serious, 48 contrastNeedsReview (à vérifier).
- Desktop : LCP 2380 ms (élément `img.plat__img`), CLS 0,006, débordement horizontal : non, cibles tactiles trop petites : 0, éléments hors-cadre (offenders) : 0, chargement 117 ms, scroll 60 fps (pire frame 17 ms), WebGL : désactivé (glOn false).
- Mobile (throttled) : LCP 5236 ms (élément `img.plat__img`), CLS 0,003, débordement horizontal : non, cibles trop petites : 0, offenders : 0, chargement 2989 ms.
- Clavier : 12 arrêts de focus, `skipLinkFirst` false, focus invisible : 0, focus sans indicateur visible : 0, focus bloqué : non.

## Audit (audit.mjs, 5 pages crawlées, lancé sur la racine)
- Résultat : **0 FAIL, 2 WARN**.
- WARN : site sans `robots.txt`; site sans `sitemap`.
- Poids de la page la plus lourde (/pho-bo/portfolio/) : ~1256 Ko ; HTML 7, JS 61 (gz), CSS 7 (gz), polices 88, images 1093.

## Non fait
- Captures et métriques de `carte/`, `a-emporter/`, `commander/`, `la-maison/` : à relancer (capture ciblée par page : `shoot.mjs <url> --out …`).
- Les chiffres de l'audit portent sur le crawl complet, pas sur les captures.
