# QA revue 2 — atelier-de-bossime / raw-skills

Build : `dist/atelier-de-bossime/raw-skills/` (5 pages construites, exit 0).
Serveur local : `dist/` sur 127.0.0.1:4504, arrêté après captures.
Audit : `.claude/skills/awwwards/scripts/audit.mjs`, 4 pages explorées (`/`, `/carte/`, 404, et une page item).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/home/planche.png` |
| atelier-de-bossime-item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/atelier-de-bossime-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/atelier-de-bossime-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-de-bossime-raw-skills-revue2/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers d'entrée (« ignoré 4 », « ignoré 480 »). Les planches sont sorties quand même, 1920 × 5280 px, 19 images chacune.

## Faits par page (report.json)

| Mesure | home | atelier-de-bossime-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 serious (`color-contrast`, 2 nœuds) |
| Axe : à vérifier (contraste) | 10 | 18 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | non relevé |
| LCP desktop (ms) | 48 (img) | 52 (h1.titre-page) | 28 (p) |
| LCP mobile (ms) | 1236 (img) | 1004 (h1.titre-page) | 216 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 1 | 0 / 1 | 1 / 1 |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol changement couleur seule | 0 | 0 | 0 |
| FPS défilement desktop / mobile | 60 / 61 | 60 / 60 | 60 / 60 |
| Mouvement au repos (idleMotion) | oui | non | non |

Cible tactile petite (mobile) sur home et /carte/ : « L’Atelier de Bossimé, accueil » (64 × 21 px). Sur 404 : à lire dans `report.json`, 1 cible par viewport.

Violation axe sur 404 : `color-contrast` (serious), `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le mobile est à 4x de ralentissement CPU, en 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : no robots.txt
  - site : no sitemap

Poids de la page la plus lourde : ~660 KB (html 5, JS 1 gz, CSS 6 gz, fonts 56, images 593).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls les dossiers `.shots-…-revue2/`, `.logs/` et ce fichier ont été créés.
