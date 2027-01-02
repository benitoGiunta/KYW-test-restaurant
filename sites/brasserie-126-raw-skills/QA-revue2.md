# QA revue 2 — brasserie-126 / raw-skills

Faits uniquement (build, captures, audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/q.sh brasserie-126-raw-skills-revue2-build` : exit 0, 5 pages construites, sitemap créé dans `sites/brasserie-126-raw-skills/dist`.
- Serveur statique `dist` sur le port 4504, arrêté après les captures.

## Pages et captures

Dossier de captures racine : `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-revue2/`

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/raw-skills/` | `.shots-brasserie-126-raw-skills-revue2/home/` | `.shots-brasserie-126-raw-skills-revue2/home/planche.png` |
| La maison `/brasserie-126/raw-skills/maison/` | `.shots-brasserie-126-raw-skills-revue2/brasserie-126-item/` | `.shots-brasserie-126-raw-skills-revue2/brasserie-126-item/planche.png` |
| Page 404 (sonde `--crawl`, URL inexistante) | `.shots-brasserie-126-raw-skills-revue2/404/` | `.shots-brasserie-126-raw-skills-revue2/404/planche.png` |

Les planches font 1920 × 5280 px (4 colonnes × 480 px, 19 vignettes chacune). Le script `planche.py` signale « ignoré 480 » et « ignoré 4 » : les valeurs des options sont lues comme fichiers. La planche est produite malgré ces avertissements.

## Chiffres par page (report.json)

| Indicateur | Accueil | La maison | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, 2 nœuds, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrast à vérifier | 25 | 14 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 76 ms | 88 ms | 40 ms |
| LCP mobile (throttled) | 864 ms (`img.facade__photo`) | 752 ms (`p.salle__chapeau`) | 240 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 61 | 61 / 61 |
| Focus non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Texte masqué en mouvement réduit | 0 | 0 | 0 |
| Mouvement en veille | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol couleur seule | 0 | 2 | 0 |
| Titre H1 | « Brasserie 126 » | « Del et Geo ont rénové la maison » | « Page introuvable » |

## Audit (audit.mjs)

- Pages crawlées : 4 (URL racine : `http://127.0.0.1:4504/brasserie-126/raw-skills/`).
- Poids de la page la plus lourde : `/brasserie-126/raw-skills/maison/`, environ 193 Ko ; HTML 4, JS 1 (gz), CSS 7 (gz), polices 22, images 159.
- Résultat : **0 FAIL, 3 WARN**.
  - WARN `/brasserie-126/raw-skills/infos/` : 11 tirets cadratins ou demi-cadratins (em/en dash) dans le texte visible (« lecture IA » ; à réécrire).
  - WARN `site` : pas de `robots.txt`.
  - WARN `site` : pas de `sitemap`.

Note : le sitemap est pourtant généré dans `dist` par le build (`sitemap-index.xml`). Le WARN de l'audit porte sur la présence d'un sitemap à l'URL attendue par l'audit, à vérifier.

## Lignes FAIL

Aucune.

## Remarques factuelles

- La page `/brasserie-126/raw-skills/infos/` est crawlée par l'audit mais n'a pas de dossier de captures (le shoot a traité 3 URL : accueil, maison, 404).
- Le dossier `404/` correspond à une URL de sonde inexistante (`__shoot-missing-page-…`), non à une page du site.
