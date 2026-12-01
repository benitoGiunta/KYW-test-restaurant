# QA revue 3 : napoli-jambes / portfolio (phase test, rôle captures)

Build : `sites/napoli-jambes-portfolio` → `dist/napoli-jambes/portfolio/` (exit 0, 5 pages).
Serveur local : port 4501 (arrêté après usage).
Captures : `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/`
Journaux : `.logs/napoli-jambes-portfolio-revue3-*.log`

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/napoli-jambes/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/home/planche.png` |
| carte (`/carte/`, dossier `napoli-jambes-item`) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/napoli-jambes-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-portfolio-revue3/404/planche.png` |

Non capturées par `shoot.mjs` (présentes dans l'audit) : `/la-maison/` et `/commander/`. Le crawl de la capture a retenu 3 dossiers ; l'audit a parcouru 4 pages.

## Chiffres par page (report.json)

| Indicateur | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 serious (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 41 | 14 | 0 |
| LCP desktop (ms) | 164 (`span.loader__name`) | 84 (`span.loader__name`) | 32 (`p`) |
| LCP mobile (ms) | 1024 (`p.hero__baseline`) | 1076 (`p.lead`) | 228 (`p`) |
| CLS desktop | 0 | 0,001 | 0 |
| CLS mobile | 0,001 | 0 | 0 |
| Hauteur desktop / mobile (px) | 9699 / 10656 | 12409 / 21944 | 900 / 844 |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) | non (desktop et mobile) |
| Éléments cachés (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol uniquement couleur | 0 | 0 | 0 |
| Mouvement avec réduction (reduced motion) | non | non | non |
| Texte caché (reduced motion) | 0 | 0 | 0 |

Notes du rapport `home` : les FPS desktop tournent sur GPU logiciel (plancher, non mesure) ; le mobile tourne à 4x de ralentissement CPU, 4G lente. Le `settledMs` n'est pas renseigné dans les extraits.

Parcours clavier, `home` : 12 arrêts de tabulation dans l'ordre « Aller au contenu », « PIZZERIA NAPOLI », « LA CARTE », « LA MAISON », « COMMANDER » (x2), « LA CARTE », « TOUTE LA CARTE », « COMMANDER », « Commander COMMANDER · COMMANDER · COMMAN… », « +32 81 30 45 51 », « Commander ».

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 41 WARN** sur 4 pages crawlées.

WARN principaux :
- `/carte/` : 11 répétitions de phrase « Pizza … » (ex. « Pizza fior di latte Tomates, Mozzarella fior di latte 13,00 € », « Pizza scampis … », « Pizza parma … »), chacune répétée 2 fois.
- `/la-maison/` et `/commander/` : « Midi en semaine, soir tous les jours » répétée 2 fois.
- `/commander/` : « +32 81 30 45 51 (numéro à confirmer) » répétée 2 fois.
- Site : pas de `robots.txt`, pas de `sitemap`.

Poids de la page la plus lourde : `/napoli-jambes/portfolio/`, ~549 KB (HTML 7, JS 62 gz, CSS 7 gz, polices 88, images 386).

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit. Seul ce fichier QA a été écrit.
