# QA build — citalex-avocat-awwwards (passe build, avocat-v1)

Build : `scripts/build-site.mjs sites/citalex-avocat-awwwards` → exit 0, 7 pages, dist `dist/citalex-avocat/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après contrôle).
Captures : `.shots-citalex-avocat-awwwards-build/` (shoot : 3 pages photographiées ; l'audit a crawlé 6 pages).

## Pages photographiées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/awwwards/` | `.shots-citalex-avocat-awwwards-build/home/` | `.shots-citalex-avocat-awwwards-build/home/planche.png` |
| Matières `/citalex-avocat/awwwards/matieres/` (dossier `citalex-avocat-item`) | `.shots-citalex-avocat-awwwards-build/citalex-avocat-item/` | `.shots-citalex-avocat-awwwards-build/citalex-avocat-item/planche.png` |
| 404 (page inexistante) | `.shots-citalex-avocat-awwwards-build/404/` | `.shots-citalex-avocat-awwwards-build/404/planche.png` |

Remarque : les planches ont été produites avec `scripts/planche.py` sans les options `--colonnes 4 --largeur 480` (passées comme fichiers, ignorées). Dimensions obtenues : 1920 × 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| LCP desktop (ms) | 116 | 100 | 32 |
| LCP mobile (ms) | 1320 | 952 | 216 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Violations axe sérieuses | 1 (color-contrast) | 1 (color-contrast) | 1 (color-contrast, 2 nœuds) |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Survol sans changement | 1 | 1 | 2 |
| Couleur seule | 0 | 1 | 0 |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement idle | oui | non | non |

Détail des violations axe :
- Accueil : `.pied__nom` (#35606a sur #1f4147, 1,59:1, seuil 3:1). 21 nœuds « contrastNeedsReview ».
- Matières : `.pied__nom` (#35606a sur #1f4147, 1,59:1). 19 nœuds « contrastNeedsReview ».
- 404 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

## Audit SEO / site (audit.mjs)

- 6 pages crawlées : accueil, matieres, cabinet, honoraires, rendez-vous, mentions (+ 404 sondée).
- Résultat : **0 FAIL, 16 WARN**.
- WARN répétés « phrase répétée » : horaires « 10 h 30 à 12 h et 14 h à 17 h » et « 10 h 30 à 12 h » (toutes pages), « Droit commercial, des sociétés et contrats » (matières), « Durant les vacances scolaires, le cabinet travaille à bureau fermé les » (rendez-vous).
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Page la plus lourde : `/citalex-avocat/awwwards/cabinet/`, environ 592 Ko ; HTML 4, JS 60 (gz), CSS 5 (gz), polices 73, images 450.

Note : le build écrit `sitemap-index.xml` dans `sites/citalex-avocat-awwwards/dist` (pas dans `dist/citalex-avocat/awwwards/` servi) ; c'est pour cela que l'audit signale l'absence de sitemap sur le site servi.
