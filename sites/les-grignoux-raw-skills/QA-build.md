# QA build : les-grignoux / raw-skills

Passe : build · Phase : test · Variante : raw-skills
Build : `scripts/build-site.mjs sites/les-grignoux-raw-skills` exit 0 (5 pages, sortie `dist/les-grignoux/raw-skills/`).
Serveur de test : `dist` sur `http://127.0.0.1:4504/les-grignoux/raw-skills/` (arrêté après la passe).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| accueil | `/les-grignoux/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/home/planche.png` |
| carte | `/les-grignoux/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/les-grignoux-item/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/les-grignoux-item/planche.png` |
| 404 (URL inexistante, voulue par le crawl) | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/404/planche.png` |

Planches : 4 colonnes, largeur 480 px, 19 images chacune. Résumé de capture : `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | color-contrast ×1 nœud (serious) | color-contrast ×13 nœuds (serious) | color-contrast ×2 nœuds (serious) |
| Axe : à revoir (contraste) | 21 | 8 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 984 | 72 / 860 | 36 / 244 |
| Load desktop / mobile (ms) | 40 / 955 | 41 / 856 | 31 / 420 |
| Settled desktop (ms) | 2529 | 2237 | 2160 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (WebGL) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 61 | 60 / 61 | 61 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Hover : réactions (couleur / déplacement / pixels / aucune) | 2 / 2 / 3 / 0 | 3 / 2 / 1 / 1 | 0 / 0 / 0 / 2 |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |

Détail des violations axe (color-contrast) :
- accueil : `.surtitre--clair` (#80b539 sur #4c6971, 2.4:1, requis 4.5:1).
- carte : 13 nœuds dans `#bieres-au-fut` (ex. `.generique__detail`, #d8dbd4 sur #4c6971, 4.2:1, requis 4.5:1).
- 404 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4.36:1, requis 4.5:1).

Cible tactile petite sur 404 : « la page d'accueil » (128x20 px), desktop et mobile.

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN. Pages crawlées : 4 (la maison, la carte et accueil, plus infos).
- WARN `/les-grignoux/raw-skills/infos/` : 14 tirets em/en dans le texte visible.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.
- Page la plus lourde : `/les-grignoux/raw-skills/la-maison/`, ~258 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 59, images 188).

Écart constaté : l'audit crawle 4 pages, la capture n'en a produit que 3 dossiers (accueil, carte, 404). Pas de capture pour `/infos/` ni `/la-maison/`.
