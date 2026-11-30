# QA build — coulisses-de-namur / portfolio

Build : `sites/coulisses-de-namur-portfolio` → `dist/coulisses-de-namur/portfolio/` (exit 0, 7 pages, sitemap-index généré).
Serveur local : `dist` sur http://127.0.0.1:4501/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/coulisses-de-namur/portfolio/`) | `.shots-coulisses-de-namur-portfolio-build/home/` | `.shots-coulisses-de-namur-portfolio-build/home/planche.png` |
| carte (`/carte/`, dossier `coulisses-de-namur-item`) | `.shots-coulisses-de-namur-portfolio-build/coulisses-de-namur-item/` | `.shots-coulisses-de-namur-portfolio-build/coulisses-de-namur-item/planche.png` |
| 404 | `.shots-coulisses-de-namur-portfolio-build/404/` | `.shots-coulisses-de-namur-portfolio-build/404/planche.png` |

Note : `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de pages (home, coulisses-de-namur-item, 404). Les pages formules, histoire, salle et reservation (crawlées par l'audit) n'ont pas de dossier de captures.

## Chiffres par page (report.json / summary.json)

| Métrique | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| axe contrastNeedsReview | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 72 (span) | 56 (p.lead) | 28 (p) |
| LCP mobile (ms) | 1032 (span) | 1056 (p.lead) | 216 (p) |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 | 0 | 1 (`la page d'accueil` 128x20) |
| Texte caché en reduced motion | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Hover sans changement | 0 | 0 | 2 |
| Color-only (indicateurs) | 5 | 0 | 0 |
| Mouvement au repos (idleMotion) | oui | oui | non |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Temps d'apparition du hero (ms) | 3629 | — | — |

Clavier : la première cible de tabulation de home et carte est le lien « Aller au contenu » (détail dans `keyboard` des report.json). Sur 404, le premier arrêt est « la page d'accueil », puis « Réalisé par ».

## Audit (audit.mjs, 6 pages crawlées)

- Résultat : **0 FAIL, 29 WARN**.
- Répartition des WARN :
  - 27 × « sentence repeated 2x » (sur `/`, `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/`) : phrases répétées identiques, dont « Midi et soir, du mardi au samedi » (6 pages), « Détail et prix sur la page Facebook du restaurant. » (2 pages), les intitulés de plats de la home (6 WARN) et « Retrait le 24 décembre, commande avant le 21 (année à confirmer) » (formules).
  - 1 × « no robots.txt » (site)
  - 1 × « no sitemap » (site ; le build a pourtant généré `sitemap-index.xml` dans `sites/coulisses-de-namur-portfolio/dist`, à vérifier par l'audit contre la racine servie)
- Poids de la page la plus lourde : `/salle/` ~436 KB (html 3, JS 62 KB gz, CSS 5 KB gz, fonts 111, images 254).

## Points relevés (faits)

- 1 violation axe serious : `color-contrast` sur la page 404 (2 nœuds).
- 1 cible tactile de 128x20 px sur la 404.
- Hover sans changement : 2 sur la 404.
- Build : 7 pages construites, aucune erreur de build.
