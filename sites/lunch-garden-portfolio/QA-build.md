# QA build : lunch-garden / portfolio (passe build, phase test)

Build : `scripts/q.sh lunch-garden-portfolio-build-build node scripts/build-site.mjs sites/lunch-garden-portfolio` → exit 0, 7 pages, sortie `dist/lunch-garden/portfolio/`.
Serveur de contrôle : `serve.mjs dist --port 4501` (arrêté ensuite).
Captures : `.shots-lunch-garden-portfolio-build/` ; audit : `.logs/lunch-garden-portfolio-build-audit.log`.

## Pages capturées

| Page | Dossier de captures | Planche | Journal report.json |
|---|---|---|---|
| Accueil `/lunch-garden/portfolio/` | `.shots-lunch-garden-portfolio-build/home/` | `.shots-lunch-garden-portfolio-build/home/planche.png` | `.shots-lunch-garden-portfolio-build/home/report.json` |
| Carte `/carte/` (dossier `lunch-garden-item`) | `.shots-lunch-garden-portfolio-build/lunch-garden-item/` | `.shots-lunch-garden-portfolio-build/lunch-garden-item/planche.png` | `.shots-lunch-garden-portfolio-build/lunch-garden-item/report.json` |
| 404 (`__shoot-missing-page`) | `.shots-lunch-garden-portfolio-build/404/` | `.shots-lunch-garden-portfolio-build/404/planche.png` | `.shots-lunch-garden-portfolio-build/404/report.json` |

Chaque planche : 19 vignettes, 1920 px de large (4 colonnes × 480 px).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contraste à revoir (axe) | 25 | 15 | 0 |
| CLS bureau / mobile | 0,007 / 0,005 | 0,002 / 0,001 | 0 / 0 |
| LCP bureau (ms) / élément | 64 / `p.hero__slogan` | 80 / `p.lead` | 32 / `p` |
| LCP mobile (ms) / élément | 2772 / `img` | 1084 / `p.lead` | 228 / `p` |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | bureau 1, mobile 1 (« la page d'accueil » 128×20) |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Clavier bloqué | non | non | non |
| Mouvement en réduit / texte masqué | non / 0 | non / 0 | non / 0 |

Autres points relevés : `glHidden`/`glOn` et `loadMs` présents dans les rapports, non repris ici.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 8 WARN**, 6 pages explorées.
- WARN répétés (×6, une par page) : « sentence repeated 2x » sur le bloc « Horaires du jour Ouvert 7 jours sur 7, de 8h30 à 21h30 Avenue Prince d… ».
- WARN site : « no robots.txt » ; « no sitemap » (le build génère `sitemap-index.xml`, l'audit ne le détecte pas).
- Poids de la page la plus lourde : `/lunch-garden/portfolio/`, environ 722 Ko (7 HTML, JS 74 Ko gz, CSS 6 Ko gz, polices 69, images 565).

## Faits à traiter

- 404 : une violation axe `color-contrast` (serious, 2 nœuds).
- 404 : cible tactile 128×20 px (lien « la page d'accueil »), en bureau comme en mobile.
- LCP mobile accueil à 2772 ms, élément `img`.
- Pas de `robots.txt` ; sitemap absent selon l'audit.
