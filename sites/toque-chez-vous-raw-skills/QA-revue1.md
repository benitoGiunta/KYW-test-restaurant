# QA revue 1 — toque-chez-vous / raw-skills

Faits extraits des `report.json` et de l'audit. Pas d'analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/home/planche.png` |
| Menus `/toque-chez-vous/raw-skills/menus/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/toque-chez-vous-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue1/404/planche.png` |

Les planches ont 4 colonnes de 480 px (1920 x 5280). Le script `scripts/planche.py` a imprimé « ignoré » pour les valeurs `4` et `480` des options : la sortie a bien la largeur attendue.

## Chiffres par page

| Mesure | Accueil | Menus | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast x2 nœuds) |
| Violations axe sérieuses | 0 | 0 | 1 |
| Contrastes « à vérifier » (axe) | 27 | 46 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 128 | 84 | 44 |
| LCP mobile (ms, throttled) | 952 | 1464 | 248 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (offenders, desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Éléments GL cachés | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Changement au survol absent (noHoverChange) | 0 | 0 | 2 |
| FPS desktop (défilement) | 61 | 61 | 61 |

Détail axe : la page Accueil et la page Menus ont zéro violation. Sur la page 404, la violation est `color-contrast` (2 nœuds).

Ordre de tabulation (accueil, 12 arrêts) : lien « Aller au contenu », logo/accueil, Menus, Cadeaux, Le chef, Devis & contact, Devis (nouvel onglet), Demander un devis (nouvel onglet), Voir les menus, Son parcours, Le menu complet et les cadeaux, Demander un devis (nouvel onglet). Le premier arrêt est le lien « Aller au contenu ».

## Audit (`audit.mjs`)

- FAIL : aucun.
- WARN : 4.
  1. `/toque-chez-vous/raw-skills/menus/` : phrase répétée 2 fois, « Patates douces confites, sésame et pistaches ».
  2. `/toque-chez-vous/raw-skills/devis/` : phrase répétée 2 fois, « Pas d'horaires d'ouverture : chaque prestation se fixe sur devis. ».
  3. Site : pas de `robots.txt`.
  4. Site : pas de `sitemap`.
- Pages crawlées : 5. Page la plus lourde : `/toque-chez-vous/raw-skills/chef/`, environ 371 KB (html 4, JS 1 gz, CSS 5 gz, polices 49, images 312).

## Build

- `scripts/build-site.mjs` : sortie 0, 6 pages construites, `dist/toque-chez-vous/raw-skills/`.
