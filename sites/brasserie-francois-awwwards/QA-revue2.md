# QA revue 2 — brasserie-francois, variante awwwards (faits)

Build : `scripts/q.sh brasserie-francois-awwwards-revue2-build` → exit 0, `dist/brasserie-francois/awwwards/` (5 pages).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502`, arrêté après les captures.
Captures : `.shots-brasserie-francois-awwwards-revue2/` (3 dossiers : `home`, `brasserie-francois-item`, `404`).
Journal shoot : `.logs/brasserie-francois-awwwards-revue2-shoot.log` (3 pages shot).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-francois/awwwards/` | `.shots-brasserie-francois-awwwards-revue2/home/` (13 d-*.png, 6 m-*.png) | `.shots-brasserie-francois-awwwards-revue2/home/planche.png` |
| Carte `/brasserie-francois/awwwards/carte/` | `.shots-brasserie-francois-awwwards-revue2/brasserie-francois-item/` (13 d, 6 m) | `.shots-brasserie-francois-awwwards-revue2/brasserie-francois-item/planche.png` |
| Page 404 (URL inexistante, capturée par le crawl) | `.shots-brasserie-francois-awwwards-revue2/404/` (13 d, 6 m) | `.shots-brasserie-francois-awwwards-revue2/404/planche.png` |

Planches : 1920 × 5280 px, 19 vignettes chacune (`--colonnes 4 --largeur 480`). Les lignes « ignoré 4 / ignoré 480 » de `planche.py` viennent de son analyse des options (les valeurs sont lues comme fichiers) ; sans effet sur la planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contraste à revoir (axe) | 36 | 8 | 0 |
| LCP desktop (ms) | 212 | 56 | 36 |
| CLS desktop | 0.001 | 0 | 0 |
| LCP mobile (ms, throttled) | 2216 | 1000 | 240 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments WebGL masqués | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : retour couleur seul | 1 | 0 | 0 |
| Survol : élément recouvert | 0 | 0 | 0 |
| Survol : aucun changement au survol | 0 | 1 | 2 |

Détails utiles :
- Accueil, contraste à revoir : premier cas relevé « la page d'accueil 128x20 ».
- 404, violation `color-contrast` : 2 nœuds, impact serious (libellé du premier nœud : « la page d'accueil 128x20 », repris tel quel du rapport).
- 404, cibles trop petites : « h-01 a "Réserver une table" » et « h-03 a "La carte" » (libellés de l'en-tête, sans lien valide sur une page 404 : à confirmer).
- Accueil, survol retour couleur seul : 1 cible.
- Carte, survol sans changement : 1 cible.
- Clavier, lien d'évitement : `skipLinkFirst` vaut faux sur les trois pages (le premier arrêt n'est pas le lien d'évitement).
- Desktop : FPS de défilement 60 ; le rapport indique que le rendu desktop est exécuté sur GPU logiciel (plancher, pas une mesure matérielle). Mobile : CPU ralenti x4, réseau 4G lent.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 3 WARN**.
- WARN `/brasserie-francois/awwwards/` : phrase répétée 2 fois : « Brunch du dimanche de septembre à juin ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a créé `sitemap-index.xml` dans `sites/brasserie-francois-awwwards/dist` ; l'audit ne le détecte pas, cause non vérifiée.)
- Audit : « 4 pages crawled » ; page la plus lourde `/brasserie-francois/awwwards/` : ~581 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 70, images 438). Le détail des 4 pages n'a pas été relevé.

## Points non vérifiés

- Les captures n'ont été ni relues une à une ni analysées pour le design (demande : faits seulement).
- La page 404 capturée est une URL inexistante du serveur (`__shoot-missing-page-…`) ; ses résultats (contraste, cibles) concernent donc la page d'erreur réellement servie.
- Aucun fichier source modifié, aucun commit.
