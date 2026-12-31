# QA revue 2 — yummy-ramen / raw-skills (faits)

Build : `sites/yummy-ramen-raw-skills` → `dist/yummy-ramen/raw-skills/` (exit 0, 5 pages).
Serveur local : port 4504, arrêté après captures. Captures : `.shots-yummy-ramen-raw-skills-revue2/`.

## Pages capturées (shoot.mjs)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yummy-ramen/raw-skills/` | `.shots-yummy-ramen-raw-skills-revue2/home/` (report.json, captures d-, m-, h-, k-, r-) | `.shots-yummy-ramen-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` | `.shots-yummy-ramen-raw-skills-revue2/yummy-ramen-item/` | `.shots-yummy-ramen-raw-skills-revue2/yummy-ramen-item/planche.png` |
| 404 (page inexistante) | `.shots-yummy-ramen-raw-skills-revue2/404/` | `.shots-yummy-ramen-raw-skills-revue2/404/planche.png` |

Note : le shoot n'a pas produit de dossier pour `/esprit/` et `/infos/`, que l'audit a crawlés (4 pages crawlées).
`.shots-yummy-ramen-raw-skills-revue2/summary.json` liste les 3 pages.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contraste à vérifier 22) | 0 (serious 0, contraste à vérifier 86) | 1 (serious 1 : `color-contrast`, 2 nœuds `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| LCP desktop | 96 ms | 68 ms | 32 ms |
| CLS desktop | 0 | 0,002 | 0 (non relevé) |
| LCP mobile (throttled) | 1048 ms (`p.surtitre`) | 724 ms | 216 ms |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêts clavier (tab stops) | 12 | 12 | 3 |
| Lien d'évitement en premier arrêt clavier | non (`skipLinkFirst: false`) | non relevé | non relevé |
| H1 | « Yummy Ramen » | « La carte, numéro par numéro » | « Page introuvable » |

Mesures de scroll FPS desktop (accueil) : 60 fps, pire trame 33 ms (rendu logiciel headless, plancher seulement).
Hover : 7 cibles mesurées sur l'accueil (h-01 à h-07).

## Audit (audit.mjs)

Lignes FAIL : aucune (0 FAIL, 7 WARN).

WARN (7) :
- `/yummy-ramen/raw-skills/` : 5 tirets em/en dans le texte visible.
- `/yummy-ramen/raw-skills/carte/` : 3 tirets em/en.
- `/yummy-ramen/raw-skills/esprit/` : 3 tirets em/en.
- `/yummy-ramen/raw-skills/infos/` : 5 tirets em/en.
- `/yummy-ramen/raw-skills/infos/` : phrase répétée 2 fois, « Rue de Bruxelles 26, 5000 Namur ».
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Journaux : `.logs/yummy-ramen-raw-skills-revue2-{build,shoot,audit,planche-*}.log`.
