# QA revue 2 — kolanta / portfolio (phase test)

Build : `sites/kolanta-portfolio` → `dist/kolanta/portfolio/` (exit 0, 6 pages, journal `.logs/kolanta-portfolio-revue2-build.log`).
Serveur local : `dist/` sur 127.0.0.1:4501, arrêté après usage.
Captures : `.shots-kolanta-portfolio-revue2/<page>/` (report.json + d-*/m-*/h-*/k-* PNG). Dossier `summary.json` à la racine.

## Pages et captures

| Page (URL) | Dossier de captures | Planche |
|---|---|---|
| `/kolanta/portfolio/` (accueil) | `.shots-kolanta-portfolio-revue2/home/` | `.shots-kolanta-portfolio-revue2/home/planche.png` |
| `/kolanta/portfolio/carte/` (dossier `kolanta-item`) | `.shots-kolanta-portfolio-revue2/kolanta-item/` | `.shots-kolanta-portfolio-revue2/kolanta-item/planche.png` |
| 404 (`/__shoot-missing-page-*`) | `.shots-kolanta-portfolio-revue2/404/` | `.shots-kolanta-portfolio-revue2/404/planche.png` |

Nombre de captures : 13 desktop (`d-*`) et 6 mobile (`m-*`) par dossier. Le dossier `home` contient en plus 14 fichiers `h-*` (hover) et 4 fichiers `k-*` (focus clavier).
Limite : l'option `--crawl` a listé 5 pages (`/`, `carte`, `emporter`, `histoire`, `reservation`) mais n'a produit des captures que pour 3 dossiers (accueil, carte, 404). Les pages `emporter`, `histoire` et `reservation` n'ont pas de dossier de captures.
Planches : `planche.py` a ignoré les arguments `--colonnes 4 --largeur 480` (lus comme des fichiers, avertissements « ignoré »). Les planches sont sorties en 1920 px de large (4 colonnes × 480 px), 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| axe contrastNeedsReview | 143 | 340 | 0 |
| LCP desktop | 176 ms (h1.hero__nom) | 132 ms (img) | 100 ms (p) |
| LCP mobile (throttled) | 1268 ms (h1.hero__nom) | 2384 ms (img) | 228 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier (stops) | 12 | 12 | 3 |
| Hover : colorOnly / covered / noHoverChange | 1 / 0 / 1 | 0 / 0 / 0 | 0 / 0 / 2 |
| Cibles hover testées | 7 | 7 | 2 |
| Reduced motion : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| H1 (desktop et mobile) | « Ko Lanta » | « La carte » | « Page introuvable » |

Détail des éléments signalés :
- Accueil, hover `colorOnly` : `h-04 a "Voir la carte complète et les menus A et"`.
- Accueil, hover `noHoverChange` : `h-02 a "Voir la carte complète"`.
- 404, axe `color-contrast` (serious) : 2 nœuds.
- 404, hover `noHoverChange` : `h-01 a "la page d'accueil"`, `h-02 a "Réalisé par"`.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**. Poids de la page la plus lourde : ~1672 KB (images 1545 KB, fonts 54 KB, JS 61 KB gz, CSS 7 KB gz).

WARN :
1. `/kolanta/portfolio/` : phrase répétée 4 fois : « 12h00 à 14h30, 18h30 à 22h30 ».
2. `/kolanta/portfolio/carte/` : même phrase, 2 fois.
3. `/kolanta/portfolio/emporter/` : même phrase, 2 fois.
4. `/kolanta/portfolio/histoire/` : même phrase, 2 fois.
5. `/kolanta/portfolio/reservation/` : même phrase, 4 fois.
6. site : pas de robots.txt.
7. site : pas de sitemap.

Journal : `.logs/kolanta-portfolio-revue2-audit.log`.
