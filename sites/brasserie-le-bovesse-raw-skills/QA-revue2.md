# QA revue 2 — brasserie-le-bovesse, variante raw-skills

Faits seulement, extraits des report.json et de l'audit. Aucun fichier source modifié, aucun commit.

## Build et serveur

- Build `scripts/build-site.mjs sites/brasserie-le-bovesse-raw-skills` : exit 0, 5 pages construites en 1,18 s.
- Serveur `serve.mjs dist --port 4504` : démarré (PID 4702), HTTP 200 sur `/brasserie-le-bovesse/raw-skills/`, arrêté ensuite.

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue2/`

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /brasserie-le-bovesse/raw-skills/ | `.../revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue2/home/planche.png` |
| Carte (item) | /brasserie-le-bovesse/raw-skills/carte/ | `.../revue2/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue2/brasserie-le-bovesse-item/planche.png` |
| 404 (URL inexistante de test) | /__shoot-missing-page-… | `.../revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue2/404/planche.png` |

Chaque planche fait 1920 × 5280 px, 19 images (13 desktop, 6 mobile). Le script `planche.py` a affiché « ignoré 4 » et « ignoré 480 » pour les options `--colonnes 4 --largeur 480` ; la largeur de 1920 px (4 × 480) indique que ces valeurs sont les défauts appliqués.

Le crawl a trouvé 4 pages, dont `/brasserie-le-bovesse/raw-skills/maison/`, qui n'a pas été capturée (absente de `revue2/`).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : color-contrast ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| axe needs-review contraste | 7 | 3 | 0 |
| CLS desktop | 0 | 0,01 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 108 | 112 | 44 |
| LCP mobile (ms) | 932 | 1204 | 272 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (texte réduit, gl masqué) | 0 | 0 | 0 |
| Settled hero desktop / mobile (ms) | 2630 / 3605 | 2454 / 3571 | 2166 / 2394 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 61 | 60 / 60 |
| Mouvement idle | non | non | non |
| Mouvement avec réduction de mouvement | non | non | non |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Clavier : saut de contenu en premier | non | non | non |
| Clavier : focus visible absent | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Hover : absence de changement | 0 | 0 | 2 |
| Hover : couleur seule | 0 | 1 | 0 |

Détail clavier de l'accueil : 12 arrêts, du lien « Aller au contenu » au lien « Réserver en ligne (nouvel onglet) ». Le 404 a 3 arrêts, et le focus quitte la page au troisième.

Le 404 a été capturé sur une URL inexistante (`__shoot-missing-page-…`) : la page de test rend « Page introuvable » avec un lien « la page d'accueil ». Ses chiffres ne concernent pas une page du site.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**.
- WARN `/brasserie-le-bovesse/raw-skills/maison/` : meta description de 192 caractères (cible 50 à 160).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `sites/brasserie-le-bovesse-raw-skills/dist`.)
- Poids de la page la plus lourde : `/brasserie-le-bovesse/raw-skills/maison/`, environ 1196 Ko (images 1146 Ko, polices 38 Ko, CSS 6 Ko gz, JS 1 Ko gz).

## Lignes FAIL

Aucune.

## Journaux

Les journaux complets sont dans `/home/user/KYW-test-restaurant/.logs/` : `brasserie-le-bovesse-raw-skills-revue2-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.
