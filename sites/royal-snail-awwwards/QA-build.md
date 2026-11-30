# QA build — royal-snail / awwwards (phase test)

Build : `scripts/q.sh royal-snail-awwwards-build-build node scripts/build-site.mjs sites/royal-snail-awwwards` : exit 0, 5 pages, sortie dans `dist/royal-snail/awwwards/`.
Serveur local : `dist` sur 127.0.0.1:4502 (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav` : 3 pages capturées (accueil, /carte/, 404). Journal : `.logs/royal-snail-awwwards-build-shoot.log`.
Audit : `audit.mjs` sur `http://127.0.0.1:4502/royal-snail/awwwards/` : **0 FAIL, 4 WARN**, 4 pages crawlées.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/home/planche.png` |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/royal-snail-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-build/404/planche.png` |

Note : `planche.py` a été lancé avec `--colonnes 4 --largeur 480`, mais ces options ne sont pas reconnues (« ignoré ») : les planches sont sorties à la disposition par défaut (1920 px de large, 5280 px de haut, 19 images chacune).

## Chiffres (report.json)

| Mesure | Accueil | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 2 (404 ressources) | 0 |
| Requêtes en échec | 0 | 3 | 0 |
| Violations axe | 0 (6 contrastes à vérifier) | 0 (2 contrastes à vérifier) | 1 `color-contrast` serious (2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 148 | 128 | 48 |
| LCP mobile (ms) | 1036 | 976 | 252 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop (px) | 7350 | 7695 | 900 |
| Cibles tactiles petites (mobile) | 7 | 7 | 1 |
| Hover : sans changement / couleur seule / cibles | 2 / 1 / 7 | 3 / 2 / 7 | 2 / 0 / 2 |
| Clavier : arrêts de focus / sans focus visible / focus invisible / bloqué | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 3 / 0 / 0 / non |
| FPS scroll mobile (pire trame ms) | 60 (33) | 61 (17) | 60 (17) |
| Mouvement réduit (mouvement détecté) | non | non | non |

Détail des erreurs de /carte/ :
- `[desktop] 404 …/royal-snail/awwwards/kyw/kyw-signature-720.webp` (logo de signature KYW introuvable)
- `[desktop] 404 …/_astro/Base.astro_astro_type_script_index_0_lang.BqWek0Ch.js` (script de base introuvable), puis `net::ERR_ABORTED` sur le même fichier

Détail axe (404) : `color-contrast` sur `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis (2 nœuds).
Contrastes à vérifier (accueil) : 6 ; (/carte/) : 2.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - `/royal-snail/awwwards/` : meta description de 179 caractères (cible 50-160)
  - `/royal-snail/awwwards/histoire/` : meta description de 179 caractères (cible 50-160)
  - site : pas de robots.txt
  - site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/royal-snail-awwwards/dist`, à vérifier au niveau de l'URL servie)
- Poids de la page la plus lourde : ~641 Ko (HTML 5, JS 61 Ko gz, CSS 5 Ko gz, polices 45, images 525).
