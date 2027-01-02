# QA revue 3 — dolce-vita-wepion / raw-skills (phase test)

Build : `scripts/q.sh dolce-vita-wepion-raw-skills-revue3-build`, exit 0, 5 pages (journal `.logs/dolce-vita-wepion-raw-skills-revue3-build.log`).
Serveur : `dist` sur `http://127.0.0.1:4504/dolce-vita-wepion/raw-skills/`, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/dolce-vita-wepion/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/home/planche.png` |
| La carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/dolce-vita-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/dolce-vita-wepion-item/planche.png` |
| 404 (URL inexistante, témoin de `--crawl`) | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-revue3/404/planche.png` |

Chaque planche : 19 images (13 desktop, 6 mobile), 1920 x 5280 px.
Note : `planche.py` a lu `--colonnes 4` et `--largeur 480` comme options, mais a signalé « ignoré 4 » et « ignoré 480 » dans son journal ; la planche est produite malgré tout.

## Chiffres par page (report.json)

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 88 | 92 | 28 |
| LCP mobile (ms, throttled) | 1064 (img) | 764 (p.chapeau) | 224 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments masqués (glHidden) | 0 | 0 | 0 |
| Texte caché en réduit-mouvement | 0 | 0 | 0 |
| Arrêts clavier (keyboard.stops) | 12 | 12 | 3 |
| Cibles tactiles petites (desktop) | 8 | 8 | — |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (seuil 4,5:1).
Cibles tactiles petites relevées sur l'accueil : téléphone 081 85 54 20 (105x22), e-mail (236x22), Instagram (102x22), Facebook (99x22), Accueil (61x22), La carte (66x22), La maison (84x22), Infos (40x22).
Défilement : 60 fps, pire trame 17 ms sur les deux pages (mesure headless, plancher seulement).

## Audit (audit.mjs)

Résultat : **0 FAIL, 5 WARN**. Le crawl a relevé 4 pages.

FAIL : aucun.

WARN (5) :
- `/dolce-vita-wepion/raw-skills/carte/` : phrase répétée 2x « Suppléments au choix 1 € · suppléments spéciaux 3 € · burrata 4 € »
- `/dolce-vita-wepion/raw-skills/infos/` : phrase répétée 2x « Chaussée de Dinant 1080 5100 Wépion (Namur) »
- `/dolce-vita-wepion/raw-skills/infos/` : phrase répétée 2x « Instagram (nouvel onglet) Facebook (nouvel onglet) »
- site : pas de robots.txt
- site : pas de sitemap

Poids de la page la plus lourde : accueil, environ 1363 Ko (images 1313 Ko, polices 39 Ko, 1 JS gz, 5 CSS gz).

Fichiers sources non modifiés ; aucun commit.
