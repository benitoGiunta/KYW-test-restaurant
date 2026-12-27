# QA revue 3 : don-dino / raw-skills (captures, audit)

Build : `sites/don-dino-raw-skills` → `dist/don-dino/raw-skills/` (OK, 5 pages). Serveur local 127.0.0.1:4504 (arrêté après contrôle).

Captures : `/home/user/KYW-test-restaurant/.shots-don-dino-raw-skills-revue3/`
Synthèse machine : `/home/user/KYW-test-restaurant/.shots-don-dino-raw-skills-revue3/summary.json`

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/don-dino/raw-skills/`) | `.shots-don-dino-raw-skills-revue3/home/` | `.shots-don-dino-raw-skills-revue3/home/planche.png` |
| Fiche carte (`/carte/`) | `.shots-don-dino-raw-skills-revue3/don-dino-item/` | `.shots-don-dino-raw-skills-revue3/don-dino-item/planche.png` |
| 404 | `.shots-don-dino-raw-skills-revue3/404/` | `.shots-don-dino-raw-skills-revue3/404/planche.png` |

## Chiffres par page

| Mesure | Accueil | Carte (don-dino-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non |
| LCP desktop (ms, élément) | 96 (img) | 84 (img) | 32 (p) |
| LCP mobile (ms, élément) | 932 (img) | 1604 (img) | 220 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile | 61 / 60 | 60 / 61 | 60 / 61 |
| Violations axe sérieuses | 0 | 0 | 1 (color-contrast x2) |
| Cibles tactiles petites | 5 | 4 | 1 |
| Lien d'évitement en premier | non | non | non |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 |
| Information par couleur seule | 2 | 0 | 0 |
| Mouvement avec réduction demandée | non | non | non |
| Animation au repos | non | non | non |

Remarques factuelles : l'accueil a un héros stabilisé à 2 976 ms ; WebGL absent sur l'accueil (`glOn` false).

## Audit (`audit.mjs`, 4 pages crawlées)

Résultat : **0 FAIL, 6 WARN**.

- WARN `/don-dino/raw-skills/` : 2 tirets em/en dans le texte visible
- WARN `/don-dino/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- WARN `/don-dino/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- WARN `/don-dino/raw-skills/infos/` : 16 tirets em/en dans le texte visible
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Poids : page la plus lourde `/carte/`, environ 546 KB (images 484 KB, polices 46 KB).

Note : la page `/maison/` et la page `/infos/` ont été crawlées par l'audit mais n'ont pas de dossier de captures (le shoot n'a capturé que 3 pages : accueil, carte, 404).
