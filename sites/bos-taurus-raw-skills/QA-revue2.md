# QA revue 2 — bos-taurus / raw-skills

Faits mesurés par shoot.mjs (--crawl --nav) et audit.mjs sur le build de `sites/bos-taurus-raw-skills` servi en local (port 4504). Pas d'analyse de design.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bos-taurus/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/home/planche.png` |
| Carte `/bos-taurus/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/bos-taurus-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/404/planche.png` |

Chaque planche : 4 colonnes, largeur 480 px, 19 images (d-*, m-*). Rapports : `report.json` dans chaque dossier, synthèse dans `/home/user/KYW-test-restaurant/.shots-bos-taurus-raw-skills-revue2/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast) |
| Violations axe sérieuses | 0 | 0 | 1 |
| Contraste « needs review » | 22 | 82 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 | 72 | 36 |
| LCP mobile (ms) | 1088 | 980 | 240 |
| FPS scroll desktop / mobile | 61 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché | 0 | 0 | 0 |
| Clavier : focus invisible / focus sans indicateur visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |

Détails utiles :
- Accueil : hover des CTA « Réserver une table » et « Toute la carte » modifie le style (backgroundColor, clipPath, translate ; textDecoration). Aucune animation au repos (`moving: false`).
- 404 : violation color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (minimum 4,5:1). Cible trop petite : lien « la page d'accueil » 128 × 20 px (desktop et mobile).
- 404 : le focus clavier sort de la page après le lien « Réalisé par » (`body: focus left the page`), ce qui est le comportement attendu en fin de tabulation.
- Accueil : 12 arrêts de tabulation, premier arrêt « Aller au contenu ». Carte : 12 arrêts, même premier arrêt.

## Audit (audit.mjs)

Résultat : **0 FAIL, 4 WARN**. Pages explorées : 4. Page la plus lourde : `/bos-taurus/raw-skills/`, environ 716 Ko (html 5, JS 1 gz, CSS 5 gz, polices 51, images 654).

WARN :
1. `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois « Du mardi au samedi, de 18 h à 22 h. »
2. `/bos-taurus/raw-skills/infos/` : phrase répétée 2 fois « Fermé le lundi et le dimanche. »
3. `site` : pas de robots.txt
4. `site` : pas de sitemap (audit), alors que le build a créé `sitemap-index.xml` dans `dist/`

## Build

Build OK (exit 0), 5 pages construites en 909 ms. Journal : `/home/user/KYW-test-restaurant/.logs/bos-taurus-raw-skills-revue2-build.log`.

## Notes de méthode

- Le mobile tourne à 4x de ralentissement CPU, 4G lente. Les chiffres mobile sont ceux qui comptent. Le FPS desktop est un plancher (rendu logiciel headless).
- La capture a relevé 3 pages, pas de page `infos` dans le crawl : le WARN 1 et 2 vient de l'audit, pas du shoot.
- Serveur arrêté (PID 7811).
- Aucun fichier source modifié, aucun commit.
