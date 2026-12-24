# QA revue 2 — avocat-brion legacy (avocat-v1)

Faits relevés après `build-site` (exit 0, 10 pages construites) et serveur statique sur `http://127.0.0.1:4503/avocat-brion/legacy/`. Aucun fichier source modifié, aucun commit.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocat-brion/legacy/`) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/home/planche.png` |
| Le cabinet (`/le-cabinet/`) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/avocat-brion-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue2/404/planche.png` |

Le shoot n'a couvert que 3 dossiers (accueil, une page cabinet, 404). L'audit a crawlé 9 pages (voir plus bas).

## Chiffres par page (report.json)

| Mesure | Accueil | Le cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 `color-contrast` grave, 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (exige 4,5:1) |
| LCP desktop | 76 ms | 72 ms | 24 ms |
| LCP mobile (throttled) | 1716 ms | 736 ms | 204 ms |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 : « la page d'accueil » 128×20 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Focus clavier : arrêts / sans focus visible / focus invisible / bloqué | 12 / 0 / 0 / non | 12 / 0 / 0 / non | 3 / 0 / 0 / non |
| FPS défilement desktop (headless, plancher) / mobile | 60 / 60 | — | — |

Notes : LCP mobile de l'accueil = `img.hero__photo`. FPS desktop mesuré en headless (logiciel), valeur plancher selon le rapport.

## Audit (`audit.mjs`)

- Bilan : **0 FAIL, 12 WARN**. Pages crawlées : 9.
- WARN `twitter:card` absent sur 9 pages : accueil, le-cabinet, matieres, deontologie, plan-dacces, contact, droit-de-la-famille, droit-du-divorce, mentions.
- WARN « Chaussée de Charleroi 63/002, 5000 Namur » répétée 2 fois sur `/mentions/`.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant écrit `sitemap-index.xml` dans `sites/avocat-brion-legacy/dist`, comme le log de build le signale : l'audit ne le retrouve pas.)
- Poids de la page la plus lourde (`/avocat-brion/legacy/`) : ~417 KB ; HTML 3, JS 1 (gz), CSS 4 (gz), polices 91, images 318.

## Points à noter (faits)

- Le shoot a ouvert 2 pages + la 404 ; les pages `matieres`, `deontologie`, `plan-dacces`, `contact`, `droit-*`, `mentions` ne sont pas capturées.
- Une première tentative de shoot a échoué (`ERR_CONNECTION_REFUSED`) : le serveur n'était pas démarré, la commande `curl` de vérification ayant été refusée par le hook. Le shoot a été relancé après démarrage du serveur ; les dossiers ci-dessus sont ceux du second passage.
- `scripts/planche.py` : les options `--colonnes`/`--largeur` sont lues comme fichiers (« ignoré 4 », « ignoré 480 ») ; la planche a tout de même été produite à 4 colonnes de 480 px (1920 px de large, 19 images chacune).
- Le serveur (PID 10173) a été arrêté après les mesures.
