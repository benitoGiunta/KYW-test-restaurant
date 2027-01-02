# QA revue 2 — pepite / raw-skills (faits)

Build : `sites/pepite-raw-skills` → `dist/pepite/raw-skills/` (6 pages, exit 0). Journal : `.logs/pepite-raw-skills-revue2-build.log`.
Serveur statique : port 4504 (arrêté).
Captures : `.shots-pepite-raw-skills-revue2/<page>/` ; planches : `.shots-pepite-raw-skills-revue2/<page>/planche.png`.
Journal shoot : `.logs/pepite-raw-skills-revue2-shoot.log` ; audit : `.logs/pepite-raw-skills-revue2-audit.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pepite/raw-skills/` | `.shots-pepite-raw-skills-revue2/home/` | `.shots-pepite-raw-skills-revue2/home/planche.png` |
| Carte `/pepite/raw-skills/carte/` | `.shots-pepite-raw-skills-revue2/pepite-item/` | `.shots-pepite-raw-skills-revue2/pepite-item/planche.png` |
| 404 (page inconnue) | `.shots-pepite-raw-skills-revue2/404/` | `.shots-pepite-raw-skills-revue2/404/planche.png` |

Le shoot a capturé 3 pages ; l'audit indique 5 pages explorées. Les 2 autres pages du build ne sont pas dans les captures.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » | 29 | 30 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 160 | 68 | 36 |
| LCP mobile (ms, throttlé) | 1192 | 916 | 244 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés WebGL | 0 | 0 | 0 |
| FPS au scroll desktop | 61 | 61 | 60 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non |
| Hover avec changement | 7 cibles | 7 cibles | 2 cibles, sans changement |

Tabulation clavier, accueil : lien « Aller au contenu » en premier, puis navigation, CTA, liens de contenu et téléphone.
Page 404 : la tabulation sort de la page après « Réalisé par » (`body: focus left the page`).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- Poids de la page la plus lourde (`/pepite/raw-skills/`) : ~674 KB ; 4 HTML, 1 JS (gz), 6 CSS (gz), 36 polices, 627 images.
