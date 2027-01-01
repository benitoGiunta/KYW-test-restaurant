# QA build : de-vous-a-nous / raw-skills

Passe build, phase test. Faits seulement, extraits des report.json et de l'audit.
Serveur : `dist/` servi sur `http://127.0.0.1:4504/de-vous-a-nous/raw-skills/` (arrêté après la passe).

## Build

- `scripts/build-site.mjs sites/de-vous-a-nous-raw-skills` : exit 0, 5 pages construites, sitemap créé.
- Journal : `.logs/de-vous-a-nous-raw-skills-build-build.log`

## Captures

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-raw-skills-build/`

Le crawl de `shoot.mjs --crawl --nav` a produit 3 dossiers de pages (`summary.json` dans le même dossier).

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/de-vous-a-nous/raw-skills/` | `.shots-de-vous-a-nous-raw-skills-build/home/` | `.shots-de-vous-a-nous-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `.shots-de-vous-a-nous-raw-skills-build/de-vous-a-nous-item/` | `.shots-de-vous-a-nous-raw-skills-build/de-vous-a-nous-item/planche.png` |
| Page 404 (sonde `__shoot-missing-page-…`) | `.shots-de-vous-a-nous-raw-skills-build/404/` | `.shots-de-vous-a-nous-raw-skills-build/404/planche.png` |

Les planches ont été générées à 4 colonnes, 480 px, 19 images chacune (1920x5280). Le script `planche.py` affiche trois lignes « ignoré » (4, 480) : ce sont les valeurs des options, sans effet sur le résultat.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux) |
| Contrastes à vérifier (axe) | 35 | 22 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 128 | 68 | 40 |
| LCP mobile (ms) | 984 | 1016 | 240 |
| Élément LCP | `img.photo` | `img.photo` | `p` |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 3 / 3 | 7 / 7 | 1 / 1 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement premier arrêt clavier | non | non | n/a |
| Piège clavier | non | non | n/a |
| Survol sans changement | 0 | 0 | 2 |
| Survol : couleur seule | 2 | n/a | n/a |
| FPS défilement bureau / mobile | 60 / 61 | n/a | n/a |

Notes :
- Le FPS bureau est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le rapport le signale lui-même.
- Le mobile tourne avec ralentissement CPU x4 et 4G lente.
- Aucune animation en mouvement réduit (`idleMotion` : false sur l'accueil).

### Violation axe (page 404)

- `color-contrast` (sérieux), page `Page introuvable · KYW`.

### Survol sans changement (page 404)

- `h-01 a « la page d'accueil »`
- `h-02 a « Réalisé par »`

## Audit (`audit.mjs`, 4 pages crawlées)

- **FAIL : 0**
- **WARN : 6**
  - `missing twitter:card` sur `/de-vous-a-nous/raw-skills/`, `/carte/`, `/maison/`, `/infos/`
  - `no robots.txt` (site)
  - `no sitemap` (site) : le sitemap existe pourtant dans `dist/` (`sitemap-index.xml`), l'audit ne le trouve pas.
- Page la plus lourde : `/maison/`, environ 751 Ko (HTML 5, JS 1 gz, CSS 6 gz, polices 52, images 687).

Journal : `.logs/de-vous-a-nous-raw-skills-build-audit.log`

## Points relevés

- Le lien d'évitement n'est pas le premier arrêt clavier sur l'accueil et sur la carte (`skipLinkFirst` : false).
- 4 pages crawlées par l'audit, 2 pages réellement photographiées (accueil, carte), plus la sonde 404. `/maison/` et `/infos/` n'ont pas été photographiées dans cette passe.
