# QA revue 1 : bord-o-wepion / raw-skills

Faits extraits des report.json (captures et audit). Aucune analyse de design. Aucun fichier source modifié.

## Build

- `sites/bord-o-wepion-raw-skills` : exit 0, 5 pages construites, sitemap créé. Journal : `.logs/bord-o-wepion-raw-skills-revue1-build.log`.
- Sortie servie : `dist/bord-o-wepion/raw-skills/` (serveur `serve.mjs dist --port 4504`, arrêté après usage).

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil `/bord-o-wepion/raw-skills/` | `.shots-bord-o-wepion-raw-skills-revue1/home/` | `.shots-bord-o-wepion-raw-skills-revue1/home/planche.png` | 39 |
| Carte `/carte/` (bord-o-wepion-item) | `.shots-bord-o-wepion-raw-skills-revue1/bord-o-wepion-item/` | `.shots-bord-o-wepion-raw-skills-revue1/bord-o-wepion-item/planche.png` | 40 |
| 404 (page manquante) | `.shots-bord-o-wepion-raw-skills-revue1/404/` | `.shots-bord-o-wepion-raw-skills-revue1/404/planche.png` | 28 |

Planches : 4 colonnes, 480 px de large par vignette, 19 images chacune. Journaux : `.logs/bord-o-wepion-raw-skills-revue1-planche-*.log`.
Le shoot a couvert 3 pages (home, carte, 404). L'audit a crawlé 4 pages (dont `/maison/` et `/infos/`), non capturées.

## Chiffres par page (desktop / mobile)

| Page | Erreurs console | Requêtes en échec | Violations axe | LCP desktop | LCP mobile | CLS desktop / mobile | Débordement X desktop / mobile | Éléments cachés (offenders) desktop / mobile | Petites cibles desktop / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (serious 0, contraste à revoir 61) | 132 ms (img.scene__photo) | 856 ms (img.scene__photo) | 0 / 0 | non / non | 0 / 0 | 2 / 2 | 12 arrêts, pas de focus invisible, pas de lien d'évitement en premier, pas bloqué |
| Carte | 0 | 0 | 0 (serious 0, contraste à revoir 116) | 80 ms (img) | 1024 ms (img) | 0 / 0 | non / non | 0 / 0 | 2 / 2 | pas de focus invisible, pas de lien d'évitement en premier, pas bloqué |
| 404 | 0 | 0 | 1 (serious 1) | 48 ms (p) | 256 ms (p) | 0 / 0 | non / non | 0 / 0 | 1 / 1 | non renseigné dans le rapport |

Détail de la violation 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, couleur #6b787d sur #fbfaf8, ratio 4.36:1 pour 4.5:1 requis.

Petites cibles relevées (accueil et carte, identiques) : `081/812` (92x16 px) et `brasserie@bord-o.be` (140x16 px).

## Audit (`audit.mjs`)

Journal : `.logs/bord-o-wepion-raw-skills-revue1-audit.log`.

- FAIL : 0
- WARN : 6
  - `/bord-o-wepion/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/carte/` : 3 tirets em/en
  - `/maison/` : 2 tirets em/en
  - `/infos/` : 15 tirets em/en
  - site : pas de robots.txt
  - site : pas de sitemap (le build en produit un : `sitemap-index.xml` dans `sites/bord-o-wepion-raw-skills/dist`, à vérifier côté serveur)
- Poids : page la plus lourde `/maison/` ≈ 989 KB (HTML 6, JS 1 gz, CSS 4 gz, polices 41, images 937).
