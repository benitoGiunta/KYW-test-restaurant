# QA revue 2 — el-greco / raw-skills

Build : `sites/el-greco-raw-skills` → `dist/el-greco/raw-skills/` (rc 0, 5 pages construites).
Serveur local : `dist` sur 127.0.0.1:4504 (arrêté après les captures).
Journaux : `.logs/el-greco-raw-skills-revue2-*.log`.

## Captures et planches

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| `/el-greco/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/home/planche.png` |
| `/el-greco/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/el-greco-item/` | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/el-greco-item/planche.png` |
| page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-revue2/404/planche.png` |

Le shoot a enregistré 3 pages (accueil, carte, 404). Les pages `/infos/` et `/maison/` sont crawlées par l'audit mais n'ont pas de dossier de captures.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 6 | 15 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 120 | 144 | 32 |
| LCP mobile (ms) | 952 | 960 | 224 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus clavier invisible | 0 | 1 (input « INPUT ») | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Éléments WebGL cachés / actifs | aucun / non | aucun / non | aucun / non |

Note du rapport : les FPS desktop sont mesurés en headless (GPU logiciel) ; les chiffres mobiles sont à 4x de ralentissement CPU, 4G lente.

## Audit (audit.mjs)

- 4 pages crawlées ; poids le plus lourd : `/el-greco/raw-skills/carte/` (~92 Ko).
- **0 FAIL, 5 WARN** :
  - `/carte/` : phrase répétée 4 fois « Servis avec frites, pâtes grecques ou pomme au four, salade et trois s… »
  - `/infos/` : phrase répétée 2 fois « Rue de Sardanson 22 5004 Bouge (Namur) »
  - `/infos/` : phrase répétée 2 fois « Service du soir de 18 h à 23 h, jours d’ouverture au 081 20 07 47. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Anomalies d'outillage

- `scripts/planche.py` lit les valeurs de `--colonnes` et `--largeur` comme des fichiers d'entrée (« ignoré 4 », « ignoré 480 ») ; la planche est produite quand même à 1920 px de large (4 × 480). Les avertissements sont sans effet sur le résultat.
- `shoot.mjs` a dépassé 120 s et a été passé en arrière-plan ; il a terminé sans erreur.
