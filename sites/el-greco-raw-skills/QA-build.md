# QA build : el-greco / raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/el-greco-raw-skills` OK (exit 0), sortie `dist/el-greco/raw-skills/`.
Serveur de test : `serve.mjs dist --port 4504`, arrêté après les captures.

## Pages capturées (shoot.mjs --crawl --nav)

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-el-greco-raw-skills-build/`

| Page | Dossier de captures | Planche | Images |
|---|---|---|---|
| Accueil `/el-greco/raw-skills/` | `.shots-el-greco-raw-skills-build/home/` | `.shots-el-greco-raw-skills-build/home/planche.png` | 19 |
| Carte `/el-greco/raw-skills/carte/` | `.shots-el-greco-raw-skills-build/el-greco-item/` | `.shots-el-greco-raw-skills-build/el-greco-item/planche.png` | 19 |
| 404 | `.shots-el-greco-raw-skills-build/404/` | `.shots-el-greco-raw-skills-build/404/planche.png` | 19 |

Non capturées : `maison/` et `infos/` (l'audit les a parcourues, mais shoot.mjs n'a produit que 3 dossiers).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | axe (violations) | LCP desk / mob (ms) | CLS desk / mob | Débordement X desk / mob | Éléments cachés (smallTargets) | Clavier : focus non visible / invisible / piégé | FPS scroll desk / mob |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (6 contrastes à vérifier) | 80 / 848 | 0 / 0 | non / non | 0 | 0 / 0 / non | 61 / 61 |
| Carte | 0 | 0 | 0 (15 contrastes à vérifier) | 56 / 860 | 0 / 0 | non / non | 0 | 0 / 1 (champ INPUT) / non | 60 / 61 |
| 404 | 0 | 0 | 1 sérieuse : `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 44 / 224 | 0 / 0 | non / non | 1 (« la page d'accueil » 128×20) | 0 / 0 / non | 60 / 61 |

Autres indicateurs :
- Accueil : 12 arrêts clavier, 7 cibles de survol (0 sans réaction), mouvement au repos : non.
- Carte : 12 arrêts clavier, 7 cibles de survol (1 sans réaction).
- 404 : 3 arrêts clavier, 2 cibles de survol (2 sans réaction).
- Lien d'évitement en premier arrêt : non sur les trois pages.

## Audit (audit.mjs)

- 4 pages parcourues : `/el-greco/raw-skills/`, `/carte/`, `/maison/`, `/infos/`.
- FAIL : 0.
- WARN : 8.
  - `missing twitter:card` sur 4 pages (accueil, carte, maison, infos).
  - Phrase répétée 2 fois sur `/infos/` : « Rue de Sardanson 22 5004 Bouge (Namur) » et « Service du soir à partir de 18 h, jours d’ouverture au 081 20 07 47 ».
  - `site` : pas de robots.txt.
  - `site` : pas de sitemap (le sitemap-index.xml est pourtant généré par le build, voir `sites/el-greco-raw-skills/dist`).
- Poids de la page la plus lourde : carte, ~92 KB.

## Pièges constatés

- `scripts/planche.py` : les valeurs `--colonnes 4 --largeur 480` sont lues comme des fichiers et signalées « ignoré 4 » / « ignoré 480 ». L'option est bien appliquée (planche de 1920 px = 4 × 480). Message sans effet.
- Première tentative de capture : le serveur n'était pas démarré (la commande `curl` a été refusée par le hook de sobriété), donc 2 pages en ERR_CONNECTION_REFUSED. Dossiers repris après redémarrage du serveur ; les chiffres ci-dessus viennent de la seconde passe.
