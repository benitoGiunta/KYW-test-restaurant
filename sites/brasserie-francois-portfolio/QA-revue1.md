# QA revue 1 — brasserie-francois, variante portfolio (faits)

Build : `sites/brasserie-francois-portfolio` → `dist/brasserie-francois/portfolio/`, exit 0 (7 pages).
Serveur local : `dist` sur http://127.0.0.1:4501/brasserie-francois/portfolio/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche | État |
|---|---|---|---|
| home (accueil) | `.shots-brasserie-francois-portfolio-revue1/home/` (13 d-*, 14 h-*, 4 k-*, 6 m-*, 2 r-*, report.json) | `.shots-brasserie-francois-portfolio-revue1/home/planche.png` (19 images) | complet |
| brasserie-francois-item (carte) | `.shots-brasserie-francois-portfolio-revue1/brasserie-francois-item/` (12 d-*, pas de m-*, pas de report.json) | `.shots-brasserie-francois-portfolio-revue1/brasserie-francois-item/planche.png` (13 images) | partiel : capture interrompue |
| 404 | `.shots-brasserie-francois-portfolio-revue1/404/` | aucune | dossier vide : capture interrompue |

Capture incomplète : le run `shoot.mjs --crawl` est resté bloqué sur la page carte pendant plus de 15 min, puis a été arrêté. Le `summary.json` indique `Target page, context or browser has been closed` pour carte et 404. Seul `home/report.json` existe. Les pages brunch, histoire, salle, reservation et carte complètes ne sont pas capturées.

Planches : `planche.py` ignore `--colonnes` et `--largeur` (ils sont lus comme des fichiers, avertissements « ignoré »). Disposition par défaut.

## Chiffres (home, report.json)

- Erreurs console (`errors`) : 0. Requêtes en échec (`failed`) : 0.
- axe : 0 violation, 0 sérieuse, 5 contrastes à vérifier (contrastNeedsReview).
- Bureau : LCP 140 ms (élément span), CLS 0, loadMs 145, loaderMs 1997, settledMs 3686, débordement horizontal false, éléments trop petits 0, WebGL non actif, défilement 60 fps (pire trame 17 ms).
- Mobile (4x CPU, slow 4G) : LCP 1044 ms (élément span), CLS 0, loadMs 2492, loaderMs 2599, settledMs 4551, débordement horizontal false, éléments trop petits 0, défilement 60 fps (pire trame 33 ms). H1 : « BRASSERIE FRANÇOIS ».
- Mouvement réduit : `moving` false, texte caché 0.
- Clavier : 12 arrêts de tabulation, lien d'évitement (« Aller au contenu ») présent mais pas en premier arrêt (`skipLinkFirst` false), 0 focus non visible, 0 focus invisible, pas de piège (`stuck` false).
- Survol : 6 cibles testées (h-01 à h-06), réaction de type « moves ».

## Audit (audit.mjs)

- 6 pages explorées depuis l'accueil.
- Résultat : 0 FAIL, 10 WARN.
- WARN répétés (phrase en double) :
  - « Ouvert 7 jours sur 7 : repas de 12 h à 15 h et dès 18 h, brunch le dim » : accueil, carte, brunch, salle, histoire, reservation (2 occurrences chacun).
  - « Dimanche, de 11 h à 15 h » : accueil et brunch (3 occurrences chacun).
- WARN site : pas de robots.txt, pas de sitemap (le sitemap-index.xml est pourtant généré dans `dist/`; à vérifier).
- Page la plus lourde : `/brasserie-francois/portfolio/`, ~643 Ko ; HTML 8, JS 62 (gz), CSS 5 (gz), polices 111, images 457.

## Lignes FAIL

Aucune.

## Reste à faire

- Relancer les captures des pages carte, 404, brunch, histoire, salle, reservation, séparément (`shoot.mjs <url> --out …`) ; le crawl complet est bloqué.
- Pas de commit (consigne). `dist/` n'a pas été modifié par cette revue, hors build.
