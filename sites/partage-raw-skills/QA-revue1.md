# QA revue 1 : partage / raw-skills

Faits uniquement (captures, rapports et audit). Serveur local `dist/` sur le port 4504, build `scripts/build-site.mjs` exit 0.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/partage/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/home/planche.png` |
| Carte `/partage/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/partage-item/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/partage-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-partage-raw-skills-revue1/404/planche.png` |

Remarque : le crawl de l'audit compte 4 pages (dont `/partage/raw-skills/infos/`), alors que la capture n'a produit que les 3 dossiers ci-dessus. La page `infos/` n'a pas de dossier de captures.

Remarque sur la planche : `scripts/planche.py` lit `--colonnes 4 --largeur 480` correctement (planche 1920 px de large, 4 colonnes), mais affiche « ignoré 4 » et « ignoré 480 » car ses arguments positionnels ne filtrent pas les valeurs des options. Sans effet sur la planche produite (19 vignettes par page).

## Chiffres par page (report.json / summary.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (`color-contrast`, 2 nœuds, serious) |
| Violations axe serious | 0 | 0 | 1 |
| Contrast à revoir (axe, needs review) | 24 | 34 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 72 | 68 | 48 |
| LCP mobile (ms, throttlé) | 864 | 1556 | 244 |
| Chargement load desktop / mobile (ms) | 53 / 872 | 48 / 1547 | 25 / 425 |
| Stabilisation premier écran (ms) | 2431 | 2397 | 2195 |
| FPS scroll desktop / mobile | 61 / 61 | 60 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Texte caché en mode réduit | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Animation au repos (idleMotion) | non | non | non |
| Focus clavier visible manquant | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 |
| Info par couleur seule (colorOnly) | 3 | 2 | 0 |
| Lien d'évitement premier | non | non | non |
| Arrêts clavier (tab) | 12 | 12 | 3 |
| Cibles survol testées | 7 | 7 | 2 |
| Hauteur page desktop / mobile (px) | 4248 / 5103 | 4578 / 5934 | 900 / 844 |

Détail de la violation axe sur la 404 : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (minimum 4,5:1).

## Audit (`audit.mjs`)

- 0 FAIL, 4 WARN.
- WARN `/partage/raw-skills/` : phrase répétée 2 fois : « L’expérience se vit dans le partage. »
- WARN `/partage/raw-skills/infos/` : phrase répétée 2 fois : « Fermé le dimanche, le lundi et le mardi midi. »
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.
- Page la plus lourde : `/partage/raw-skills/carte/`, environ 450 Ko (8 HTML, 1 JS gz, 6 CSS gz, 38 polices, 397 images).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Les captures et la planche sont dans `.shots-partage-raw-skills-revue1/` (non versionné).
