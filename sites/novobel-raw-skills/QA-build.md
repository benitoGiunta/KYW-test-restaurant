# QA build : novobel / raw-skills (phase test, passe build)

Faits seulement. Serveur : `dist/` servi sur `http://127.0.0.1:4504/novobel/raw-skills/` (arrêté après contrôle).

## Build

- `scripts/build-site.mjs sites/novobel-raw-skills` : exit 0, 6 pages construites, sitemap créé. Journal : `.logs/novobel-raw-skills-build-build.log`.

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/novobel/raw-skills/` | `.shots-novobel-raw-skills-build/home/` (40 fichiers) | `.shots-novobel-raw-skills-build/home/planche.png` |
| `/metier/` (dossier `novobel-item`) | `.shots-novobel-raw-skills-build/novobel-item/` (40 fichiers) | `.shots-novobel-raw-skills-build/novobel-item/planche.png` |
| Page 404 de sonde (`/__shoot-missing-page-…`) | `.shots-novobel-raw-skills-build/404/` (28 fichiers) | `.shots-novobel-raw-skills-build/404/planche.png` |

Écart : `shoot.mjs --crawl` annonce « 3 pages shot » ; `audit.mjs` a crawlé 5 pages (`/`, `/metier/`, `/projets/`, `/maison/`, `/contact/`). Les pages `/projets/`, `/maison/` et `/contact/` n'ont pas de dossier de captures. Le dossier `404` est une sonde de page absente, pas une page du site.

Planches : `planche.py` n'a pas reconnu `--colonnes` et `--largeur` (traités comme fichiers, avertissements « ignoré » dans le journal). Les planches sont sorties en 1920 × 5280 px avec 19 images chacune.

## Chiffres des report.json

| Mesure | Accueil | /metier/ | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 0 | 1 | — |
| LCP bureau (ms) | 100 | 64 | 36 |
| LCP mobile (ms, throttled) | 924 | 868 | 232 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 1 |
| Fluidité défilement mobile (fps, pire trame) | 61 (17 ms) | — | — |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | — |
| Clavier : lien d'évitement en premier | non | non | — |
| Clavier : piège de focus | non | non | — |

Détail des violations :
- Accueil et /metier/ : aucune violation axe grave.
- Page 404 : `color-contrast`, `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- /metier/ : 1 élément « contraste à vérifier » (non détaillé ici).

Note de l'outil : les mesures desktop sont faites sur rendu logiciel headless (plancher, pas une mesure matérielle). Les chiffres mobiles sont ceux qui comptent (4x ralentissement CPU, 4G lente).

Accueil : tabulation : le lien « Aller au contenu » est bien le premier arrêt, mais `skipLinkFirst` vaut `false` dans le rapport (à vérifier : l'ordre de la première cible enregistrée diffère). Ordre des arrêts relevé : « Aller au contenu », « Novobel, accueil », « Le métier », « Projets », « La maison », « Contact », etc.

## Audit (`audit.mjs`, 5 pages crawlées)

- FAIL : 0
- WARN : 7
  - `missing twitter:card` sur `/`, `/metier/`, `/projets/`, `/maison/`, `/contact/` (5)
  - `no robots.txt` (site)
  - `no sitemap` (site ; le sitemap est pourtant créé par le build dans `sites/novobel-raw-skills/dist`, à vérifier au chemin servi)

Journal : `.logs/novobel-raw-skills-build-audit.log`. Captures : `.logs/novobel-raw-skills-build-shoot.log`.

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
