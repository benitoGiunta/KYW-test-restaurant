# QA build : atelier-terroirs / legacy

Source : `sites/atelier-terroirs-legacy/`, build `dist/atelier-terroirs/legacy/`, serveur local http://127.0.0.1:4503/atelier-terroirs/legacy/ (arrêté).

## Build

- `scripts/q.sh atelier-terroirs-legacy-build-build` : exit 0, 9 pages construites en 1,04 s (journal `.logs/atelier-terroirs-legacy-build-build.log`).

## Captures et planches

Le shoot n'a capturé que 3 dossiers (`--crawl` ne les a pas tous produits) : `home`, `atelier-terroirs-item` (carte), `404`.

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/home/planche.png` |
| atelier-terroirs-item (/carte/) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/atelier-terroirs-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/atelier-terroirs-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-build/404/planche.png` |

Journal de capture : `.logs/atelier-terroirs-legacy-build-shoot.log`. Les planches ont été produites en 4 colonnes de 480 px ; `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers et affiche `ignoré 4` / `ignoré 480` (sans effet sur le résultat).

## Chiffres (report.json)

| Mesure | home | atelier-terroirs-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop (ms) | 100 | 64 | 40 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1084 | 960 | 244 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 5 / 0 | 1 / 0 | 1 / 1 |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Focus clavier sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Arrêts clavier relevés | 12 | 12 | 3 |
| Survol sans changement (react = none) | 1 sur 7 | 2 sur 7 | 2 sur 2 |
| FPS desktop (headless, plancher) | 60 | 61 | 61 |

Notes : la page home relève une liste d'arrêts clavier qui commence par « Aller au contenu », alors que `skipLinkFirst` vaut false. Les FPS desktop viennent d'un GPU logiciel headless.

## Audit (audit.mjs)

Cible : http://127.0.0.1:4503/atelier-terroirs/legacy/ ; 8 pages crawlées (journal `.logs/atelier-terroirs-legacy-build-audit.log`).

- **0 FAIL, 24 WARN.**
- WARN relevés (fin de sortie) : `missing og:image` et `missing twitter:card` sur evenements, salles, plats-a-emporter, partenaires-vignerons, contact, reservation ; `heading level skips h1 -> h3` sur salles et partenaires-vignerons ; `no robots.txt` ; `no sitemap` (le build indique pourtant `sitemap-index.xml` créé).
- Page la plus lourde : /plats-a-emporter/ (~551 KB ; 4 HTML, 1 JS gz, 5 CSS gz, fonts 57, images 483).

## Points ouverts

- Violation axe `color-contrast` sur la page 404 (pied de page KYW, `.kyw-footer__note`).
- Le shoot n'a pas couvert les 8 pages crawlées par l'audit ; seules home, /carte/ et 404 ont des captures.
