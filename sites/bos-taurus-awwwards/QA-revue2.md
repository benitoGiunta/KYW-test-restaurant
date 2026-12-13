# QA revue 2 — bos-taurus / awwwards

Build : `scripts/q.sh bos-taurus-awwwards-revue2-build` exit 0 (5 pages, `dist/bos-taurus/awwwards/`).
Serveur local : port 4502, arrêté après les captures (PID 30182 : déjà absent au moment de l'arrêt).
Captures : `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/`.
Journaux : `.logs/bos-taurus-awwwards-revue2-*.log`.

## Pages capturées

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4502/bos-taurus/awwwards/ | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/home/planche.png` |
| Carte | http://127.0.0.1:4502/bos-taurus/awwwards/carte/ | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/bos-taurus-item/planche.png` |
| 404 | http://127.0.0.1:4502/__shoot-missing-page-1797183933811 | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-revue2/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes de 480 px, 19 images chacune). `planche.py` a signalé « ignoré » pour les valeurs `4` et `480` passées après `--colonnes` et `--largeur` ; la planche a bien été produite en 4 colonnes de 480 px.

Le crawl de l'audit a trouvé 4 pages, le shoot en a capturé 3 (voir ci-dessous).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 100 | 116 | 52 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1328 | 976 | 236 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Violations axe | 0 | 0 | 1 (color-contrast, 2 nœuds, sérieux) |
| Axe : à vérifier (contrast) | 7 | 2 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (stuck) | non | **oui** | non |
| Survol sans changement | 1 (`a « Bos Taurus »`) | 1 (même lien) | 2 |
| Survol changement couleur seule | 1 (`a « 081 23 13 15 »`) | 1 (même lien) | 0 |
| Hauteur de page desktop / mobile (px) | 7774 / 6384 | 6664 / 5754 | 900 / 844 |
| Mouvement réduit (reduced) | pas de mouvement | pas de mouvement | pas de mouvement |

Détails utiles :
- Axe, 404 : `.kyw-footer__note` et un `span`, texte `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).
- Clavier, carte : arrêts de tabulation relevés : « Aller au contenu », « BOS TAURUS », « CARTE », « LA MAISON », « RÉSERVER » (×2), « 081 23 13 15 » (×2). Le focus est bloqué (`stuck: true`).
- Clavier, accueil : 12 arrêts, dont « bostaurus.namur@gmail.com » ; pas de focus bloqué.
- Survol, accueil : cibles h-03 (« Bos Taurus ») sans réaction, h-06 (« 081 23 13 15 ») réaction en couleur seule.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : `no robots.txt`.
- WARN site : `no sitemap` (le build a pourtant écrit `sitemap-index.xml` dans `dist/`, ce que l'audit ne détecte pas).
- Page la plus lourde : `/bos-taurus/awwwards/`, environ 1052 Ko (html 5, JS 60 gz, CSS 6 gz, polices 59, images 922).

## Captures

- Accueil : 13 captures desktop (`d-*`) et 6 mobiles (`m-*`) ; dont `h-*` (survol), `k-*` (focus clavier), transitions `d-90-*`, `d-91-after-nav`, `d-92-back`.
- Carte : même nombre de captures.
- 404 : 13 desktop et 6 mobile.
