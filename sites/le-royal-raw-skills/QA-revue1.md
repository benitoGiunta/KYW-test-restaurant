# QA revue 1 : le-royal / raw-skills (faits)

Build : `scripts/q.sh le-royal-raw-skills-revue1-build` : exit 0, 5 pages, sortie dans `dist/le-royal/raw-skills/`.
Serveur : `dist` sur 127.0.0.1:4504, arrêté après captures.
Captures : `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/` (108 PNG, journal `.logs/le-royal-raw-skills-revue1-shoot.log`).
Audit : journal `.logs/le-royal-raw-skills-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-royal/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/home/planche.png` |
| Carte `/le-royal/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/le-royal-item/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/le-royal-item/planche.png` |
| 404 (URL inexistante, capturée par le shoot) | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue1/404/planche.png` |

Planches : 4 colonnes, 480 px de large (1920 x 5280). Le script `scripts/planche.py` lit `--colonnes` et `--largeur` mais les compte aussi comme images : 2 lignes « ignoré » (valeurs 4 et 480) sans effet sur la planche.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`) |
| Contraste à vérifier (needs review) | 6 | 1 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 64 / 1708 | 68 / 1776 | 36 / 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : arrêts de focus / focus invisible / sans focus visible | 12 / 0 / 0 | 12 / 0 / 0 | 3 / 0 / 0 |
| Clavier : lien d'évitement en premier / bloqué | non / non | non / non | non / non |
| Survol : couleur seule / recouvert / sans changement | 1 / 0 / 0 | 2 / 0 / 0 | 0 / 0 / 2 |

Détail utile :
- Accueil, cibles petites : « Toute la carte » 128x20, téléphone 081 22 01 33 97, e-mail resto@leroyalnamur.be 180x20, « Accueil », « La carte », « La place », « Infos », « Instagram » (100x20).
- Carte : aucune violation axe ; 1 contraste à vérifier.
- 404 : violation `color-contrast` (serious) ; 2 survols sans changement visuel.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 7 WARN. 4 pages crawlées. Poids de la page la plus lourde : environ 918 KB (images 867 KB).

WARN :
1. `/le-royal/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/le-royal/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/le-royal/raw-skills/carte/` : phrase répétée 2 fois : « Sélection ; la liste complète est présentée à table. »
4. `/le-royal/raw-skills/la-place/` : 2 tirets em/en dans le texte visible.
5. `/le-royal/raw-skills/infos/` : 4 tirets em/en dans le texte visible.
6. site : pas de robots.txt.
7. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/le-royal-raw-skills/dist`, à vérifier côté déploiement).

Aucune ligne FAIL.
