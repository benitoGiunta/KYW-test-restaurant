# QA revue1 — evrard-avocat / awwwards (avocat-v1)

Faits uniquement. Build : `dist/evrard-avocat/awwwards/` (7 pages, exit 0). Serveur local : `http://127.0.0.1:4502/evrard-avocat/awwwards/`.

## Captures et planches

Le crawl (`--crawl --nav`) a listé 6 pages ; 3 ont été capturées. Dossiers de captures (`d-*`, `m-*`, `h-*`, `k-*`, `r-*`, `report.json`) et planches (19 images chacune : 13 desktop, 6 mobile) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/evrard-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/evrard-avocat-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/404/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-revue1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) | 0 (0 sérieuse) | 1 `color-contrast` sérieuse, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 14 | 13 | 0 |
| CLS desktop / mobile | 0,004 / 0,002 | 0 / 0,003 | 0 / 0 |
| LCP desktop (ms) | 504 (`p.chapo`) | 76 (`h2.groupe__titre`) | 32 (`p`) |
| LCP mobile (ms) | 2008 (`p.chapo`) | 848 (`p`) | 236 (`p`) |
| Chargement load mobile (ms) | 1763 | 1550 | 415 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus clavier visible manquant / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non (focus sorti de la page, « body » après le dernier lien) |
| Lien d'évitement en premier | non | non | non |
| Survols sans changement (hover) | 0 (7 « moves ») | 0 (6 « moves », 1 « pixels ») | 2 (« none ») |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Mouvement après chargement, reduced motion | non | non | non |
| Mouvement permanent (idleMotion) | oui (idleAt top) | non | non |
| FPS scroll desktop (headless) / mobile | 60 / 61 | 60 / 61 (valeurs du run Matières) | n.d. |

Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel ; les mesures mobiles (4x ralentissement CPU, 4G lente) sont celles qui comptent.

## Audit (`audit.mjs`)

- 6 pages crawlées ; page la plus lourde : `/evrard-avocat/awwwards/matieres/`, ~204 Ko (HTML 4, JS 60 gz, CSS 5 gz, polices 38, images 96).
- Lignes FAIL : 0.
- Lignes WARN : 2 (`no robots.txt`, `no sitemap`).
- Total : 0 FAIL, 2 WARN.
- Log : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-awwwards-revue1-audit.log`.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-awwwards-revue1-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-awwwards-revue1-shoot.log`
- Premier essai de capture : échec `ERR_CONNECTION_REFUSED` (serveur arrêté entre deux appels). Relancé en détaché, capture et audit OK.
