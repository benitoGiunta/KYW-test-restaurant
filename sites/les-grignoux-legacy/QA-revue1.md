# QA revue 1 — les-grignoux / legacy (phase test)

Faits seulement, mesurés sur le build local `dist/les-grignoux/legacy/` servi sur http://127.0.0.1:4503/les-grignoux/legacy/ (serveur arrêté après les mesures). Aucun fichier source modifié, aucun commit.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/les-grignoux/legacy/`) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/home/planche.png` |
| Carte (`/les-grignoux/legacy/carte/`) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/les-grignoux-item/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/les-grignoux-item/planche.png` |
| 404 (page introuvable) | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-les-grignoux-legacy-revue1/404/planche.png` |

Non capturées par `shoot.mjs --crawl --nav` : `/pratique/` et `/autres-brasseries/` (l'audit les parcourt, les captures non).

Note outil : `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » (les valeurs de `--colonnes` et `--largeur` sont lues comme fichiers). La planche est produite quand même en 1920 px de large (4 colonnes × 480 px), donc les options sont appliquées.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop / mobile (ms) | 68 / 888 (élément : img / h1) | 52 / 760 (élément : p) | 28 / 212 (élément : p) |
| CLS desktop / mobile | 0,002 / 0 | 0,005 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur desktop / mobile (px) | 4675 / 6413 | 3813 / 5667 | 900 / 844 |
| Éléments cachés en mouvement réduit | 0 | 0 | 0 |
| Éléments WebGL masqués (mobile) | 0 | 0 | 0 |
| Clavier : bloqué / focus invisible / focus sans indicateur | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |
| Clavier : premier arrêt | « Aller au contenu » | « Aller au contenu » | « la page d'accueil » |
| Survol sans changement | 0 | 0 | 2 (liens « la page d'accueil », « Réalisé par ») |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Cibles tactiles petites (échantillon) | crédits photo (152×24, 108×24, 211×17), « Brasserie Sauvenière » mobile 214×20 | crédits photo (173×17, 152×24, 108×24) | « la page d'accueil » 128×20 |

Captures d'interaction : accueil 7 survols (h-01 à h-07) et 2 focus clavier ; carte 3 pages de survol et 2 focus ; 404 2 survols et 2 focus.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN** ; 4 pages explorées (`/`, `/carte/`, `/pratique/`, `/autres-brasseries/`). Poids de la page la plus lourde : environ 470 Ko (HTML 5, JS 1 gz, CSS 5 gz, polices 51, images 409).

WARN :
1. `/les-grignoux/legacy/` : pas de `og:image`
2. `/les-grignoux/legacy/carte/` : pas de `og:image`
3. `/les-grignoux/legacy/pratique/` : pas de `og:image`
4. `/les-grignoux/legacy/autres-brasseries/` : pas de `og:image`
5. site : pas de `robots.txt`
6. site : pas de `sitemap`

Les logs de build et de capture sont dans `.logs/les-grignoux-legacy-revue1-build.log`, `.logs/les-grignoux-legacy-revue1-shoot.log`, `.logs/les-grignoux-legacy-revue1-audit.out`.
