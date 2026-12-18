# QA revue 2 — le-darville / awwwards

Serveur local : `dist/` sur http://127.0.0.1:4502/le-darville/awwwards/ (build `sites/le-darville-awwwards`, OK).
Captures : `.shots-le-darville-awwwards-revue2/` (gitignoré). Journaux : `.logs/le-darville-awwwards-revue2-*.log`.

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /le-darville/awwwards/ | `.shots-le-darville-awwwards-revue2/home/` | `.shots-le-darville-awwwards-revue2/home/planche.png` |
| La carte | /le-darville/awwwards/carte/ | `.shots-le-darville-awwwards-revue2/le-darville-item/` | `.shots-le-darville-awwwards-revue2/le-darville-item/planche.png` |
| 404 | (page inconnue) | `.shots-le-darville-awwwards-revue2/404/` | `.shots-le-darville-awwwards-revue2/404/planche.png` |

Note : la planche est générée avec les options `--colonnes`/`--largeur` ignorées par `scripts/planche.py` (qui lit ses options par position) ; le fichier contient les 19 images par défaut (1920 × 5280).

## Chiffres (report.json / summary.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 | 92 | 32 |
| LCP mobile (ms, throttled) | 3012 (img) | 896 (p.prose) | 216 (p) |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Texte masqué (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non (focus sort de la page après 2 arrêts) |
| Arrêts clavier | 12 | 12 | 3 |
| Survol sans changement | 0 | 0 | 2 |
| Couleur seule (survol) | 0 | 1 | 0 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Mouvement d'accueil au repos | oui | oui | non |

Remarque sur `colorOnly` (la carte) : une cible de survol, « le site du restaurant », réagit seulement par des pixels, sans changement de couleur seule vérifié.

Remarque sur `skipLinkFirst` : valeur `false` sur les trois pages, alors que le premier arrêt clavier est « Aller au contenu » sur l'accueil et la carte (valeur brute du rapport, non interprétée).

## Audit (audit.mjs, http://127.0.0.1:4502/le-darville/awwwards/)

- 4 pages explorées ; poids le plus lourd : /le-darville/awwwards/ ~1164 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 80, images 1013).
- Lignes FAIL : 0.
- Lignes WARN : 2 — « no robots.txt », « no sitemap » (côté site ; `sitemap-index.xml` existe dans le build, à vérifier).

## Points factuels à traiter

1. 404 : contraste insuffisant du texte du pied de page (`.kyw-footer__note`, 4,36:1 contre 4,5:1).
2. 404 : cible tactile de 128×20 px (lien « la page d'accueil »).
3. Audit : absence de robots.txt signalée.
