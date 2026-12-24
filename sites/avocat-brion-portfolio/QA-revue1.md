# QA revue1 — avocat-brion, variante portfolio (version avocat-v1)

Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/avocat-brion/portfolio/`, 17 pages, exit 0.
Serveur local : port 4501, arrêté après captures.
Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers de pages. Audit : 16 pages explorées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-brion/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/home/planche.png` |
| `/avocat/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/avocat-brion-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-portfolio-revue1/404/planche.png` |

Note : `planche.py` lit les valeurs `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Le résultat est tout de même en 1920 px de large (4 × 480), donc la mise en page demandée est bien appliquée.

## Chiffres par page

| Métrique | Accueil | /avocat/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contrast à vérifier (axe) | 16 | 7 | 0 |
| LCP desktop | 56 ms (`p.affiche__marque`) | 56 ms (`p.affiche__marque`) | 32 ms (`p`) |
| CLS desktop | 0,013 | 0,001 | 0 |
| LCP mobile (throttled) | 884 ms (`p.affiche__marque`) | 872 ms (`p.affiche__marque`) | 220 ms (`p`) |
| CLS mobile | 0,024 | 0,018 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible tactile (min) desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| FPS scroll desktop (worst frame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| FPS scroll mobile (worst frame) | 60 (33 ms) | 60 (17 ms) | 60 (17 ms) |
| Temps de chargement desktop | 82 ms | 74 ms | 17 ms |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Hover : texte seul en couleur / cible recouverte / sans changement au survol | 1 / 1 / 2 | 0 / 0 / 3 | 0 / 0 / 2 |
| Réduction de mouvement : texte caché | 0 | 0 | 0 |
| Réduction de mouvement : animation active | non | non | non |
| WebGL | absent | absent | absent |

Détails signalés :
- Accueil, hover : `h-02 a "01 Famille"` (couleur seule au survol), `a "En savoir plus: famille"` (cible recouverte).
- 404 : violation axe `color-contrast` (2 nœuds). Le texte « la page d'accueil » est une cible de 128×20 px, sous le seuil tactile.
- Titres : accueil « Yvon Brion | Avocat à Namur », /avocat/ « L’avocat | Yvon Brion, avocat », 404 « Page introuvable · KYW ».

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- 16 pages explorées, page la plus lourde `/avocat-brion/portfolio/` (~423 KB ; JS 61 KB gz ; CSS 5 KB gz ; polices 117 ; images 235).

## Fichiers non modifiés

Aucun fichier source modifié. Pas de commit. Les captures et `.logs/` sont dans des dossiers ignorés.
