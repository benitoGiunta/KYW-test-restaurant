# QA build : cote-meuse / raw-skills

Build : `scripts/build-site.mjs` exit 0 (5 pages, `dist/cote-meuse/raw-skills/`). Serveur local port 4504, arrêté après capture. Faits uniquement, sans analyse de design.

## Pages capturées

| Page | Dossier captures | Planche | Note |
|---|---|---|---|
| / (home) | `.shots-cote-meuse-raw-skills-build/home/` | `.shots-cote-meuse-raw-skills-build/home/planche.png` | |
| /carte/ | `.shots-cote-meuse-raw-skills-build/cote-meuse-item/` | `.shots-cote-meuse-raw-skills-build/cote-meuse-item/planche.png` | dossier nommé cote-meuse-item |
| 404 | `.shots-cote-meuse-raw-skills-build/404/` | `.shots-cote-meuse-raw-skills-build/404/planche.png` | |
| /le-bateau/, /infos/ | non capturées (shoot), présentes dans l'audit | | |

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement H (desk/mob) | Cibles tactiles petites (desk/mob) | Axe violations | Clavier : focus invisible / sans focus visible / bloqué / lien saut |
|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 84 / 1048 | 0 / 0 | false / false | 8 / 8 | 0 | 0 / 0 / false / false |
| cote-meuse-item | 0 | 0 | 68 / 912 | 0 / 0 | false / false | 8 / 8 | 0 | 0 / 0 / false / false |
| 404 | 0 | 0 | 32 / 216 | 0 / 0 | false / false | 1 / 1 | color-contrast (serious, 2 nœud(s)) | 0 / 0 / false / false |

Contraste à vérifier (axe incomplete) : home 9, carte 18, 404 0.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**. Pages crawlées : 4 (/, /carte/, /le-bateau/, /infos/).

Lignes WARN :

- /, /carte/, /le-bateau/, /infos/ : twitter:card absent (4 pages)
- /infos/ : phrase répétée 2 fois : « Quai des Chasseurs Ardennais 3, 5000 Namur »
- site : pas de robots.txt
- site : pas de sitemap (sitemap absent de l'audit, alors que le build écrit sitemap-index.xml dans dist/)

Poids : page la plus lourde /le-bateau/ ~517 KB (images 468 KB).
