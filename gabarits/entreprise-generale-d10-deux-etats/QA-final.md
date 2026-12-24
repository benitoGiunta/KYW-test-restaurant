# QA final — entreprise-generale-d10-deux-etats

Build : `scripts/q.sh entreprise-generale-d10-deux-etats-final-build` exit 0 (13 pages, journal `.logs/entreprise-generale-d10-deux-etats-final-build.log`).
Serveur : `dist` sur http://127.0.0.1:4518, PID 27775 (arrêté).
Crawl audit : 12 pages explorées ; shoot : 3 dossiers de page (home, gabarits-item, 404).

## Captures et planches

| Page | URL testée | Captures | Planche |
|---|---|---|---|
| home | /gabarits/entreprise-generale-d10-deux-etats/ | `.shots-entreprise-generale-d10-deux-etats-final/home/` (d-*, m-*, h-*, k-*, r-*) | `.shots-entreprise-generale-d10-deux-etats-final/home/planche.png` |
| gabarits-item | /gabarits/entreprise-generale-d10-deux-etats/realisations/ | `.shots-entreprise-generale-d10-deux-etats-final/gabarits-item/` | `.shots-entreprise-generale-d10-deux-etats-final/gabarits-item/planche.png` |
| 404 | /__shoot-missing-page-1797981973069 | `.shots-entreprise-generale-d10-deux-etats-final/404/` | `.shots-entreprise-generale-d10-deux-etats-final/404/planche.png` |

Rapport par page : `<dossier>/report.json` ; synthèse : `.shots-entreprise-generale-d10-deux-etats-final/summary.json`.
Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré », sans effet). Les planches sortent en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : color-contrast ×2 |
| LCP desktop | 180 ms (img) | 380 ms (img) | 44 ms (p) |
| LCP mobile | 1336 ms (img) | 1504 ms (img) | 220 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Éléments cachés (texte réduit / WebGL masqué) | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 1 | 2 |
| Mouvement (prefers-reduced-motion) | non | non | non |

Détail 404 clavier : arrêts `la page d'accueil`, `Réalisé par`, puis le focus quitte la page (body).
Détail axe 404 : `.kyw-footer__note` et `span` en #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
Axe 34 (home) et 20 (gabarits-item) éléments « contrastNeedsReview » (non bloquants).

## Audit (scripts/audit.mjs)

Lignes FAIL : aucune (0 FAIL).
WARN : 4.
- `WARN site no robots.txt`
- `WARN site no sitemap` (le shoot signale aussi « no sitemap » ; `sitemap-index.xml` est pourtant créé par le build dans `gabarits/entreprise-generale-d10-deux-etats/dist`)
- `WARN /gabarits/entreprise-generale-d10-deux-etats/` : phrase répétée 2× « Voir la fiche Un état comparable chez vous ? »
- `WARN /gabarits/entreprise-generale-d10-deux-etats/realisations/` : phrase répétée 3× « Voir la fiche Un état comparable chez vous ? »

Poids le plus lourd : /services/ ~1143 Ko (HTML 5, JS 6 gz, CSS 5 gz, polices 31, images 1096).

## Journaux
- `.logs/entreprise-generale-d10-deux-etats-final-shoot.log`, `.logs/entreprise-generale-d10-deux-etats-final-audit.log`, `.logs/planche-entreprise-generale-d10-deux-etats.log`, `.logs/serve-entreprise-generale-d10-deux-etats.log`
