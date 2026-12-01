# QA revue 1 : pho-bo, variante legacy (faits)

Build : `sites/pho-bo-legacy` → `dist/pho-bo/legacy/` (3 pages, exit 0, journal `.logs/pho-bo-legacy-revue1-build.log`).
Serveur : `dist/` sur `http://127.0.0.1:4503/pho-bo/legacy/` (arrêté après les captures).
Captures : `.shots-pho-bo-legacy-revue1/` (summary.json à la racine). Journal shoot : `.logs/pho-bo-legacy-revue1-shoot.log`.
Audit : `.logs/pho-bo-legacy-revue1-audit.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pho-bo/legacy/` | `.shots-pho-bo-legacy-revue1/home/` | `.shots-pho-bo-legacy-revue1/home/planche.png` |
| Carte `/pho-bo/legacy/carte/` | `.shots-pho-bo-legacy-revue1/pho-bo-item/` | `.shots-pho-bo-legacy-revue1/pho-bo-item/planche.png` |
| 404 `/__shoot-missing-page-*` | `.shots-pho-bo-legacy-revue1/404/` | `.shots-pho-bo-legacy-revue1/404/planche.png` |

Note sur les planches : `scripts/planche.py` a été appelé avec `--colonnes 4 --largeur 480` ; le script a signalé ces trois arguments comme fichiers ignorés (« ignoré 4 », « ignoré 480 »). Les planches sont produites (1920 × 5280 px, 19 images chacune) mais les options n'ont pas été appliquées. Syntaxe à vérifier dans le script.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (`color-contrast`, serious) |
| Contrast à vérifier (axe) | 10 | 4 | 0 |
| LCP desktop | 564 ms (img) | 524 ms (img) | 40 ms (p) |
| LCP mobile | 1200 ms (img) | 2100 ms (img) | 212 ms (p) |
| CLS desktop | 0,006 | 0,002 | 0 |
| CLS mobile | 0,001 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Scroll FPS desktop (min frame) | 60 (33 ms) | 61 (17 ms) | 61 (17 ms) |
| Scroll FPS mobile (min frame) | 60 (17 ms) | 61 (17 ms) | 61 (17 ms) |
| Éléments hors écran de focus | 0 | 0 | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Survol : éléments couverts | 0 | 0 | 0 |
| Survol : sans changement | 1 (h-05 « Phở Bo, accueil ») | 2 (h-04 « Phở Bo, accueil », h-07 « Soupe phở ») | 2 (h-01, h-02) |
| Survol : changement de couleur seul | 6 | 5 | 0 |
| Cibles de survol testées | 7 | 7 | 2 |
| Canvas WebGL présent | non | non | non |

Remarques du rapport : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas mesure matérielle) ; les mesures mobiles sont faites à 4x de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 22 WARN**.

Détail des 22 WARN (`grep ^WARN .logs/pho-bo-legacy-revue1-audit.log`) :
- Accueil (11) : pas de lien canonique ; og:title, og:description, og:image et twitter:card absents ; phrase répétée 2x (« Pas de livraison à domicile… ») ; phrase répétée 4x (« 11 h 00 à 16 h 00 ») ; 4 fontes TTF/OTF livrées au lieu de woff2.
- Carte (9) : pas de lien canonique ; og:title, og:description, og:image et twitter:card absents ; 4 fontes TTF/OTF livrées au lieu de woff2.
- Site (2) : pas de robots.txt ; pas de sitemap.

Décompte : 11 + 9 + 2 = 22.

Poids indiqué par l'audit (page la plus lourde, accueil) : ~1108 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), fontes 281, images 818.

## Non fait

- Pas d'analyse de design, pas de jury.
- Aucun fichier source modifié, aucun commit.
