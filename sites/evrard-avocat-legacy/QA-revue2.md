# QA revue 2 — evrard-avocat / legacy (faits, sans analyse de design)

Build : `scripts/q.sh evrard-avocat-legacy-revue2-build` exit 0 (7 pages, `dist/evrard-avocat/legacy/`).
Serveur : `http://127.0.0.1:4503/evrard-avocat/legacy/`. Le port 4503 était déjà occupé par un serveur d'un autre run (PID 24419, non lancé par cette session) ; il a été utilisé tel quel, non arrêté.
Captures : `.shots-evrard-avocat-legacy-revue2/` (shoot.mjs --crawl --nav : 6 pages trouvées au crawl, 3 captures faites : home, infractions, 404).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/evrard-avocat/legacy/` | `.shots-evrard-avocat-legacy-revue2/home/` | `.shots-evrard-avocat-legacy-revue2/home/planche.png` |
| Infractions `/evrard-avocat/legacy/infractions/` | `.shots-evrard-avocat-legacy-revue2/evrard-avocat-item/` | `.shots-evrard-avocat-legacy-revue2/evrard-avocat-item/planche.png` |
| 404 (URL inexistante de contrôle) | `.shots-evrard-avocat-legacy-revue2/404/` | `.shots-evrard-avocat-legacy-revue2/404/planche.png` |

Les planches ont été faites sans les options `--colonnes`/`--largeur` (ignorées par `scripts/planche.py` qui lit les options par position) : 4 colonnes de 480 px, 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Infractions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » | 1 | 0 | 0 |
| LCP desktop / mobile (ms) | 88 / 848 | 116 / 1340 | 28 / 220 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible / focus bloqué | 0 / non | 0 / non | 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 | 1 | 2 |
| Mouvement en mode réduit | non | non | non |
| FPS scroll desktop (headless) | 61 | 61 | 61 |

Détail des survols sans changement : `hover.noHoverChange` dans chaque `report.json`.

## Audit (`scripts/q.sh evrard-avocat-legacy-revue2-audit`)

- Résultat : **0 FAIL, 15 WARN**. 6 pages crawlées.
- WARN, par page :
  - `missing twitter:card` : accueil, autres-matieres, contact, infractions, mentions, victimes (6 pages).
  - `no canonical link` : accueil, autres-matieres, contact, infractions, mentions, victimes (6 pages).
  - `sentence repeated 2x` : infractions, « Certaines circonstances peuvent néanmoins mener à un acquittement. ».
- WARN site : `no robots.txt`, `no sitemap`.
- Page la plus lourde : `/evrard-avocat/legacy/victimes/`, ~260 Ko (HTML 3, JS 1 gz, CSS 4 gz, polices 129, images 123).

Log complet : `.logs/evrard-avocat-legacy-revue2-audit.log`.

## Journaux

- `.logs/evrard-avocat-legacy-revue2-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.
- Serveur : aucun serveur lancé par cette session (le serveur 4503 déjà présent a servi toute la session).
