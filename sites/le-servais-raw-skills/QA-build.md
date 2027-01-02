# QA build — le-servais / raw-skills (passe build, phase test)

Faits seulement. Build : `scripts/build-site.mjs sites/le-servais-raw-skills`, exit 0 (5 pages, 1.63 s). Serveur : `dist/` sur 127.0.0.1:4504, arrêté après la mesure.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /le-servais/raw-skills/ | `.shots-le-servais-raw-skills-build/home/` (13 d-*, 6 m-*) | `.shots-le-servais-raw-skills-build/home/planche.png` |
| Carte | /le-servais/raw-skills/carte/ | `.shots-le-servais-raw-skills-build/le-servais-item/` (13 d-*, 6 m-*) | `.shots-le-servais-raw-skills-build/le-servais-item/planche.png` |
| 404 (sonde de page absente) | /__shoot-missing-page-… | `.shots-le-servais-raw-skills-build/404/` (13 d-*, 6 m-*) | `.shots-le-servais-raw-skills-build/404/planche.png` |

Note : la page `/infos/` est crawlée par l'audit mais n'a pas de dossier de captures (shoot : 3 pages tirées).
Note planche : `planche.py` lit `--colonnes` et `--largeur` comme des fichiers (valeurs 4 et 480 ignorées, « ignoré » dans le journal) ; les planches ont été produites avec les réglages par défaut, 1920 × 5280 px, 19 images chacune.

## Mesures (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious) ; contrast needs-review 19 | 0 (0 serious) ; contrast needs-review 1 | 1 règle : color-contrast (serious), 2 nœuds |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 188 (img) | 128 (img.assiette__img) | 52 (p) |
| LCP mobile (ms) | 1160 (img) | 1048 (p.chapeau) | 292 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Hauteur page desktop / mobile (px) | 3877 / 5203 | 4767 / 6623 | 900 / 844 |
| Texte caché (prefers-reduced) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |

Cibles tactiles petites (desktop, accueil) : présentes, par exemple « 081 73 65 52 » 93×23 px, « hello@leservais.be » 125×23 px, liens réseaux 82–86×23 px. Le détail complet est dans `report.json` (clé `desktop.smallTargets`).

## Audit (audit.mjs)

Sortie : `0 FAIL, 4 WARN`. Pages crawlées : 4. Poids de la page la plus lourde : ~470 KB (images 426, polices 33).

Lignes FAIL : aucune.

Lignes WARN :
1. `/le-servais/raw-skills/` : phrase répétée 2× « 7 jours sur 7 dès 9 h, jusqu'à 1 h (vendredi et samedi jusqu'à 2 h). »
2. `/le-servais/raw-skills/infos/` : même phrase répétée 2×.
3. `site` : pas de robots.txt.
4. `site` : pas de sitemap.

Total WARN : 4.

## Journaux

`.logs/le-servais-raw-skills-build-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`, `.logs/serve-raw-skills.log`.
