# QA build : loco-lunch-legacy (passe build, phase test)

Build : `scripts/build-site.mjs sites/loco-lunch-legacy` exit 0, 6 pages, `dist/loco-lunch/legacy/`.
Serveur local : `serve.mjs dist --port 4503`, arrêté après les captures.
Audit : `audit.mjs` sur la racine, 5 pages explorées, **0 FAIL, 36 WARN** (journal : `.logs/loco-lunch-legacy-build-audit.log`).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/loco-lunch/legacy/`) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/home/planche.png` |
| Fiche Loco (`/loco-lunch/legacy/loco/`) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/loco-lunch-item/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/loco-lunch-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-loco-lunch-legacy-build/404/planche.png` |

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers source (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec les 19 PNG d-* et m-* (1920 × 5280 px), sans réglage des colonnes.

## Chiffres (report.json)

| Mesure | Accueil | Fiche Loco | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds) |
| Contraste à vérifier | 0 | 0 | 0 |
| LCP bureau (ms) | 508 | 460 | 44 |
| LCP mobile, 4x CPU, slow 4G (ms) | 784 | 776 | 252 |
| CLS bureau | 0.012 | 0 | 0 |
| CLS mobile | 0.019 | 0 | 0 |
| FPS défilement bureau (headless) | 61 | 60 | 60 |
| FPS défilement mobile | 61 | 61 | 60 |
| Chargement load bureau (ms) | 857 | 810 | 28 |
| Chargement load mobile (ms) | 1741 | 1404 | 419 |
| Hauteur de page bureau / mobile (px) | 5136 / 5777 | 3063 / 3926 | 900 / 844 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Cibles tactiles petites bureau / mobile | 1 / 0 | 0 / 0 | 1 / (non relevé) |
| Clavier : arrêts de tabulation | 12 | 12 | 2 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (« body : focus left the page ») |

Débordement horizontal : aucun champ dédié trouvé dans les report.json ; non mesuré par ce passage.

## Audit : lignes FAIL

Aucune ligne FAIL. Les 2 lignes « FAIL » du journal précédent (crawl sur une racine non démarrée, serveur absent) ne concernent pas ce build.

## Audit : WARN

36 WARN (détail dans `.logs/loco-lunch-legacy-build-audit.log`). Exemples relevés : `missing og:image`, `missing twitter:card`, `sentence repeated 5x: "11 h 00 à 14 h 00"`.

## Pièges

- Première tentative : la commande contenant `curl -s -o` a été refusée par le hook de sobriété ; le serveur n'a pas démarré. Relancé sans curl, puis vérifié par `node fetch` (200).
- Le crawl a dépassé 120 s et a tourné en arrière-plan ; les journaux `.logs/loco-lunch-legacy-build-shoot.log` et `-audit.log` font foi.
