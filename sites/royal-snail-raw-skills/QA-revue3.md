# QA revue 3 : royal-snail / raw-skills (captures)

Build : `scripts/q.sh royal-snail-raw-skills-revue3-build` : exit 0, 5 pages construites, `dist/royal-snail/raw-skills/`.
Serveur : port 4504, répond HTTP 200 sur la racine. Arrêté après les captures.
Captures : `--crawl --nav`, journal `.logs/royal-snail-raw-skills-revue3-shoot.log`.
Audit : `.logs/royal-snail-raw-skills-revue3-audit.log`.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/royal-snail/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/home/planche.png` |
| Carte `/royal-snail/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/royal-snail-item/` (URL de `carte/`, dossier nommé d'après le premier item du crawl) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/royal-snail-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue3/404/planche.png` |

Les planches sont générées, 1920 × 5280 px, 19 images chacune. `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des noms de fichiers (messages « ignoré » dans le journal) : la disposition par défaut a été utilisée.

Pages crawlées par l'audit : `/`, `/carte/`, `/la-table/`, `/infos/`. La page 404 n'est pas dans l'audit.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) ; 12 contraste « à vérifier » | 0 (0 grave) ; 3 contraste « à vérifier » | 2 `color-contrast` grave (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 100 | 64 | 40 |
| LCP mobile (ms, throttlé) | 848 | 924 | 240 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 1 (`+32 81 57 00 23`, 118×20) / 1 | 1 (même) / 1 | 1 (« la page d'accueil », 128×20) / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 ; piège : non | 0 / 0 ; piège : non | 0 / 0 ; « focus left the page » après 2 arrêts |
| Survol | 7 cibles testées ; réaction constatée | 7 cibles testées ; réaction constatée | 2 cibles testées, aucune réaction (`noHoverChange`) |
| Mouvement réduit | texte caché 0 ; mouvement : non | texte caché 0 ; mouvement : non | texte caché 0 ; mouvement : non |
| FPS défilement bureau / mobile | 61 / 60 | 61 / 61 | 60 / 61 |

Titre de l'accueil : « La Table du Royal Snail · restaurant bistronomique à Namur ». H1 : « Une table bistronomique, avenue de la Plante ».

## Lignes FAIL de l'audit

Aucune. Résultat : `0 FAIL, 7 WARN`.

## WARN de l'audit (7)

1. `/royal-snail/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/royal-snail/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/royal-snail/raw-skills/la-table/` : 2 tirets em/en dans le texte visible.
4. `/royal-snail/raw-skills/infos/` : 11 tirets em/en dans le texte visible.
5. `/royal-snail/raw-skills/infos/` : phrase répétée 2 fois, « Instagram (nouvel onglet) Facebook (nouvel onglet) ».
6. Site : pas de `robots.txt`.
7. Site : pas de sitemap.

Autres faits : la page `infos/` pèse environ 460 Ko (images 399, polices 51, CSS 5 fichiers gz, JS 1 fichier gz).
Le serveur n'est pas en cause : aucune erreur console ni requête en échec sur les trois pages mesurées.
Note : les FPS bureau sont mesurés sur rendu logiciel headless ; le mobile est à 4× de ralentissement CPU, et seules les mesures mobiles font foi.
