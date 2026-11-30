# QA build : royal-snail / legacy

Build : `scripts/q.sh royal-snail-legacy-build-build` (exit 0, 7 pages, sortie `dist/royal-snail/legacy/`).
Serveur local : port 4503, test sur `http://127.0.0.1:4503/royal-snail/legacy/`. Serveur arrêté après les captures.

## Captures

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/home/ | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/home/planche.png |
| Nos chambres (item) | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/royal-snail-item/ | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/royal-snail-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/404/ | /home/user/KYW-test-restaurant/.shots-royal-snail-legacy-build/404/planche.png |

Le shoot n'a visité que 3 pages (accueil, une page item, 404) ; l'audit a crawlé 6 pages (voir plus bas).

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Éléments cachés (GL) | Cibles tactiles < 24px desktop / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 1 (serious) : color-contrast, 4 nœuds `.doors__n.num` #6d6863 sur #e9e3db = 4,32:1 (min 4,5) ; 11 à vérifier | 220 / 1048 | 0,001 / 0,001 | non / non | 0 | 8 / 2 | 12 arrêts, aucun focus invisible ni piège |
| Nos chambres | 0 | 0 | 0 | 120 / 964 | 0,001 / 0,001 | non / non | 0 | 8 / 2 | 12 arrêts, aucun focus invisible ni piège |
| 404 | 0 | 0 | 1 (serious) : color-contrast, 2 nœuds `.kyw-footer__note` et `span` #6b787d sur #fbfaf8 = 4,36:1 (min 4,5) | 48 / 252 | 0 / 0 | non / non | 0 | 1 / 1 | 3 arrêts (focus sort de la page) |

FPS au défilement (mobile, accueil) : 61 fps, pire trame 17 ms. Desktop : 60 fps (logiciel GPU headless, plancher seulement).
Mention de l'accueil : Chargement mobile 1729 ms, stabilisation 4020 ms. Chargement desktop 168 ms.

## Audit (audit.mjs)

Résultat : **0 FAIL, 26 WARN**. Pages crawlées : 6 (`/royal-snail/legacy/` et sous-pages).
WARN (26 au total : 6 pages x 4, plus 2 au niveau site) :
- `sentence repeated 3x` : « 19 h 00 à 21 h 00 » et « 12 h 00 à 14 h 00 19 h 00 à 21 h 00 » sur les 6 pages crawlées, accueil compris (2 WARN par page, soit 12 au total).
- `missing og:image` et `missing twitter:card` sur les 6 pages crawlées, accueil compris (2 WARN par page, soit 12 au total).
- Niveau site : `no robots.txt` et `no sitemap` (2 WARN).
- Poids de la page la plus lourde (`/royal-snail/legacy/`) : ~484 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 139, images 335.

## Notes de méthode

- Première tentative de capture lancée avant que le serveur ne réponde : `ERR_CONNECTION_REFUSED`, résultat écarté, capture relancée après vérification du serveur (HTTP 200).
- Le journal q.sh n'affiche que 20 lignes ; le décompte des WARN a été vérifié sur `.logs/royal-snail-legacy-build-audit.log` (26 lignes WARN + la ligne de synthèse). Le décompte par page est de 4 WARN pour chacune des 6 pages.
- `planche.py` : les valeurs `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré ») ; la planche 1920 px de large (4 × 480) est tout de même produite, 19 images chacune.
- Rien n'a été modifié dans les sources ; rien n'a été commité.
