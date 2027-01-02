# QA build : sabai-sabai / raw-skills (passe build, phase test)

Faits uniquement. Source : `report.json` de chaque dossier de captures, `summary.json` et sortie de `audit.mjs`.
Serveur : `dist/` servi sur `http://127.0.0.1:4504/sabai-sabai/raw-skills/` (arrêté après la passe).

## Build

- `scripts/q.sh sabai-sabai-raw-skills-build-build` : exit 0, 5 pages construites en 983 ms.
- Journal : `/home/user/KYW-test-restaurant/.logs/sabai-sabai-raw-skills-build-build.log`

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-sabai-sabai-raw-skills-build/`

| Page | Dossier de captures | Planche | Nombre de fichiers |
|---|---|---|---|
| home (`/sabai-sabai/raw-skills/`) | `.shots-sabai-sabai-raw-skills-build/home/` | `.shots-sabai-sabai-raw-skills-build/home/planche.png` | 38 |
| sabai-sabai-item | `.shots-sabai-sabai-raw-skills-build/sabai-sabai-item/` | `.shots-sabai-sabai-raw-skills-build/sabai-sabai-item/planche.png` | 36 |
| 404 | `.shots-sabai-sabai-raw-skills-build/404/` | `.shots-sabai-sabai-raw-skills-build/404/planche.png` | 28 |

Planches : 1920 px de large, 19 vignettes chacune (4 colonnes de 480 px).
Le crawl d'audit a relevé 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`), mais `shoot.mjs --crawl` n'a produit de dossiers de captures que pour 3 pages (`home`, `sabai-sabai-item`, `404`). Aucune capture pour `/carte/`, `/maison/` et `/infos/`.

## Chiffres par page (report.json)

| Indicateur | home | sabai-sabai-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Contrastes à vérifier (axe) | 4 | 4 | 0 |
| LCP desktop (ms) | 112 | 68 | 36 |
| LCP mobile (ms) | 952 | 992 | 228 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| FPS défilement desktop / mobile | 61 / 60 | 60 / 60 | 61 / 61 |
| Pire trame desktop / mobile (ms) | 17 / 17 | 17 / 17 | 17 / 17 |
| Éléments hors ligne (offenders) | 0 | 0 | 0 |
| Focus clavier invisible | 1 (« OUVRIR LA CARTE ») | 1 (champ INPUT) | 0 |
| Focus clavier visible absent | 0 | 0 | 0 |
| Piège clavier (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Survol : contraste seul (colorOnly) | 1 | 0 | 0 |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |
| Animation au repos | non | non | non |

Le FPS desktop tourne en headless sur GPU logiciel (valeur plancher, selon le rapport). Le mobile est mesuré à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 13 WARN.
- WARN :
  - `/sabai-sabai/raw-skills/` : phrases répétées 2x (« Rue Marguerite Bervoets 59, 1190 Forest », « Tous les jours, de 12 h à 22 h 30 ») : 2 WARN.
  - `/sabai-sabai/raw-skills/carte/` : 1 tiret cadratin ou demi-cadratin dans le texte visible : 1 WARN.
  - `/sabai-sabai/raw-skills/carte/` : phrases répétées 2x (plats de la carte) : 7 WARN.
  - `/sabai-sabai/raw-skills/maison/` : meta description de 179 caractères (cible 50 à 160) : 1 WARN.
  - `/sabai-sabai/raw-skills/infos/` : phrase répétée 2x (« Rue Marguerite Bervoets 59, 1190 Forest ») : 1 WARN.
  - Site : pas de `robots.txt` ; pas de `sitemap` détecté par l'audit : 2 WARN.
- Le poids de la page la plus lourde (`/carte/`) est d'environ 782 Ko (718 Ko d'images, 45 polices).

## Fichiers

- Aucun fichier source modifié, aucun commit.
- Journaux : `/home/user/KYW-test-restaurant/.logs/sabai-sabai-raw-skills-build-*.log`
- Journal du serveur : `/home/user/KYW-test-restaurant/.logs/serve-raw-skills.log`
