# QA revue 2 — brasserie-edgard / raw-skills (rôle captures, phase test)

Faits seulement. Build : `scripts/q.sh brasserie-edgard-raw-skills-revue2-build` exit 0 (5 pages, `dist/brasserie-edgard/raw-skills/`).
Serveur : `serve.mjs dist --port 4504`, arrêté (PID 921).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/brasserie-edgard-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/brasserie-edgard-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-revue2/404/planche.png` |

`shoot.mjs --crawl --nav` a traité 3 pages (accueil, carte, 404). `/infos/` et `/maison/` n'ont pas de dossier de captures ; ils sont couverts par l'audit.

## Chiffres des report.json (shoot)

| Page | Erreurs console | Requêtes en échec | axe violations (serious) | contraste « à vérifier » | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement X bureau / mobile | Éléments offenders bureau / mobile | Petites cibles bureau / mobile | Clavier (arrêts) | Survol (cas) | Mouvement réduit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (0) | 27 | 0 / 0 | 124 / 1120 | non / non | 0 / 0 | 8 / 8 | 12 | 5 | aucun texte caché, pas de mouvement |
| Carte | 0 | 0 | 0 (0) | 17 | 0 / 0 | 68 / 1544 | non / non | 0 / 0 | 8 / 8 | 12 | 5 | aucun texte caché, pas de mouvement |
| 404 | 0 | 0 | 1 (1) | 0 | 0 / 0 | 44 / 216 | non / non | 0 / 0 | 1 / 1 | 3 | 5 | aucun texte caché, pas de mouvement |

Détail des violations axe sur la 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (seuil 4,5:1).

Petites cibles sur l'accueil (taille en px) : « Lire la carte » 117x24, « Horaires, accès, télépho » 236x24, « 081 46 08 00 » 93x16, « Accueil » 50x16, « La carte » 54x16, « La maison » 70x16, « Infos & accès » 87x16, « Réserver en ligne » 132x16.

Notes du rapport : FPS bureau pris sur rendu logiciel headless (plancher, pas une mesure matérielle). Les valeurs mobiles (4x ralentissement CPU, 4G lente) sont celles qui comptent.

## Audit (`audit.mjs`, 4 pages crawlées : `/`, `/carte/`, `/infos/`, `/maison/`)

- FAIL : 0
- WARN : 4
  - `/brasserie-edgard/raw-skills/` : phrase répétée 2 fois « Tous les jours de 10 h à 22 h 30. »
  - `/brasserie-edgard/raw-skills/infos/` : même phrase répétée 2 fois
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/brasserie-edgard/raw-skills/maison/`, environ 463 Ko (HTML 33, JS 1 gz, CSS 6 gz, polices 41, images 381).

Journaux : `/home/user/KYW-test-restaurant/.logs/brasserie-edgard-raw-skills-revue2-shoot.log`, `/home/user/KYW-test-restaurant/.logs/brasserie-edgard-raw-skills-revue2-audit.log`.
