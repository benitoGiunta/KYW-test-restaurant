# QA revue 2 — bds-avocats / awwwards (avocat-v1)

Build : `scripts/q.sh bds-avocats-awwwards-revue2-build` (exit 0, 7 pages, `dist/bds-avocats/awwwards/`).
Serveur local : port 4502, arrêté après les captures.
Journaux : `.logs/bds-avocats-awwwards-revue2-{build,shoot,audit}.log`.

## Pages capturées (shoot, 3 dossiers)

| Page | Dossier de captures | Planche |
|---|---|---|
| `/bds-avocats/awwwards/` (accueil) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/home/planche.png` |
| `/bds-avocats/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/bds-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/bds-avocats-item/planche.png` |
| page 404 (`--crawl`, URL inexistante) | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bds-avocats-awwwards-revue2/404/planche.png` |

Note : `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (lues comme fichiers, « ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les réglages par défaut (1920 × 5280 px, 19 images chacune).

Pages crawlées par audit (6) : dont `/bds-avocats/awwwards/cabinet/` (non capturée par shoot, présente dans l'audit).

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 48 (img) | 56 (p) | 24 (p) |
| LCP mobile (ms) | 1748 (img) | 852 (p) | 208 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop) | 0 | 2 (téléphone, 135×23 px) | 1 (lien accueil, 128×20 px) |
| Cibles tactiles petites (mobile) | 0 | 2 (téléphone, 121×21 px) | 1 (128×20 px) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Mouvement en réduit (reduced.moving) | non | non | non |
| Texte masqué en réduit | 0 | 0 | 0 |
| Clavier : focus visible manquant | 0 | 0 | 0 |
| Clavier : focus invisible | 1 (`input` ; aucun focus visible) | 0 | 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans réaction | 0 | 1 cible sur 6 réagit `none` (« Didier D’Harveng » : `moves`, « +32 81 73 30 40 » : `none`) | 2 cibles `none` |

Notes de mesure (report.json) : FPS desktop mesurés sur GPU logiciel headless (plancher) ; mobile à ralentissement CPU x4 et 4G lente.

Fiche 404 : le titre et le H1 sont « Page introuvable · KYW », en-tête de la page de test.

## Audit (audit.mjs)

- 0 FAIL, 7 WARN.
- WARN répétitions de phrases (3 sur 2 pages, 1 sur 3) :
  - `/bds-avocats/awwwards/` : « Aucune fiche d’avocat ne cite cette matière parmi ses préférences. » (2×)
  - `/bds-avocats/awwwards/` : « Le cabinet la reprend dans sa liste : appelez le +32 81 73 30 40 . » (2×)
  - `/bds-avocats/awwwards/cabinet/` : « Droit de la famille (séparation, filiation, liquidation de régimes mat… » (2×)
  - `/bds-avocats/awwwards/cabinet/` : « Droit des biens (propriété, servitude, baux à loyers et baux commercia… » (2×)
  - `/bds-avocats/awwwards/cabinet/` : « Membre de la Conférence du jeune barreau » (3×)
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids le plus lourd : `/bds-avocats/awwwards/cabinet/`, ~703 Ko (HTML 5, JS 61 Ko gz, CSS 5 Ko gz, polices 70, images 562).

## Lignes FAIL

Aucune.

## Commandes exécutées

Build, serveur `serve.mjs dist --port 4502`, `shoot.mjs --crawl --nav`, `audit.mjs`, `planche.py` ×3, arrêt du serveur. Aucun fichier source modifié, aucun commit.
