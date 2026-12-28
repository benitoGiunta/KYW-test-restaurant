# QA build : brasserie-edgard / raw-skills

Faits uniquement. Build `scripts/build-site.mjs` exit 0 (5 pages). Serveur statique `dist` sur le port 4504, arrêté après capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-edgard/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/brasserie-edgard-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/brasserie-edgard-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-edgard-raw-skills-build/404/planche.png` |

Remarques sur la capture :
- `shoot.mjs --crawl` a capturé 3 pages (accueil, carte, 404). L'audit a parcouru 4 pages, dont `/maison/` et `/infos/`, qui n'ont pas de dossier de captures.
- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des noms de fichiers (« ignoré 4 », « ignoré 480 ») : les 19 images de chaque page sont assemblées avec la mise en page par défaut (image 1920 × 5280). Bogue de parsing des options dans le script, non corrigé (fichier source non modifié).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| À vérifier contraste (axe) | 27 | 16 | 0 |
| LCP desktop (ms) | 92 (`img.scene__photo`) | 88 (`img`) | 32 (`p`) |
| LCP mobile (ms) | 1100 (`img.scene__photo`) | 1540 (`img`) | 236 (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 7 / 7 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 61 (pire trame 17 ms) | 60 / 60 (17 ms) | 60 / 60 (17 ms) |
| Focus invisible (clavier) | 0 | 1 (`input`) | 0 |
| Focus non visible / lien d'évitement en premier / focus bloqué | 0 / non / non | 0 / non / non | 0 / non / non |
| H1 desktop et mobile | « LA BRASSERIE DE MR EDGARD, À NAMUR » | « LA CARTE DE MR EDGARD » | « Page introuvable » |

Le rapport précise que les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) et que le mobile tourne à 4× de ralentissement CPU en 4G lente.

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## WARN de l'audit

7 WARN :
- Phrase répétée 2 fois : « Tous les jours de 10 h à 22 h 30. » (accueil et `/infos/`)
- Phrase répétée 2 fois sur `/carte/` : tartare de bœuf, burger du chef, Al Giuseppe (3 WARN)
- Pas de `robots.txt`
- Pas de `sitemap`

Le total exact cité par l'audit : 0 FAIL, 7 WARN.

Violation axe détectée uniquement sur la page 404 : `color-contrast` (impact serious, 2 nœuds).
