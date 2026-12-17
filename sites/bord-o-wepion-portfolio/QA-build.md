# QA build : bord-o-wepion, variante portfolio

Passe : build · Phase : test · Rôle : captures

## Build

- Commande : `node scripts/build-site.mjs sites/bord-o-wepion-portfolio` (journal `.logs/bord-o-wepion-portfolio-build-build.log`)
- Résultat : exit 0, 7 pages construites, sitemap-index.xml créé, sortie `dist/bord-o-wepion/portfolio/`.

## Captures

Serveur local : `dist/` sur http://127.0.0.1:4501/ (arrêté après usage). Dossier : `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-portfolio-build/`.

Le shoot couvre 3 dossiers (home, carte via `bord-o-wepion-item`, 404). Les pages ecailler, histoire, reservation et terrasse ont été parcourues par l'audit, sans captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bord-o-wepion/portfolio/` | `.shots-bord-o-wepion-portfolio-build/home/` | `.shots-bord-o-wepion-portfolio-build/home/planche.png` |
| Carte `/carte/` | `.shots-bord-o-wepion-portfolio-build/bord-o-wepion-item/` | `.shots-bord-o-wepion-portfolio-build/bord-o-wepion-item/planche.png` |
| 404 | `.shots-bord-o-wepion-portfolio-build/404/` | `.shots-bord-o-wepion-portfolio-build/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes, 480 px de large, 19 images chacune).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau / mobile | 0,031 / 0,016 | 0,001 / 0 | 0 / 0 |
| LCP bureau (ms) | 80 (`span.nom__l1`) | 76 (`p.lead`) | 36 (`p`) |
| LCP mobile (ms) | 1056 (`span.nom__w`) | 888 (`p.lead`) | 228 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | aucune | aucune | bureau et mobile : « la page d'accueil » 128×20 |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation / bloqué | 12 / non | 12 / non | 3 / non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Titre | « Bord'O | Brasserie au bord de la Meuse, Wépion » | « La carte | Bord'O » | « Page introuvable · KYW » |
| H1 | « Bord'O Wépion » | « Soixante plats, du classique au lointain » | « Page introuvable » |

Les FPS bureau sont mesurés sur rendu logiciel headless (plancher, non représentatif). Le LCP mobile est mesuré à 4× de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

- Journal : `.logs/bord-o-wepion-portfolio-build-audit.log`
- 6 pages parcourues : accueil, carte, ecailler, histoire, reservation, terrasse.
- Résultat : **0 FAIL, 10 WARN**. Plus lourde page : `/bord-o-wepion/portfolio/terrasse/`, environ 538 Ko (4 HTML, 7 JS gz, 6 CSS gz, 41 polices, 480 images).
- Lignes WARN :
  - `/bord-o-wepion/portfolio/` : phrase répétée 6× « 12:00 à 14:30, 18:30 à 22:30 »
  - `/carte/` : phrase répétée 2× « 4 € la boule / 8 € les deux boules » ; répétée 6× « 12:00 à 14:30, 18:30 à 22:30 »
  - `/ecailler/` : phrase répétée 2× « 2 huîtres plates de Zélande 3/0 » ; répétée 6× « 12:00 à 14:30, 18:30 à 22:30 »
  - `/terrasse/`, `/histoire/`, `/reservation/` : phrase répétée 6× « 12:00 à 14:30, 18:30 à 22:30 »
  - site : pas de robots.txt ; pas de sitemap (l'audit ne voit pas le sitemap-index.xml créé par le build)

## Fichiers

- Aucun fichier source modifié, aucun commit.
- Fichiers générés : `.shots-bord-o-wepion-portfolio-build/`, `.logs/bord-o-wepion-portfolio-build-*.log`, `.logs/serve-portfolio.log`.
