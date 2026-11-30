# QA build : coulisses-de-namur / awwwards

Build : `scripts/build-site.mjs`, rc 0, 5 pages (sortie `dist/coulisses-de-namur/awwwards/`).
Serveur local : `http://127.0.0.1:4502/coulisses-de-namur/awwwards/` (arrêté après les captures).

## Pages

| Page | URL testée | Captures | Planche |
|---|---|---|---|
| Accueil | `/coulisses-de-namur/awwwards/` | `.shots-coulisses-de-namur-awwwards-build/home/` (74 PNG) | `.shots-coulisses-de-namur-awwwards-build/home/planche.png` |
| Carte | `/coulisses-de-namur/awwwards/carte/` | `.shots-coulisses-de-namur-awwwards-build/coulisses-de-namur-item/` (41 PNG) | `.shots-coulisses-de-namur-awwwards-build/coulisses-de-namur-item/planche.png` |
| 404 | `/__shoot-missing-page-…` (page inexistante) | `.shots-coulisses-de-namur-awwwards-build/404/` (40 PNG) | `.shots-coulisses-de-namur-awwwards-build/404/planche.png` |

Les trois planches font 1920 x 5280 px, 19 vignettes chacune (`planche.py` a affiché « ignoré » pour `--colonnes` et `--largeur`, sans effet sur la sortie).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (sérieuse, `color-contrast`, 2 nœuds) |
| Axe : contraste à vérifier | 16 | 13 | 0 |
| LCP bureau | 120 ms (`span.grand`) | 120 ms (`div.split-line`) | 52 ms (`p`) |
| LCP mobile (throttled) | 2460 ms (`p`) | 2332 ms (`p`) | 220 ms (`p`) |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0.001 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles bureau / mobile | 3 / 3 | 3 / 3 | 1 / 1 |
| FPS scroll bureau | 60 (pire frame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| WebGL (bureau, mobile) | non / non | non / non | non / non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : couleur seule / recouvert / sans changement | 0 / 0 / 0 | 0 / 1 / 1 | 0 / 0 / 2 |
| Survol : cibles testées | 7 | 6 | 2 |

Détails survol : carte, cible recouverte `a "081 83 43 83"` ; carte, sans changement au survol `h-04 a "La carte"` ; 404, sans changement au survol `h-01 a "la page d'accueil"` et `h-02 a "Réalisé par"`.

Détail 404 (axe) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1, minimum 4,5:1.

## Audit (`audit.mjs`)

- 4 pages explorées, poids de la page la plus lourde : ~332 KB (HTML 4, JS 61 gz, CSS 5 gz, polices 114, images 149).
- **FAIL : 0**
- **WARN : 3**
  1. `/coulisses-de-namur/awwwards/carte/` : phrase répétée 2 fois, « Détail sur la page Facebook du restaurant. »
  2. site : pas de `robots.txt`
  3. site : pas de `sitemap`

Journaux : `.logs/coulisses-de-namur-awwwards-build-*.log`.
