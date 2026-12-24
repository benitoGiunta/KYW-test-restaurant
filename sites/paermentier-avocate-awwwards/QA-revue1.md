# QA revue1 — paermentier-avocate (awwwards)

Build : `scripts/q.sh paermentier-avocate-awwwards-revue1-build` → exit 0, 6 pages (404, index, cabinet, matieres, mentions, rendez-vous) dans `dist/paermentier-avocate/awwwards/`.
Serveur : `serve.mjs dist --port 4502`, arrêté après contrôles.
Captures : `shoot.mjs --crawl --nav` → 3 dossiers de pages (`404`, `home`, `paermentier-avocate-item`, ce dernier = `/matieres/`). Journal : `.logs/paermentier-avocate-awwwards-revue1-shoot.log`.
Audit : `audit.mjs` → crawl de 5 pages, 0 FAIL, 2 WARN. Journal : `.logs/paermentier-avocate-awwwards-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/paermentier-avocate/awwwards/`) | `.shots-paermentier-avocate-awwwards-revue1/home/` | `.shots-paermentier-avocate-awwwards-revue1/home/planche.png` |
| 404 | `.shots-paermentier-avocate-awwwards-revue1/404/` | `.shots-paermentier-avocate-awwwards-revue1/404/planche.png` |
| matières (`/matieres/`) | `.shots-paermentier-avocate-awwwards-revue1/paermentier-avocate-item/` | `.shots-paermentier-avocate-awwwards-revue1/paermentier-avocate-item/planche.png` |

Non capturées par shoot : `/cabinet/`, `/mentions/`, `/rendez-vous/`.

## Chiffres (report.json)

| Mesure | accueil | 404 | matières |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 72 | 32 | 52 |
| LCP mobile (ms) | 880 | 204 | 880 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Violations axe | 0 | 1 (serious) | 0 |
| Contraste à vérifier (axe) | 32 | 0 | 24 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Tabulations (arrêts clavier) | 12 | 3 | 9 |
| Lien d'évitement en premier | non | non | non |
| Focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué (`stuck`) | non | non | **oui** |
| Survol : réaction | 3 moves, 4 pixels | 2 aucune | 6 moves, 1 pixels |

Détails utiles :
- 404 : violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.
- matières : focus bloqué après 9 arrêts ; les 3 derniers arrêts sont tous « Avec Christine Paermentier ».
- Accueil : LCP desktop sur `h2.xl`, LCP mobile sur `p.tete__texte`.
- Mobile mesuré en throttling (4x CPU, slow 4G) ; FPS desktop mesuré en GPU logiciel (plancher, non représentatif).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build a pourtant écrit `sitemap-index.xml` dans `sites/paermentier-avocate-awwwards/dist`)
- Page la plus lourde : `/paermentier-avocate/awwwards/matieres/`, ~176 KB.

## Écarts relevés

- shoot a capturé 3 pages sur 6 construites ; audit a crawlé 5 pages.
- Planche : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers ignorés (avertissements dans le journal) ; les planches (1920×5280, 19 vignettes chacune) ont été produites malgré cela.
