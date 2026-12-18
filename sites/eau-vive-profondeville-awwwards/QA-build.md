# QA build : eau-vive-profondeville / awwwards (passe build, phase test)

Build : `scripts/build-site.mjs` exit 0, 5 pages construites, sortie `dist/eau-vive-profondeville/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté à la fin).
Captures : `shoot.mjs --crawl --nav` : 3 dossiers de pages, 0 échec de capture hors 404 déjà attendu.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/eau-vive-profondeville/awwwards/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/home/planche.png` |
| Carte `/eau-vive-profondeville/awwwards/carte/` (h1 « La carte ») | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/eau-vive-profondeville-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-awwwards-build/404/planche.png` |

Les planches font 1920 x 5280 px, 19 vignettes chacune (4 colonnes de 480 px).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds) |
| Contrastes à vérifier (axe) | 23 | 16 | 0 |
| LCP desktop (ms) | 152 | 44 | 132 |
| CLS desktop | 0 | 0,001 | 0 |
| LCP mobile (ms) | 1264 | 864 | 208 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Éléments hors de la page (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 8 | 7 | 1 |
| Texte caché | 0 | 0 | 0 |
| Clavier : focus sans contour visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Remarque du rapport : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure réelle) ; le mobile est ralenti x4 en 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**. Site crawlé : 4 pages (`/`, `/carte/`, `/histoire/`, `/reservation/`), poids le plus lourd `/histoire/` (~1170 Ko).
- WARN :
  1. `/eau-vive-profondeville/awwwards/` : titre de 75 caractères (cible <= 70).
  2. `/eau-vive-profondeville/awwwards/` : meta description de 184 caractères (cible 50 à 160).
  3. `/reservation/` : phrase répétée 4 fois « 12 h à 14 h · 19 h à 21 h ».
  4. `/reservation/` : phrase répétée 2 fois « Fermeture annuelle de la fin août au début septembre. ».
  5. Site : pas de `robots.txt`.
  6. Site : pas de `sitemap`.

## Écarts à noter

- Le crawl de l'audit couvre 4 pages (dont `/histoire/` et `/reservation/`) ; `shoot.mjs` n'a produit de captures que pour 3 dossiers (accueil, carte, 404). Pas de capture pour `/histoire/` ni `/reservation/` dans cette passe.
- `scripts/planche.py` traite `--colonnes` et `--largeur` comme des fichiers (message « ignoré »), mais les valeurs 4 et 480 sont bien appliquées (planche 1920 px de large).
- Le serveur de la première tentative est mort avant la capture (connexion refusée) ; relancé en détaché, la capture a ensuite réussi.
