# QA build — parfums-d-asie / portfolio (phase test, passe build)

Build : `scripts/build-site.mjs sites/parfums-d-asie-portfolio` : exit 0, 7 pages, sortie `dist/parfums-d-asie/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, arrêté après usage.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-build/`

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil | `.shots-parfums-d-asie-portfolio-build/home/` | `.shots-parfums-d-asie-portfolio-build/home/planche.png` |
| 404 | `.shots-parfums-d-asie-portfolio-build/404/` | `.shots-parfums-d-asie-portfolio-build/404/planche.png` |
| fiche plat (parfums-d-asie-item) | `.shots-parfums-d-asie-portfolio-build/parfums-d-asie-item/` | `.shots-parfums-d-asie-portfolio-build/parfums-d-asie-item/planche.png` |

Capture : `shoot.mjs --crawl --nav` a produit 3 dossiers de pages seulement (accueil, 404, fiche). Les pages carte, formules, histoire, salle et réservation, listées par l'audit, n'ont pas de dossier de captures.
Planches : 19 images chacune, 1920 × 5280 px.

## Mesures (report.json)

Le champ `lcpMs` est lu dans `vitals` ; le champ `lcp` au niveau page est absent.

| Mesure | Accueil | 404 | Fiche |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (label-content-name-mismatch, serious, 4 nœuds) | 1 (color-contrast, serious, 2 nœuds) | 0 |
| Axe : contraste à revoir | 4 | 0 | 1 |
| LCP bureau (ms) | 76 | 44 | 64 |
| LCP mobile (ms) | 1152 | 236 | 1172 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement bureau / mobile (ms) | 133 / 2331 | 27 / 418 | 90 / 2088 |
| Fps bureau / mobile | 60 / 60 (pire trame 33 / 17 ms) | 60 / 60 (17 / 17) | 60 / 60 (17 / 17) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors champ (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 1 / 1 (« la page d'accueil » 128 × 20) | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage du focus | non | non | non |
| Clavier : arrêts de tabulation | 12 | 3 | 12 |
| Clavier : lien d'évitement en premier | non | non | non |

Le lien « Aller au contenu » est présent dans les arrêts de tabulation de l'accueil et de la fiche, mais `skipLinkFirst` vaut false sur les trois pages.

## Audit (audit.mjs)

Résultat : 0 FAIL, 18 WARN. Pages explorées : 6.

WARN répétition de phrase (sentence repeated 2x) :
- accueil : « Fermé le mardi midi sauf jour férié » ; « 40 Canard laqué Pékinois 15,00 € » ; « 62A Bœuf sauté à la sauce teppan 14,00 € » ; « 22 Ha kao (Raviolis aux crevettes) 6,40 € »
- carte, formules, salle, histoire, réservation : « Tous les jours, midi et soir. » et « Fermé le mardi midi sauf jour férié » (2 WARN par page, 10 au total)

WARN site : pas de `robots.txt` ; pas de `sitemap`.

Page la plus lourde : `/parfums-d-asie/portfolio/salle/`, environ 699 KB (HTML 3, JS 63 gz, CSS 6 gz, polices 111, images 516).

## Pièges relevés (outillage)

- `planche.py` lit `--colonnes` et `--largeur` comme des fichiers et affiche « ignoré 4 » et « ignoré 480 » ; les options sont quand même appliquées (largeur 1920 = 4 × 480).
- Un `curl` nu en Bash est refusé par le hook de sobriété ; il faut passer par `scripts/q.sh`.
