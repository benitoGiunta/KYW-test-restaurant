# QA revue 2 : avocats-svs, variante portfolio

Build : `scripts/build-site.mjs sites/avocats-svs-portfolio`, exit 0, 14 pages construites.
Serveur local : `dist/` sur http://127.0.0.1:4501/ (arrêté après les captures).

## Captures et planches

Couverture : le crawl de `shoot.mjs --crawl --nav` n'a retenu que 3 pages (accueil, fiche matière `avocats/`, 404).
Les 11 autres pages construites (matières, mentions, rendez-vous, contact et autres) ne sont pas capturées.

| Page | Dossier de captures | Planche | Captures |
|---|---|---|---|
| accueil `/avocats-svs/portfolio/` | `.shots-avocats-svs-portfolio-revue2/home/` | `.shots-avocats-svs-portfolio-revue2/home/planche.png` | 19 (d-, m-, h-) |
| fiche `/avocats-svs/portfolio/avocats/` | `.shots-avocats-svs-portfolio-revue2/avocats-svs-item/` | `.shots-avocats-svs-portfolio-revue2/avocats-svs-item/planche.png` | 19 |
| 404 | `.shots-avocats-svs-portfolio-revue2/404/` | `.shots-avocats-svs-portfolio-revue2/404/planche.png` | 19 |

Remarque : `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (elles sont lues comme des fichiers) ; les planches sont produites en 1920 × 5280 px.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche avocats | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| axe contrastNeedsReview | 12 | 5 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 44 | 56 | 24 |
| LCP mobile (ms) | 984 | 984 | 212 |
| Élément LCP mobile | `p.affiche__situation` | `p.affiche__noms` | `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | aucune | aucune | desktop et mobile : « la page d'accueil 128x20 » |
| Chargement desktop / mobile (ms) | 61 / 1846 | 48 / 1853 | 13 / 403 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 60 (33) | 60 (17) / 60 (17) | 61 (17) / 61 (17) |
| Clavier : arrêts de focus | 12 | 12 | n/a |
| Clavier : focus invisible / absent / bloqué | 0 / 0 / non | 0 / 0 / non | n/a |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Note de l'outil : les FPS desktop sont mesurés sur GPU logiciel (plancher, non représentatif) ; les mesures mobiles sont en CPU ralenti 4x.

## Audit (`audit.mjs`, racine http://127.0.0.1:4501/avocats-svs/portfolio/)

- 13 pages explorées par l'audit (plus que les 3 captures).
- **0 FAIL, 6 WARN.**
- WARN :
  - phrase répétée 7 fois : « Appeler le 081 22 33 26 Lire la matière » (accueil)
  - phrase répétée 2 fois : « À 500 mètres du Palais de Justice de Namur. » (accueil, contact, rendez-vous)
  - site : absence de robots.txt
  - site : absence de sitemap (le build produit pourtant `sitemap-index.xml` dans `dist/`, à vérifier)
- Poids de la page la plus lourde (accueil) : environ 160 Ko ; HTML 4, JS 62 (gz), CSS 6 (gz), polices 78, images 11.

## Lignes FAIL

Aucune ligne FAIL dans l'audit.

## Points bloquants relevés

- Violation axe `color-contrast` (serious) sur la page 404 : 2 nœuds.
- Cibles tactiles de 128 × 20 px sur la page 404 (desktop et mobile).
