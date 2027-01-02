# QA build : le-ponti-2 / raw-skills

Faits seulement, extraits des captures et de l'audit. Build : `dist/le-ponti-2/raw-skills/`, sans erreur (exit 0, 5 pages).
Serveur : `http://127.0.0.1:4504/le-ponti-2/raw-skills/` (arrêté après les mesures).

## Captures par page

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-build/`

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/le-ponti-2/raw-skills/` | `.shots-le-ponti-2-raw-skills-build/home/` | `.shots-le-ponti-2-raw-skills-build/home/planche.png` |
| Carte `/le-ponti-2/raw-skills/carte/` | `.shots-le-ponti-2-raw-skills-build/le-ponti-2-item/` | `.shots-le-ponti-2-raw-skills-build/le-ponti-2-item/planche.png` |
| 404 | `.shots-le-ponti-2-raw-skills-build/404/` | `.shots-le-ponti-2-raw-skills-build/404/planche.png` |

Le crawl n'a capturé que ces 3 pages. Les pages `/maison/` et `/infos/` apparaissent dans l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 104 | 84 | 32 |
| LCP mobile throttlé (ms) | 1176 | 1068 | 252 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 | 0 | 0 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128x20) |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Hover sans changement | 0 | 0 | 2 |
| FPS défilement desktop | 60 | 60 | 61 |

Détail axe 404 : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4.36:1 (seuil 4.5:1).
Axe « needs review » (contraste, non bloquant) : accueil 37, carte 12.

Le clavier de l'accueil et de la carte commence par le lien « Aller au contenu ». Le champ `skipLinkFirst` vaut `false` sur les trois pages.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 8
  - `/le-ponti-2/raw-skills/` : 4 tirets em/en dans le texte visible
  - `/le-ponti-2/raw-skills/` : phrase répétée 2 fois (« Du mardi au dimanche, 11 h 30 – 14 h 30 et 18 h – 21 h 30 · fermé le l… »)
  - `/le-ponti-2/raw-skills/carte/` : 2 tirets em/en
  - `/le-ponti-2/raw-skills/maison/` : 2 tirets em/en
  - `/le-ponti-2/raw-skills/infos/` : 14 tirets em/en
  - `/le-ponti-2/raw-skills/infos/` : phrase répétée 2 fois (« Avenue du Bourgmestre Jean Materne 87 5100 Jambes (Namur) »)
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

Poids de la page la plus lourde : environ 337 Ko (HTML 5, JS 1 gz, CSS 7 gz, 45 polices, 279 images).

Journaux : `.logs/le-ponti-2-raw-skills-build-build.log`, `.logs/le-ponti-2-raw-skills-build-shoot.log`, `.logs/le-ponti-2-raw-skills-build-audit.log`.
