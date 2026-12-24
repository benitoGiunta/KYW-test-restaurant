# QA final — gabarits/avocats-d01

Base URL servie : http://127.0.0.1:4500/gabarits/avocats-d01/ (serveur `serve.mjs dist`, arrêté après usage).

## Build

- Commande : `scripts/q.sh avocats-d01-final-build node scripts/build-site.mjs gabarits/avocats-d01`
- Résultat : exit 0, journal `.logs/avocats-d01-final-build.log` (111 lignes)
- Sortie : 65 pages construites en 2,05 s, sitemap-index.xml créé dans `gabarits/avocats-d01/dist`, `dist/gabarits/avocats-d01/`.

## Captures et planches

Le script `shoot.mjs --crawl --nav` a produit 3 dossiers de pages (sur 40 pages explorées par l'audit). Les planches ont été générées avec `scripts/planche.py`, qui n'a pas reconnu les options `--colonnes 4 --largeur 480` (lues comme des fichiers, « ignoré » dans le journal) : les planches sont sorties à la largeur par défaut de 1920 px, 19 images chacune.

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/gabarits/avocats-d01/` | `.shots-avocats-d01-final/home/` | `.shots-avocats-d01-final/home/planche.png` (1920×5280) |
| Matières `/gabarits/avocats-d01/matieres/` | `.shots-avocats-d01-final/gabarits-item/` | `.shots-avocats-d01-final/gabarits-item/planche.png` (1920×5280) |
| Page inexistante `/__shoot-missing-page-…` (404) | `.shots-avocats-d01-final/404/` | `.shots-avocats-d01-final/404/planche.png` (1920×5280) |

Chaque dossier contient `report.json`, `d-*.png` (bureau), `m-*.png` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (réduction de mouvement).

## Chiffres report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : color-contrast ×2 |
| LCP bureau (ms, élément) | 136 (h1) | 96 (h1) | 68 (p) |
| LCP mobile (ms, élément) | 996 (non précisé ici, voir report) | 920 | 248 (p) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés contenant du texte | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Clavier : piège, lien d'évitement en premier | non piégé / non | non piégé / non | non piégé / non |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement / changement de couleur seule | 0 / 0 | 0 / 0 | 2 / 0 |
| Mouvement réduit : texte caché / encore en mouvement | 0 / non | 0 / non | 0 / non |
| FPS défilement bureau / mobile (rapporté) | 60 / 60 | 60 / 60 | 60 / 60 |

Détail axe 404 : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
Survols sans changement 404 : `h-01 a « la page d'accueil »`, `h-02 a « Réalisé par »`.
Note du rapport : les FPS bureau sont mesurés en rendu logiciel headless, à traiter comme un plancher.

## Audit (`scripts/q.sh avocats-d01-final-audit node .claude/skills/awwwards/scripts/audit.mjs`)

- Journal : `.logs/avocats-d01-final-audit.log` (7 lignes), exit 0.
- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/gabarits/avocats-d01/`, phrase répétée 64 fois : « site du cabinet ↗ : réponse sur le site du cabinet (nouvel onglet) ».
- WARN 2 : site, pas de robots.txt.
- WARN 3 : site, pas de sitemap.
- Crawl : 40 pages. Page la plus lourde : `/gabarits/avocats-d01/`, environ 187 Ko (html 12, JS 6 gz, CSS 7 gz, polices 79, images 83).

## Erreurs de procédure

- Aucune source modifiée. Serveur arrêté (PID 19603 demandé ; le processus répondait encore à `kill -0` une seconde après, à vérifier).
