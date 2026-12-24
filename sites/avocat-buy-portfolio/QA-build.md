# QA build : avocat-buy / portfolio (passe build, version avocat-v1)

Build : `scripts/build-site.mjs sites/avocat-buy-portfolio` : exit 0, 19 pages, sitemap créé.
Serveur local : `dist/` sur port 4501 (URL `http://127.0.0.1:4501/avocat-buy/portfolio/`).
Captures : `shoot.mjs --crawl --nav` : 3 pages capturées sur 18 crawlées par l'audit (voir ci-dessous).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-avocat-buy-portfolio-build/home/` | `.shots-avocat-buy-portfolio-build/home/planche.png` |
| Item « Matières » | `.shots-avocat-buy-portfolio-build/avocat-buy-item/` | `.shots-avocat-buy-portfolio-build/avocat-buy-item/planche.png` |
| 404 | `.shots-avocat-buy-portfolio-build/404/` | `.shots-avocat-buy-portfolio-build/404/planche.png` |

Note : `scripts/planche.py` traite les valeurs `--colonnes 4 --largeur 480` comme des fichiers, avec 2 avertissements « ignoré » par planche ; les planches sont produites (1920 × 5280, 19 images).

## Chiffres par page (report.json)

| Indicateur | Accueil | Item Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Titre | Avocat Julien Buy \| Avocat fiscaliste à Namur | Matières \| Avocat Julien Buy | Page introuvable · KYW |
| H1 | « Avocat fiscaliste à Namur » | « Les matières du cabinet » | « Page introuvable » |
| LCP desktop (ms) / élément | 80 / h1 | 76 / h1 | 40 / p |
| LCP mobile (ms) / élément | 932 / p | 876 / span.ligne__detail | 208 / p |
| CLS desktop / mobile | 0 / 0 | 0 / 0,005 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 (17×22, sommaire §1 à §7 et doublon §1) / 0 | 0 / 0 | 1 (128×20, « la page d'accueil ») / 1 (même) |
| Axe : violations / sérieuses | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| Contraste à vérifier (axe) | 221 | 60 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| WebGL | non | non | non |
| FPS défilement desktop (pire trame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| Chargement (ms) | 98 | 87 | 36 |

Remarques factuelles : sur l'accueil, le lien d'évitement n'est pas le premier arrêt de tabulation ; ce champ est à `false` sur les trois pages.

## Audit (`audit.mjs`)

- Pages crawlées : 18 (`http://127.0.0.1:4501/avocat-buy/portfolio/`). Poids le plus lourd : accueil, ~311 Ko.
- Résultat : **0 FAIL, 21 WARN**.
- Causes des WARN relevées dans le journal (`.logs/avocat-buy-portfolio-build-audit.log`) :
  - « no robots.txt » et « no sitemap » (site-level) ;
  - tirets em/en dans les textes (ex. publications 13, mentions 1, ouvrir-un-dossier 1, matieres/ruling, matieres/recouvrement, matieres/regularisation-fiscale, etc.).
- Le WARN « no sitemap » contredit la sortie du build (`sitemap-index.xml` créé dans `sites/avocat-buy-portfolio/dist`), à vérifier côté audit.

## Pièges d'exécution

- Premier lancement : port 4501 déjà occupé au moment du démarrage (EADDRINUSE) ; le premier audit a donc échoué (2 FAIL, serveur indisponible). Relancé sur 4501 après libération ; l'audit final est celui du serveur actif.
- Capture complète dépassant 120 s : passée en arrière-plan, puis contrôlée par journal.
- Les captures ne couvrent que 3 pages sur 18 : `--crawl` n'a pas enchaîné les 18 pages côté shoot.

Fichiers non modifiés. Aucun commit.
