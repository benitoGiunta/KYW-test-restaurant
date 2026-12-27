# QA build : carre-d-herbes / raw-skills

Faits extraits des `report.json` (captures) et du journal d'audit. Serveur local `dist/` sur le port 4504, arrêté après les mesures.

## Captures par page

Shoot lancé avec `--crawl --nav` : trois dossiers de pages capturés (`home`, `carre-d-herbes-item` = /carte/, `404`). L'audit a crawlé quatre pages, dont /maison/ et /infos/, sans capture dédiée.

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/home/planche.png` |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/carre-d-herbes-item/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/carre-d-herbes-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-build/404/planche.png` |

Remarque sur `planche.py` : la commande transmise contenait `--colonnes 4 --largeur 480`, que le script ne reconnaît pas. Il les a traités comme des fichiers (« ignoré ») et a quand même produit les planches, 1920 x 5280 px, 19 images chacune.

## Chiffres des rapports

| Mesure | Accueil | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 3 (aria-prohibited-attr x3 sur `span[aria-label]` ; color-contrast x3) | 1 (color-contrast x2, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 (img) | 80 (img) | 48 (p) |
| LCP mobile throttlé (ms) | 1152 (img) | 1152 (img) | 224 (p) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments débordants | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments WebGL cachés | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement (desktop / mobile) | 60 / 60 | 60 / 60 | 61 / 61 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : pile de focus | « Aller au contenu », accueil, carte, maison, infos, réservation, … | « Aller au contenu », accueil, carte, maison, infos, réservation, … | « la page d'accueil », « Réalisé par », sortie de page |
| Clavier : focus invisible / bloqué / lien d'évitement en premier | 0 / non / oui | 0 / non / oui | 0 / non / non |

Le lien d'évitement (« Aller au contenu ») est présent en premier sur l'accueil et /carte/. Il est absent sur la page 404, qui ne le propose pas.

Survol : sur /carte/, le survol du lien « Lunch » modifie `transform`. Sur l'accueil, le survol du lien « Réserver par téléphone » modifie `transform`.

Nombre de fichiers par dossier : 39 (accueil), 39 (/carte/), 27 (404).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 4 WARN**. Pages crawlées : 4 (accueil, /carte/, /maison/, /infos/). Page la plus lourde : /maison/, environ 691 Ko, avec 628 images.

Les 4 WARN :
1. `/infos/` : titre de 71 caractères (limite 70).
2. `/infos/` : 7 tirets cadratins ou demi-cadratins dans le texte visible.
3. Site : pas de `robots.txt`.
4. Site : pas de `sitemap`.

Le build a bien écrit `sitemap-index.xml` dans `sites/carre-d-herbes-raw-skills/dist` (journal de build). Le WARN « no sitemap » de l'audit est tel quel, sans recherche de sa cause.

## Journaux

Dans `/home/user/KYW-test-restaurant/.logs/` : `carre-d-herbes-raw-skills-build-build.log`, `carre-d-herbes-raw-skills-build-shoot.log`, `carre-d-herbes-raw-skills-build-audit.log`, `serve-raw-skills.log`.
