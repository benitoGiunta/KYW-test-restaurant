# QA revue 1 — coulisses-de-namur-raw-skills (faits, sans analyse de design)

Build : `sites/coulisses-de-namur-raw-skills` → `dist/coulisses-de-namur/raw-skills/` (5 pages, exit 0).
Serveur de test : `dist` sur 127.0.0.1:4504 (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-raw-skills-revue1/`

## Pages capturées

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| `/coulisses-de-namur/raw-skills/` (accueil) | `.shots-coulisses-de-namur-raw-skills-revue1/home/` | `.shots-coulisses-de-namur-raw-skills-revue1/home/planche.png` |
| `/coulisses-de-namur/raw-skills/carte/` | `.shots-coulisses-de-namur-raw-skills-revue1/coulisses-de-namur-item/` | `.shots-coulisses-de-namur-raw-skills-revue1/coulisses-de-namur-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-coulisses-de-namur-raw-skills-revue1/404/` | `.shots-coulisses-de-namur-raw-skills-revue1/404/planche.png` |

Note : le crawl annonce 4 pages (`audit.mjs`), et `shoot.mjs` indique « 3 pages shot » ; seuls ces trois dossiers existent. Les pages `/coulisses/` et `/infos/` (citées par l'audit) n'ont pas de dossier de captures.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 (`color-contrast`, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 100 | 100 | 36 |
| LCP mobile, throttlé (ms) | 980 | 916 | 228 |
| Hauteur page desktop / mobile (px) | 4191 / 5201 | 4912 / 5991 | 900 / 844 |
| Petites cibles tactiles desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 61 | 60 / 61 |
| Éléments cachés (reduced-motion, hiddenText) | 0 | 0 | 0 |
| Arrêts clavier (keyboard.stops) | 12 | 12 | 3 |
| Hover sans changement (noHoverChange) | 0 | 0 | 2 |

Débordement horizontal : aucune clé `overflow` dans les report.json (non mesuré par l'outil).

Notes de l'outil : FPS desktop mesuré en rendu logiciel headless (plancher seulement) ; mobile en CPU x4 et 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 6
  - `/coulisses-de-namur/raw-skills/` : 5 tirets em/en dans le texte visible
  - `/coulisses-de-namur/raw-skills/carte/` : 11 tirets em/en
  - `/coulisses-de-namur/raw-skills/coulisses/` : 3 tirets em/en
  - `/coulisses-de-namur/raw-skills/infos/` : 5 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Poids de la page la plus lourde : `/coulisses-de-namur/raw-skills/` ~204 KB (HTML 4, JS 1 gz, CSS 6 gz, polices 52, images 142).
