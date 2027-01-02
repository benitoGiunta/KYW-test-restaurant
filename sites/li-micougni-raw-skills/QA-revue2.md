# QA revue 2 : li-micougni / raw-skills

Faits extraits des report.json (captures) et du journal d'audit. Aucune analyse de design.

Build : exit 0, 5 pages, `dist/li-micougni/raw-skills/`.
Serveur : `dist` sur port 4504, arrêté après les captures.

## Pages capturées

| Page | Dossier des captures | Planche |
|---|---|---|
| home | `.shots-li-micougni-raw-skills-revue2/home/` (40 fichiers) | `.shots-li-micougni-raw-skills-revue2/home/planche.png` |
| li-micougni-item | `.shots-li-micougni-raw-skills-revue2/li-micougni-item/` (40 fichiers) | `.shots-li-micougni-raw-skills-revue2/li-micougni-item/planche.png` |
| 404 | `.shots-li-micougni-raw-skills-revue2/404/` (28 fichiers) | `.shots-li-micougni-raw-skills-revue2/404/planche.png` |

Les planches ont été générées à 4 colonnes, 480 px de large, 19 vignettes chacune.
Le script `planche.py` a signalé « ignoré » pour les valeurs `4` et `480` passées en options ; les trois planches sont produites (1920 x 5280).
Le shoot a produit 3 pages ; l'audit a crawlé 4 pages (`/li-micougni/raw-skills/` et pages liées).

## Chiffres par page

| Indicateur | home | li-micougni-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe serious | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Contraste à revoir (axe) | 31 | 32 | 0 |
| CLS desktop | 0 | 0.001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 124 (img) | 100 (h1.h1) | 32 (p) |
| LCP mobile (ms) | 976 (img) | 964 (h1.h1) | 228 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte caché, reduced motion) | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / bloqué | aucun / non | aucun / non | aucun / non |
| Clavier : fin de parcours | focus sur 12 arrêts | focus sur 12 arrêts | « body: focus left the page » |

Détails clavier : sur la page 404, la parcours de tabulation ne comporte que deux arrêts (« la page d'accueil », « Réalisé par ») puis sort de la page.
Détails axe 404 : `color-contrast`, impact serious, 2 nœuds.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - site : no robots.txt
  - site : no sitemap
- Page la plus lourde : `/li-micougni/raw-skills/`, environ 1643 KB (html 5, JS 1 gz, CSS 6 gz, polices 39, images 1592).
