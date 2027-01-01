# QA build : six-boulettes / raw-skills

Passe : build · Phase : test · Rôle : captures

Build : `scripts/build-site.mjs sites/six-boulettes-raw-skills` exit 0, sortie `dist/six-boulettes/raw-skills/`, 5 pages construites (1,81 s).
Serveur local : port 4504 (arrêté après usage). Premier essai de capture fait pendant que le serveur n'était pas encore lancé (ERR_CONNECTION_REFUSED) : il est remplacé par la capture du second essai, seule retenue.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/six-boulettes/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/home/planche.png` (1920 x 5280, 19 images) |
| carte (`/six-boulettes/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/six-boulettes-item/planche.png` (1920 x 5280, 19 images) |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-raw-skills-build/404/planche.png` (1920 x 5280, 19 images) |

Note : `planche.py` a lu `4` et `480` comme noms de fichiers (« ignoré ») ; les flags `--colonnes`/`--largeur` n'ont donc pas été pris en compte. Les planches sont sorties quand même, à la largeur par défaut.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 1 (color-contrast, serious, 7 nœuds) | 1 (color-contrast, serious, 2 nœuds) |
| axe : contrastNeedsReview | 10 | 4 | 0 |
| LCP desktop (ms) | 124 | 156 | 76 |
| LCP mobile (ms) | 1296 | 1108 | 308 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Load desktop / mobile (ms) | 82 / 1208 | 105 / 1062 | 40 / 469 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 61 | 60 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol : couleur seule / sans changement | 2 / 0 | 2 / 0 | 0 / 2 |

Détail des violations axe :
- carte : `.bols__item:nth-child(1..4) > p:nth-child(3)`, texte `#b3321c` sur `#e8d8ca`, 4,45:1 (minimum 4,5:1).
- 404 : `.kyw-footer__note` et `span`, texte `#6b787d` sur `#fbfaf8`, 4,36:1 (minimum 4,5:1).

Remarque : le lien d'évitement (« Aller au contenu ») est présent mais n'est pas le premier arrêt de tabulation sur les trois pages (`skipLinkFirst: false`).

## Audit (`audit.mjs`)

Le crawl de l'audit a trouvé 4 pages (home, carte, maison, infos) ; les captures couvrent 3 pages (home, carte, 404).

- FAIL : 0
- WARN : 8
  - `/six-boulettes/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/six-boulettes/raw-skills/carte/` : 2 tirets em/en dans le texte visible
  - `/six-boulettes/raw-skills/maison/` : meta description de 184 caractères (cible 50 à 160)
  - `/six-boulettes/raw-skills/maison/` : 2 tirets em/en dans le texte visible
  - `/six-boulettes/raw-skills/infos/` : meta description de 183 caractères (cible 50 à 160)
  - `/six-boulettes/raw-skills/infos/` : 12 tirets em/en dans le texte visible
  - site : pas de robots.txt
  - site : pas de sitemap

Journaux : `/home/user/KYW-test-restaurant/.logs/six-boulettes-raw-skills-build-*.log`.
