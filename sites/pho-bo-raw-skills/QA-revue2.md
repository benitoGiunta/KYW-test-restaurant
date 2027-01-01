# QA revue 2 : pho-bo / raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design. Site servi en local sur `http://127.0.0.1:4504/pho-bo/raw-skills/` (serveur arrêté après les captures).

## Build

- `scripts/q.sh pho-bo-raw-skills-revue2-build` : exit 0, 5 pages construites, sortie dans `dist/pho-bo/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pho-bo/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/home/planche.png` |
| Carte `/pho-bo/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/pho-bo-item/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/pho-bo-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-revue2/404/planche.png` |

- Le crawl annonce 4 pages (dont `/pho-bo/raw-skills/infos/`), mais `shoot.mjs` n'a produit que 3 dossiers de pages (home, carte, 404). Pas de capture de `infos/` dans ce run.
- `planche.py` : les options `--colonnes` et `--largeur` ne sont pas lues par le script (elles sont comptées comme fichiers source, « ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les réglages par défaut, 1920 px de large, 19 images chacune.

## Mesures par page (`report.json`)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 28 | 104 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 140 (img) | 116 (`section#pho.rubrique`) | 52 (p) |
| LCP mobile (ms, throttled) | 1628 (img) | 1240 (`img.ouverture__photo`) | 248 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors-cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments masqués GL (desktop) | aucun | aucun | aucun |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Mobile : mode ralenti (throttled) | oui | oui | oui |

- Clavier sur la page 404 : arrêts « la page d'accueil », « Réalisé par », puis sortie du document. Pas de lien « Aller au contenu » sur cette page (le lien d'évitement n'est présent que sur l'accueil et la carte).
- Les notes du rapport précisent que les FPS desktop sont mesurés sur GPU logiciel (plancher, non représentatif) et que les chiffres mobiles à retenir sont `vitals` et `scrollFps` (CPU x4, 4G lente).

## Audit (`audit.mjs`)

- 4 pages explorées, poids le plus lourd : `/pho-bo/raw-skills/carte/`, ~770 Ko (HTML 7, JS 1 gz, CSS 5 gz, polices 41, images 715).
- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/pho-bo/raw-skills/infos/`, 6 tirets cadratins ou demi-cadratins dans le texte visible.
- WARN 2 : site, pas de `robots.txt`.
- WARN 3 : site, pas de `sitemap`.

Journaux : `.logs/pho-bo-raw-skills-revue2-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.
