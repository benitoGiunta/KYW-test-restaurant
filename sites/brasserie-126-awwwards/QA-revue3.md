# QA revue 3 — brasserie-126 (awwwards)

Source : build `scripts/build-site.mjs` (exit 0, 5 pages, `dist/brasserie-126/awwwards/`), serveur statique local port 4502, captures `.claude/skills/awwwards/scripts/shoot.mjs --crawl --nav`, audit `audit.mjs`. Faits uniquement, sans analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/awwwards/` | `.shots-brasserie-126-awwwards-revue3/home/` | `.shots-brasserie-126-awwwards-revue3/home/planche.png` |
| Carte `/carte/` | `.shots-brasserie-126-awwwards-revue3/brasserie-126-item/` | `.shots-brasserie-126-awwwards-revue3/brasserie-126-item/planche.png` |
| 404 (page inexistante) | `.shots-brasserie-126-awwwards-revue3/404/` | `.shots-brasserie-126-awwwards-revue3/404/planche.png` |

Chaque dossier contient 19 captures (d-, h-, k-, m-, r-) et `report.json`. Le crawl de l'audit a relevé 4 pages ; le shoot a capturé 3 pages (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 30 | 0 |
| CLS desktop / mobile | 0 / 0,01 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 136 / 2236 | 48 / 2040 | 32 / 220 |
| LCP mobile, élément | `p.hero__faits` | `img` | `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Cibles tactiles trop petites (desktop) | 0 | 0 | 1 (même lien) |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | oui (« Aller au contenu ») | oui | non |
| Focus bloqué (stuck) | non | non | non |
| Arrêts clavier | 12 | 12 (dernier : focus sorti de la page) | 3 (dernier : focus sorti de la page) |
| Cibles au survol | 7 | 7 | 2 |
| FPS / frame max desktop | non mesuré (null) | non mesuré (null) | non mesuré (null) |

Notes :
- Accueil : 12 arrêts clavier, du lien d'évitement aux liens du pied de page (« Itinéraire sur Google Maps »).
- Carte : arrêts clavier identiques à l'accueil, plus « Facebook » et « Réalisé par » ; le dernier arrêt est « body: focus left the page ».
- 404 : la violation `color-contrast` (serious, 2 nœuds) et la cible trop petite concernent le lien « la page d'accueil ».
- Préférences « reduced motion » : les champs `hiddenText` et `moving` sont présents sur les trois pages (valeurs non relevées).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build a pourtant écrit `sitemap-index.xml` dans `sites/brasserie-126-awwwards/dist`, voir `.logs/brasserie-126-awwwards-revue3-build.log`)
- Poids de la page la plus lourde (`/brasserie-126/awwwards/`) : ~200 Ko ; HTML 4, JS 61 (gz), CSS 6 (gz), fonts 80, images 49.

## Journaux

- `.logs/brasserie-126-awwwards-revue3-build.log`
- `.logs/brasserie-126-awwwards-revue3-shoot.log`
- `.logs/brasserie-126-awwwards-revue3-audit.log`
- `.logs/brasserie-126-awwwards-revue3-planche-*.log`
