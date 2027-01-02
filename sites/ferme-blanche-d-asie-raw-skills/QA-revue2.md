# QA revue 2 : ferme-blanche-d-asie / raw-skills

Build : `scripts/build-site.mjs` rc 0, 5 pages construites (dist/ferme-blanche-d-asie/raw-skills/).
Serveur : port 4504, arrêté après captures.
Journaux : `.logs/ferme-blanche-d-asie-raw-skills-revue2-{build,shoot,audit}.log`.

## Captures et planches

| Page capturée | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| accueil `/ferme-blanche-d-asie/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/home/planche.png` | 13 desktop, 6 mobile |
| carte `/ferme-blanche-d-asie/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/ferme-blanche-d-asie-item/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/ferme-blanche-d-asie-item/planche.png` | 13 desktop, 6 mobile |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-revue2/404/planche.png` | 13 desktop, 6 mobile |

Note : `scripts/planche.py` n'accepte pas les options `--colonnes` et `--largeur`. Ces valeurs ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les réglages par défaut : 1920 x 5280 px, 19 images chacune.

Note : l'audit crawle 4 pages (`/`, `/carte/`, `/domaine/`, `/infos/`). La capture n'en a produit que 3 dossiers. Les pages `/domaine/` et `/infos/` n'ont pas de dossier de captures ni de planche.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console (pageerror) | 1 | 1 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrast needs review | 36 | 22 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 1780 (text) | 56 (text) | 24 (p) |
| LCP mobile (ms) | 956 (img.plateau__img) | 736 (text) | 208 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Hauteur page desktop / mobile (px) | 3681 / 4309 | 5335 / 7300 | 900 / 844 |
| Cibles tactiles petites desktop / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| FPS scroll desktop (logiciel, indicatif) | 61 | 60 | 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Mouvement réduit : texte caché / animations | 0 / non | 0 / non | 0 / non |
| Survol : cibles sans changement | 0 | 0 | 2 (h-01, h-02) |

Erreur console sur accueil et carte (identique) : `[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled`.

Violation axe 404 : `color-contrast`, impact serious, 2 nœuds.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 9 WARN. Poids de la page la plus lourde : `/domaine/`, environ 1564 Ko (html 6, JS 1, CSS 3, fonts 39, images 1515).

WARN :
1. `/ferme-blanche-d-asie/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/ferme-blanche-d-asie/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 81 Canard laqué servi avec crêpes 17,50 € ».
4. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 57 Scampis à l’ail 16,90 € ».
5. `/ferme-blanche-d-asie/raw-skills/carte/` : phrase répétée 2 fois, « 48 Casserole de fruits de mer 20,00 € ».
6. `/ferme-blanche-d-asie/raw-skills/domaine/` : 2 tirets em/en dans le texte visible.
7. `/ferme-blanche-d-asie/raw-skills/infos/` : 16 tirets em/en dans le texte visible.
8. site : pas de robots.txt.
9. site : pas de sitemap.

Aucune ligne FAIL.
