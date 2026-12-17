# QA revue 2 : bord-o-wepion / awwwards

Faits seulement. Build, captures et audit lancés le 17/12/2026 sur `dist/bord-o-wepion/awwwards/`, servi en local (127.0.0.1:4502).

## Build
- `scripts/q.sh bord-o-wepion-awwwards-revue2-build` : exit 0, 5 pages construites. Journal : `.logs/bord-o-wepion-awwwards-revue2-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/bord-o-wepion/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/home/planche.png` |
| Carte (`/bord-o-wepion/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/bord-o-wepion-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-awwwards-revue2/404/planche.png` |

Les planches ont été générées une fois avec des options mal passées (`--colonnes 4`, espaces : traités comme fichiers, ignorés), puis refaites avec `--colonnes=4 --largeur=480`. Seules les versions refaites sont listées ci-dessus (1920 x 8526 px, 19 images chacune).

## Chiffres par page

Source : `report.json` de chaque dossier (grep et jq). Le crawl a trouvé 4 pages ; 3 types de page ont été capturés.

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Points axe à revoir (contraste) | 4 | 1 | 0 |
| LCP desktop | 64 ms | 124 ms | 32 ms |
| LCP mobile | 1084 ms (`p.hero__accroche`) | 956 ms (`p.page-tete__chapo`) | 200 ms (`p`) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0,001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| FPS défilement mobile | 60 | 60 | 61 |
| Pages du clavier : arrêts de focus | 12 | 12 | 3 |
| Focus bloqué | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : changement de couleur seul | 2 (« Découvrir le lieu », « Voir les plateaux ») | 2 (« Carte des boissons… », « Bord’O ») | 0 |
| Éléments survolés masqués | 0 | 0 | 0 |
| Mouvement en réduit : encore animé | non | non | non |
| Texte masqué en réduit | 0 | 0 | 0 |
| Navigation testée | oui (vers `/carte/`) | oui (retour) | n/a |

Remarques du rapport, reprises telles quelles : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, pas une mesure matérielle) ; les valeurs mobiles sont mesurées à 4x de ralentissement CPU, slow 4G.

## Audit (`scripts/q.sh bord-o-wepion-awwwards-revue2-audit`)
- Résultat : **0 FAIL, 2 WARN**. Journal : `.logs/bord-o-wepion-awwwards-revue2-audit.log`.
- WARN : `no robots.txt` (site).
- WARN : `no sitemap` (site). Le build indique avoir créé `sitemap-index.xml` dans `sites/bord-o-wepion-awwwards/dist` ; l'audit ne le détecte pas à l'URL servie (non vérifié plus loin).
- Pages crawlées : 4. Page la plus lourde : `/bord-o-wepion/awwwards/`, ~948 Ko (HTML 5, JS 60 gz, CSS 6 gz, polices 116, images 761).

## Journaux
- Serveur : `/home/user/KYW-test-restaurant/.logs/serve-awwwards.log` (arrêté après les captures).
- Capture : `/home/user/KYW-test-restaurant/.logs/bord-o-wepion-awwwards-revue2-shoot.log`.
