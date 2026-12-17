# QA revue 1 — la-cittadella (portfolio)

Faits seulement, mesurés sur le build local (`dist/la-cittadella/portfolio/`, servi sur 127.0.0.1:4501, serveur arrêté).
Build : `scripts/q.sh la-cittadella-portfolio-revue1-build` exit 0.
Captures : `.shots-la-cittadella-portfolio-revue1/` (journal `.logs/la-cittadella-portfolio-revue1-shoot.log`).
Audit : `.logs/la-cittadella-portfolio-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/portfolio/` | `.shots-la-cittadella-portfolio-revue1/home/` | `.shots-la-cittadella-portfolio-revue1/home/planche.png` |
| Carte `/la-cittadella/portfolio/carte/` | `.shots-la-cittadella-portfolio-revue1/la-cittadella-item/` | `.shots-la-cittadella-portfolio-revue1/la-cittadella-item/planche.png` |
| 404 (URL inexistante) | `.shots-la-cittadella-portfolio-revue1/404/` | `.shots-la-cittadella-portfolio-revue1/404/planche.png` |

Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers (les options n'ont pas été lues) ; les planches sont faites avec les valeurs par défaut (1920 px de large, 19 images chacune).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 72 (`p.hero__slogan`) | 56 (`p.lead`) | 36 (`p`) |
| CLS desktop | 0,016 | 0,002 | 0 |
| LCP mobile (ms, throttle) | 1084 (`span`) | 1120 (`p.lead`) | 228 (`p`) |
| CLS mobile | 0,053 | 0,002 | 0 |
| Hauteur desktop / mobile (px) | 7548 / 7454 | 7359 / 11654 | 900 / 844 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte, réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Axe : violations | 0 | 0 | 1 (sérieuse) |
| Axe : contrastes à vérifier | 26 | 17 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

Violation axe sur la 404 : `color-contrast` (serious, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1.

Notes du rapport : mesure FPS desktop faite en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

- FAIL : **0**
- WARN : **12**
  - Répétitions de phrase sur toutes les pages (accueil, carte, histoire, livraison, réservation) : « Horaires du jour Midi et soir, samedi le soir seulement, fermé le merc… » (2x par page) et « 10h30 à 14h15, 17h00 à 22h45 » (5 à 10x par page).
  - Site : pas de `robots.txt`.
  - Site : pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : ~502 Ko ; HTML 6, JS 20 (gz), CSS 7 (gz), polices 69, images 400 (unités de l'audit).
- 5 pages explorées par l'audit ; 3 pages capturées par `shoot.mjs` (accueil, carte, 404).
