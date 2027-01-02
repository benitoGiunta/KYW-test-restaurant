# QA revue 2 — pizzeria-treviglio / raw-skills

Build : `scripts/q.sh … build-site.mjs` exit 0 (5 pages construites). Serveur statique sur `dist/`, port 4504, arrêté après captures.
Journaux : `.logs/pizzeria-treviglio-raw-skills-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/pizzeria-treviglio/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/home/planche.png` |
| Carte (`/pizzeria-treviglio/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/pizzeria-treviglio-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue2/404/planche.png` |

Le crawl de l'audit trouve 4 pages (`/`, `/carte/`, `/four/`, `/infos/`). Le shoot n'a capturé que 3 dossiers (accueil, carte, 404) : les pages `/four/` et `/infos/` n'ont pas de capture dans ce passage.

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe serious | Axe contrast à vérifier | CLS desktop / mobile | LCP desktop / mobile (ms) | Débordement X (d / m) | Éléments hors écran (d / m) | Cibles tactiles petites (d / m) | Focus sans indicateur / invisible | Lien d'évitement en premier |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 40 | 0 / 0 | 76 / 1024 (img) | non / non | 0 / 0 | 0 / 0 | 0 / 0 | non |
| Carte | 0 | 0 | 0 | 125 | 0 / 0 | 76 / 864 (img) | non / non | 0 / 0 | 0 / 0 | 0 / 0 | non |
| 404 | 0 | 0 | 1 (color-contrast, 2 nœuds) | 0 | 0 / 0 | 28 / 220 (p) | non / non | 0 / 0 | 1 / 1 | 0 / 0 | non |

Fps (shoot) : bureau 60, mobile 61 sur la page testée. Pas de mouvement au ralenti (`idleMotion: false`).

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**.

WARN :
- `/` : 2 tirets em/en dans le texte visible
- `/carte/` : 2 tirets em/en dans le texte visible
- `/four/` : 2 tirets em/en dans le texte visible
- `/four/` : phrase répétée 2 fois « Avis relevé sur le site du restaurant »
- `/infos/` : 12 tirets em/en dans le texte visible
- site : pas de `robots.txt`
- site : pas de `sitemap`

Poids : page la plus lourde `/four/`, ~430 KB (images 377, polices 41). 4 pages crawlées.

## Faits à retenir

- Aucune erreur console ni requête en échec sur les 3 pages capturées.
- Un seul point axe « serious » : `color-contrast` sur la page 404 (2 nœuds).
- Les alertes `contrastNeedsReview` (40 accueil, 125 carte) sont des contrôles à vérifier, non des violations.
- Le LCP mobile de l'accueil (1024 ms) est le plus élevé des trois captures ; l'élément LCP est une image.
