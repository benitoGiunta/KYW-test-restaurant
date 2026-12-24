# QA revue 1 — avocat-brion-legacy (rôle captures, avocat-v1)

Build : `scripts/q.sh avocat-brion-legacy-revue1-build` — exit 0, 10 pages, sortie `dist/avocat-brion/legacy/`.
Serveur local : `dist` sur 127.0.0.1:4503 (arrêté après la capture).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/home/planche.png` |
| `/le-cabinet/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/avocat-brion-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-legacy-revue1/404/planche.png` |

Note : `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de pages. L'audit a crawlé 9 pages (`/`, `/contact/`, `/deontologie/`, `/droit-de-la-famille/`, `/droit-du-divorce/`, `/le-cabinet/`, `/matieres/`, `/mentions/`, `/plan-dacces/`) mais sans capture. Les pages `/contact/`, `/deontologie/`, `/droit-de-la-famille/`, `/droit-du-divorce/`, `/matieres/`, `/mentions/`, `/plan-dacces/` n'ont donc pas de dossier de captures ni de planche.

Note : `planche.py` a affiché « ignoré 4 » et « ignoré 480 » (analyse des options `--colonnes`/`--largeur`) ; la planche sort quand même en 1920 px de large, 19 images.

## Chiffres par page (report.json)

| Mesure | Accueil | /le-cabinet/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| CLS desktop / mobile | 0,002 / 0 | 0,003 / 0,006 | 0 / (n.d.) |
| LCP desktop / mobile (ms) | 356 / 1324 (img.hero__photo) | 340 / 696 (p) | 36 / 264 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (overflow/offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop (pire frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |
| Survols mesurés | 7 | 7 | 2 |

Détail des violations (404) : `color-contrast`, critique sérieux, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
Détail cible tactile (404) : « la page d'accueil » 128×20 px.

## Audit (`audit.mjs`, log `.logs/avocat-brion-legacy-revue1-audit.log`)

- FAIL : 0
- WARN : 111 (9 pages crawlées)
- Répartition des WARN : 8 pages × 12 à 13 avertissements chacune. Une part vient de polices `.ttf`/`.otf` livrées (« use woff2 ») et d'un poids de polices de 510 KB, présents sur `/droit-de-la-famille/`, `/droit-du-divorce/`, `/mentions/`.
- Poids indicatif de la page la plus lourde : `/avocat-brion/legacy/` ~837 KB (HTML 3, JS 1 gz, CSS 5 gz, polices 510 KB, images 318 KB).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls ont été créés `.shots-avocat-brion-legacy-revue1/` (captures), `.logs/` et ce fichier.
