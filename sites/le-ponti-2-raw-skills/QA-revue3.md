# QA revue 3 : le-ponti-2 / raw-skills

Faits extraits des report.json et de l'audit. Pas d'analyse de design.

Serveur : `dist` sur http://127.0.0.1:4504/le-ponti-2/raw-skills/ (arrêté après les captures).
Build : OK (5 pages, exit 0).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/home | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/home/planche.png |
| Carte `/carte/` | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/le-ponti-2-item | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/le-ponti-2-item/planche.png |
| Page 404 (URL inconnue) | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/404 | /home/user/KYW-test-restaurant/.shots-le-ponti-2-raw-skills-revue3/404/planche.png |

Note : l'audit a crawlé 4 pages, la capture en a produit 3 dossiers (accueil, carte, 404). Le dossier `maison` et `infos` n'a pas de dossier de captures.

## Chiffres (report.json)

| Métrique | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast) |
| LCP desktop (ms) | 84 | 72 | 36 (élément p) |
| LCP mobile (ms) | 1160 | 1108 | 256 (élément p) |
| CLS desktop | 0 | 0 | n/d |
| CLS mobile | 0 | 0 | n/d |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus visible absent | aucun | aucun | aucun |
| Clavier : focus bloqué / perdu | non | non | « body: focus left the page » |
| Réduction de mouvement : texte caché / animé | 0 / non | 0 / non | 0 / non |

Violation axe sur la 404 : `color-contrast`.

Le lien d'évitement « Aller au contenu » est le premier arrêt clavier sur l'accueil et la carte, mais le contrôle `skipLinkFirst` est à false sur les trois pages.

## Audit (audit.mjs)

FAIL : 0
WARN : 7

- `/le-ponti-2/raw-skills/` : 2 tirets em/en dans le texte visible
- `/le-ponti-2/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- `/le-ponti-2/raw-skills/maison/` : 2 tirets em/en dans le texte visible
- `/le-ponti-2/raw-skills/infos/` : 14 tirets em/en dans le texte visible
- `/le-ponti-2/raw-skills/infos/` : phrase répétée 2 fois « Avenue du Bourgmestre Jean Materne 87 5100 Jambes (Namur) »
- site : pas de robots.txt
- site : pas de sitemap

Audit : 4 pages crawlées, 0 FAIL, 7 WARN. Page la plus lourde : `/le-ponti-2/raw-skills/`, environ 379 KB.
