# QA build : le-myconos · legacy (passe build, phase test)

Faits uniquement. Source : `dist/le-myconos/legacy/`, servi sur `http://127.0.0.1:4503/le-myconos/legacy/` (serveur arrêté ensuite).

## 1. Build

- `scripts/build-site.mjs sites/le-myconos-legacy` : exit 0, 6 pages construites (404, index, les-allergenes, menu, plan, presse), sitemap créé.
- Journal : `.logs/le-myconos-legacy-build-build.log`.

## 2. Captures et planches

Le script `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de pages (capture de 3 pages, cf. `summary.json`). L'audit a en revanche parcouru 5 pages (voir section 4). Pages non capturées : `les-allergenes`, `plan`, `presse`.

| Dossier de capture | Page | Planche | Captures |
|---|---|---|---|
| `.shots-le-myconos-legacy-build/home/` | `/le-myconos/legacy/` | `.shots-le-myconos-legacy-build/home/planche.png` | 19 (d-*, m-*), 32 h-* au total |
| `.shots-le-myconos-legacy-build/le-myconos-item/` | `/le-myconos/legacy/menu/` (dossier nommé `le-myconos-item` par shoot.mjs) | `.shots-le-myconos-legacy-build/le-myconos-item/planche.png` | 19 (d-*, m-*) |
| `.shots-le-myconos-legacy-build/404/` | page 404 | `.shots-le-myconos-legacy-build/404/planche.png` | 19 (d-*, m-*) |

Dossier racine : `.shots-le-myconos-legacy-build/` (`summary.json` à la racine).
Note : `scripts/planche.py` ne lit pas les options `--colonnes` et `--largeur` (elles sont traitées comme des fichiers et ignorées) ; planches générées avec les valeurs par défaut, 1920 × 5280 px.

## 3. Chiffres par page (report.json / summary.json)

| Mesure | home | menu (le-myconos-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` ×2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| axe contrastNeedsReview | 4 | 0 | 0 |
| LCP desktop | 444 ms (img) | 384 ms (p.lead) | 32 ms (p) |
| CLS desktop | 0,002 | 0,064 | 0 |
| LCP mobile (throttled) | 1372 ms (h1#titre) | 804 ms (p.lead) | 240 ms (p) |
| CLS mobile | 0,002 | 0,047 | 0 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Cibles tactiles petites | 0 | 1 desktop (081 23 19 18, 118×22) ; 1 mobile (101×20) | 1 (« la page d'accueil », 128×20) |
| Éléments cachés réduits (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| FPS défilement desktop / mobile | 61 / 61 | 61 / 60 | 61 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol : cibles sans changement | 1 | 1 | 2 |
| Survol : changement de couleur seul | 6 | 5 | 0 |
| Mouvement inactif | non | non | non |

Titres (h1) : home « Restaurant grec au cœur du vieux Namur » ; menu « La carte » ; 404 « Page introuvable ».

## 4. Audit (audit.mjs)

- Pages parcourues : 5 (le journal d'audit ne les liste pas toutes ; `/le-myconos/legacy/plan/` apparaît dans un WARN).
- Résultat : **0 FAIL, 50 WARN**.
- WARN cité dans le journal : `/le-myconos/legacy/plan/` fonts 376 KB (police variable, sous-ensemble, moins de graisses).
- Poids le plus lourd : `/le-myconos/legacy/` ~678 KB (html 4, JS 1 gz, CSS 5 gz, fonts 376, images 292).
- Journal complet : `.logs/le-myconos-legacy-build-audit.log`.

## 5. Dépôt

- Aucun fichier source modifié, aucun commit.
- `git status` montre des modifications hors de ce site (`data/suivi.html`, `dist/le-myconos/awwwards/...`) : non produites par cette passe ; `dist/le-myconos/legacy/` n'a pas été commité.
- Serveur de test 4503 arrêté (PID 15226). Un autre serveur (`serve.mjs dist --port 4417`, hors de cette passe) tourne toujours.
