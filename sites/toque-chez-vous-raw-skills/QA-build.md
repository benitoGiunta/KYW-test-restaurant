# QA build : toque-chez-vous / raw-skills

Passe : build · Phase : test · Serveur local : `dist/` sur http://127.0.0.1:4504/toque-chez-vous/raw-skills/ (arrêté après les captures).

## Build

- `scripts/build-site.mjs sites/toque-chez-vous-raw-skills` : exit 0, 6 pages construites en 1,23 s, `sitemap-index.xml` créé.
- Sortie : `dist/toque-chez-vous/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/home/planche.png` |
| toque-chez-vous-item (`/menus/`) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/toque-chez-vous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-build/404/planche.png` |

- Le crawl a trouvé 5 pages ; le tir a produit 3 dossiers de captures (home, menus, 404).
- Planches : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches sont donc sorties avec la mise en page par défaut, 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json, summary.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | CLS desktop / mobile | LCP desktop / mobile | Débordement X | Petites cibles | Focus invisible / sans focus visible | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 (0) | 0 / 0 | 104 ms / 908 ms | non | 0 | 0 / 0 | ok ; 27 contrastes à vérifier |
| menus (`toque-chez-vous-item`) | 0 | 0 | 0 (0) | 0 / 0 | 104 ms / 1412 ms | non | 0 | 0 / 0 | ok ; 46 contrastes à vérifier |
| 404 | 0 | 0 | 1 règle, 2 nœuds (0 ajouté) : `color-contrast` | 0 / 0 | 36 ms / 224 ms | non | 1 (« la page d'accueil » 128 × 20) | 0 / 0 | pas de lien d'évitement en premier ; focus quitte la page après « Réalisé par » |

- FPS desktop (headless, GPU logiciel, plancher) : 61 sur les trois pages. FPS mobile : 60 (home), 61 (menus, 404).
- Mouvement : aucun mouvement en veille ; `movingReduced` faux sur les trois pages.
- Éléments cachés signalés par le contrôle texte réduit : 0.
- Contrastes : sur la 404, `.kyw-footer__note` et un `span` sont à 4,36:1 (`#6b787d` sur `#fbfaf8`), seuil 4,5:1.
- Hover sans changement : 2 sur la 404 ; 0 sur home et menus.
- Couleur seule (`colorOnly`) : 2 sur home, 1 sur menus, 0 sur 404.

## Audit (`audit.mjs`)

- Log : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-raw-skills-build-audit.log`
- Lignes FAIL : aucune (0 FAIL).
- WARN : 4.
- Pages crawlées : 5. Page la plus lourde : `/toque-chez-vous/raw-skills/chef/`, environ 371 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 49, images 312.
