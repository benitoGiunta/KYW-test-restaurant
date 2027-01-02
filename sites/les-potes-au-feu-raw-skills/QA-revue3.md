# QA revue 3 — les-potes-au-feu / raw-skills

Faits seulement (passe revue3, phase test). Build : `dist/les-potes-au-feu/raw-skills/`, servi en local sur le port 4504 puis arrêté.

## Build

- `scripts/build-site.mjs sites/les-potes-au-feu-raw-skills` : exit 0, 5 pages construites. Journal : `.logs/les-potes-au-feu-raw-skills-revue3-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-potes-au-feu/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/les-potes-au-feu-item/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/les-potes-au-feu-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue3/404/planche.png` |

- Le crawl (`shoot.mjs --crawl --nav`) n'a produit que 3 dossiers. Les pages `/les-potes/` et `/infos/` sont listées par l'audit mais n'ont pas de dossier de captures.
- Les planches ont été faites avec `scripts/planche.py`. Le script ignore les options `--colonnes` et `--largeur` (elles sont lues comme des fichiers, d'où « ignoré 4 » et « ignoré 480 » dans les journaux). Résultat : planches de 1920 px de large, 19 images chacune. Journaux : `.logs/les-potes-au-feu-raw-skills-revue3-planche-*.log`.

## Mesures par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 (`color-contrast` x2, sérieux, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe « à vérifier » (contraste) | 22 | 21 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 (img) | 68 (h1) | 32 (p) |
| LCP mobile (ms, 4G lente) | 1876 (img) | 1276 | 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | « voir les formules » 111x23 | aucune | « la page d'accueil » 128x20 |
| Stabilisation desktop / mobile (ms) | 2550 / 4013 | 2323 / 3395 | 2164 / 2337 |
| FPS défilement desktop / mobile | 61 / 60 | 60 / 60 | 60 / 61 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol : changement couleur seul | 1 (« voir les formules ») | 1 | 0 |
| Mouvement au repos (reduced-motion) | non | non | non |
| Texte caché (reduced-motion) | 0 | 0 | 0 |
| Animation sans interaction (idle) | oui, en haut de page | non | non |

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles LCP et FPS sont ceux qui comptent (4x ralentissement CPU, 4G lente).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- Pages crawlées : 4 (`/`, `/carte/`, `/les-potes/`, `/infos/`). Poids de la page la plus lourde : `/` ~590 Ko (images 525 Ko, polices 52 Ko).
- WARN :
  1. `/les-potes-au-feu/raw-skills/` : 2 tirets cadratins ou demi-cadratins dans le texte visible.
  2. `/les-potes-au-feu/raw-skills/carte/` : 2 tirets.
  3. `/les-potes-au-feu/raw-skills/les-potes/` : 2 tirets.
  4. `/les-potes-au-feu/raw-skills/infos/` : 12 tirets.
  5. Site : pas de `robots.txt`.
  6. Site : pas de `sitemap`.

Journal : `.logs/les-potes-au-feu-raw-skills-revue3-audit.log`. Journal du crawl : `.logs/les-potes-au-feu-raw-skills-revue3-shoot.log`.

## Lignes FAIL

Aucune.

## Incidents de l'exécution

- Premier lancement du serveur local : arrêt immédiat, « connection refused » sur toutes les captures. Relancé détaché (`setsid nohup`), il répond en 200. Le PID retenu est dans `.logs/serve-raw-skills.pid` (il s'agit de l'ancien PID, le serveur relancé n'a pas été réinscrit) ; le serveur a été arrêté par `pkill -f "serve.mjs dist --port 4504"`.
- Le hook de sobriété a refusé un `curl -s -o` hors enveloppe. Relancé via `scripts/q.sh`.
