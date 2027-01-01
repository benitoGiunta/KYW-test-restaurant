# QA revue 1 : o-poke / raw-skills (faits)

Build : `scripts/q.sh o-poke-raw-skills-revue1-build node scripts/build-site.mjs sites/o-poke-raw-skills` : exit 0, 5 pages construites, dist/o-poke/raw-skills/.
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4504`, HTTP 200 sur `/o-poke/raw-skills/`, arrêté après captures.
Captures : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/` (shoot.mjs --crawl --nav : 3 dossiers de page).
Journaux : `/home/user/KYW-test-restaurant/.logs/o-poke-raw-skills-revue1-*.log`.

## Planches et dossiers de captures

| Page | Dossier de captures | Planche |
|---|---|---|
| 404 (sonde d'URL inexistante) | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/404/planche.png` |
| Accueil `/o-poke/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/home/planche.png` |
| Carte `/o-poke/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/o-poke-item/` | `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/o-poke-item/planche.png` |

Les pages `esprit/` et `infos/` sont crawlées par l'audit mais n'ont pas de dossier de captures.
Les planches sont produites en 1920 px de large (4 colonnes × 480 px, 19 images chacune). `planche.py` signale « ignoré 4 » et « ignoré 480 » : ce sont les valeurs de `--colonnes` et `--largeur` lues comme fichiers, sans effet sur le résultat.

## Chiffres par page (report.json)

| Indicateur | 404 | Accueil | Carte |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1) | 0 (11 à vérifier) | 0 (3 à vérifier) |
| CLS desktop | 0 | 0 | 0,06 |
| LCP desktop | 40 ms | 100 ms | 68 ms (élément h1#titre) |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (slow 4G, CPU x4) | 236 ms | 1128 ms (img) | 1136 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 1 / 1 | 5 / 5 | 8 / 8 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier | non | non | non |
| Survol sans changement | 2 cibles `react: none` | cibles avec changement (couleur, transform) | cibles avec changement (couleur, bordure, transform) |

Cibles petites (exemples) : accueil « 0493 99 85 99 » 102×16, « Accueil » 50×16, « La carte » 54×16 ; carte « Poké bowl » 109×15, « Boissons asiatiques » 201×15.
Focus clavier : ordre des arrêts relevé (accueil : « Aller au contenu », « O'Poké, accueil », « La carte », « Les sauces », « Infos », puis les liens de commande et d'itinéraire).
Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, non mesure matérielle) ; les chiffres mobiles sont à 4× de ralentissement CPU.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**. 4 pages crawlées.

WARN :
- `/o-poke/raw-skills/` : 2 tirets em/en dans le texte visible
- `/o-poke/raw-skills/carte/` : 2 tirets em/en
- `/o-poke/raw-skills/esprit/` : 2 tirets em/en
- `/o-poke/raw-skills/infos/` : 12 tirets em/en
- site : pas de robots.txt
- site : pas de sitemap

Poids de la page la plus lourde : environ 327 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 37, images 280).

## Chemins des fichiers de contrôle

- Rapport accueil : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/home/report.json`
- Rapport carte : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/o-poke-item/report.json`
- Rapport 404 : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/404/report.json`
- Synthèse : `/home/user/KYW-test-restaurant/.shots-o-poke-raw-skills-revue1/summary.json`
