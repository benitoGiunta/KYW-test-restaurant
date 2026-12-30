# QA revue 1 : parfums-d-asie / raw-skills

Faits seulement. Build, captures et audit lancés sur `http://127.0.0.1:4504/parfums-d-asie/raw-skills/` (serveur `dist/`, arrêté en fin de run).

## Build

- `scripts/q.sh parfums-d-asie-raw-skills-revue1-build` : exit 0, 5 pages construites, journal `.logs/parfums-d-asie-raw-skills-revue1-build.log`.

## Captures et planches

Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-raw-skills-revue1/`

| Page | Dossier | Planche |
|---|---|---|
| accueil `/parfums-d-asie/raw-skills/` | `.shots-parfums-d-asie-raw-skills-revue1/home/` | `.shots-parfums-d-asie-raw-skills-revue1/home/planche.png` |
| carte `/parfums-d-asie/raw-skills/carte/` | `.shots-parfums-d-asie-raw-skills-revue1/parfums-d-asie-item/` | `.shots-parfums-d-asie-raw-skills-revue1/parfums-d-asie-item/planche.png` |
| 404 (URL inexistante) | `.shots-parfums-d-asie-raw-skills-revue1/404/` | `.shots-parfums-d-asie-raw-skills-revue1/404/planche.png` |

- `shoot.mjs --crawl --nav` a trouvé 4 pages (accueil, carte, salle, infos) mais n'a rapporté que 3 captures (accueil, carte, 404). Les pages `salle/` et `infos/` ne sont pas capturées dans ce run (`report.json` du crawl listé par `audit.mjs`).
- Chaque planche contient 19 images. `planche.py` a affiché `ignoré 4` et `ignoré 480` : il n'accepte pas les options `--colonnes` et `--largeur`, la planche est donc produite à sa largeur par défaut (1920 px de large, 5280 px de haut).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, à revoir (contraste) | 32 | 2 | 0 |
| LCP desktop | 116 ms | 68 ms | 32 ms |
| CLS desktop | 0 | 0,002 | 0 |
| LCP mobile (throttle) | 1136 ms | 1040 ms | 220 ms |
| CLS mobile | 0 | 0 | 0 |
| FPS desktop / mobile (scroll) | 61 / 61 | 59 / 60 | 61 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 sur 7 | 0 sur 7 | 2 sur 2 |
| Mouvement au repos | oui (`idleMotion` true) | non | non |
| Texte masqué réduit (`hiddenTextReduced`) | 1 | 0 | n.d. |
| Couleur seule (`colorOnly`) | 1 | 0 | n.d. |

Poids de la page la plus lourde (audit) : `/parfums-d-asie/raw-skills/salle/`, ~287 KB ; 239 images.

Remarques du rapport lui-même : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle) ; les chiffres mobiles (4x ralentissement CPU, 4G lente) font foi.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  - `/parfums-d-asie/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/parfums-d-asie/raw-skills/carte/` : 2 tirets em/en
  - `/parfums-d-asie/raw-skills/salle/` : 2 tirets em/en
  - `/parfums-d-asie/raw-skills/infos/` : 15 tirets em/en
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Journal : `.logs/parfums-d-asie-raw-skills-revue1-audit.log`.

## Lignes FAIL

Aucune.

## Journaux

- `.logs/parfums-d-asie-raw-skills-revue1-build.log`
- `.logs/parfums-d-asie-raw-skills-revue1-shoot.log`
- `.logs/parfums-d-asie-raw-skills-revue1-audit.log`
- `.logs/parfums-d-asie-raw-skills-revue1-planche-*.log`
- `.logs/serve-raw-skills.log`
