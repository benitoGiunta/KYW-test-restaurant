# QA revue 2 : makimono, variante raw-skills

Faits uniquement. Serveur local `dist/` sur `http://127.0.0.1:4504/makimono/raw-skills/` (arrêté après la mesure).

## Build

- `scripts/q.sh makimono-raw-skills-revue2-build` : exit 0, 5 pages construites (journal `.logs/makimono-raw-skills-revue2-build.log`).

## Captures et planches

| Dossier de captures | Planche | Contenu |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/home/planche.png` | accueil (`/makimono/raw-skills/`), 40 fichiers |
| `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/makimono-item/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/makimono-item/planche.png` | carte (`/makimono/raw-skills/carte/`), 40 fichiers |
| `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-makimono-raw-skills-revue2/404/planche.png` | page 404 (sonde de crawl), 28 fichiers |

Pages non capturées par `shoot.mjs` (présentes dans l'audit) : `/makimono/raw-skills/la-maison/` et `/makimono/raw-skills/infos/`. Le journal de capture indique « 3 pages shot ».

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | CLS bureau / mobile | LCP bureau / mobile (ms) | Débordement horizontal | Éléments cachés (gl) | Axe (sérieux) | Clavier |
|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 0 / 0 | 92 / 1360 | non / non | 0 | 0 | 12 arrêts, focus visible OK, pas de focus invisible |
| carte | 0 | 0 | 0 / 0 | 104 / 1264 | non / non | 0 | 0 | 12 arrêts, focus visible OK, pas de focus invisible |
| 404 | 0 | 0 | 0 / 0 | 48 / 236 | non / non | 0 | 1 (color-contrast x2) | 3 arrêts, focus visible OK |

Détails par page :
- accueil : 70 éléments `needs review` au contraste (non bloquant) ; aucune cible tactile petite ; scroll 60 fps (pire trame 17 ms) ; mouvement au repos : non.
- carte : 342 éléments `needs review` au contraste ; aucune cible tactile petite ; scroll 60 fps (pire trame 33 ms bureau, 17 ms mobile) ; mouvement au repos : non.
- 404 : contraste sérieux sur `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8` = 4,36:1 (seuil 4,5:1) ; cible tactile petite « la page d'accueil » 128x20.
- Survol (`hover`) : accueil, 2 cibles primaires réagissent (`moves`) et 2 non signalées ; carte, cibles « Sushi Rolls » et « Commander en ligne » réagissent ; 404 : aucun changement au survol (2 liens sur 2, dont le pied).

## Lignes FAIL de l'audit

Aucune. Résultat de l'audit : `0 FAIL, 6 WARN`.

## WARN de l'audit (6)

- `/makimono/raw-skills/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/carte/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/la-maison/` : 4 tirets em/en dans le texte visible
- `/makimono/raw-skills/infos/` : 7 tirets em/en dans le texte visible
- site : pas de `robots.txt`
- site : pas de `sitemap`

Audit : 4 pages crawlées ; page la plus lourde `/makimono/raw-skills/carte/`, environ 812 KB (images 755 KB, polices 40 KB).

## Fichiers modifiés

Aucun fichier source modifié, aucun commit.
