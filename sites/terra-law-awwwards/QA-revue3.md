# QA revue 3 — terra-law / awwwards (avocat-v2)

Build : `pnpm`-free, `node scripts/build-site.mjs sites/terra-law-awwwards` → `dist/terra-law/awwwards/` (exit 0, 6 pages).
Serveur : `serve.mjs dist --port 5821` (arrêté après les captures). URL : `http://127.0.0.1:5821/terra-law/awwwards/`.

## Captures et planches

Pages capturées par le crawl (`shoot.mjs --crawl --nav`) : 2 pages + la 404 du site.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/terra-law/awwwards/` (accueil) | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/home/planche.png` |
| `/terra-law/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/terra-law-item/planche.png` |
| `/terra-law/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue3/404-site/planche.png` |

La 404 du dossier `.shots-terra-law-awwwards-revue3/404/` (racine de `dist/`) est ignorée.

Planches : 19 images (accueil, matières), 14 images (404). Le script `planche.py` a été lancé avec `--colonnes 4 --largeur 480` ; il a lu `4` et `480` comme fichiers (ignorés, 3 colonnes par défaut).

Pages du site non capturées par le crawl (à capturer par l'agent suivant) :
- `/terra-law/awwwards/cabinet/`
- `/terra-law/awwwards/mentions/`
- `/terra-law/awwwards/rendez-vous/`

## Chiffres par page (report.json)

Bureau = `desktop`, mobile = `mobile` (ralenti 4x CPU, 4G lente). Le FPS bureau tourne en rendu logiciel (plancher, pas une mesure réelle).

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Axe « contrast à vérifier » | 5 | 3 | 5 |
| LCP bureau (ms) | 48 (`span.mega`) | 1356 (`h1.titre`) | 752 (`h2#talon-titre.mega`) |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms) | 912 (`span.chapo`) | 2156 (`p.muted`) | 2312 (`p.chapo`) |
| CLS mobile | 0.015 | 0 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège (stuck) | non | non | non |

Note : le lien « Aller au contenu » est le premier arrêt de tabulation sur les trois pages, mais `skipLinkFirst` vaut `false` dans le rapport : à vérifier par l'agent suivant.

Accueil, arrêts clavier relevés : « Aller au contenu », accueil, Matières, Cabinet, Prendre rendez-vous, trois téléphones d'avocats, Prendre rendez-vous, Trouver ma matière, Urbanisme, Environnement.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 10 WARN**.

WARN :
- Phrases répétées (sentence repeated) : accueil 3 (noms et téléphones des trois avocats) ; matières 2 (intitulés de recours) ; cabinet 3 (« Master en droit, Université catholique de Louvain » ×2 ; « Intervient dans le cadre de l’ aide juridique . » ×6 ; « Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. » ×2).
- Site : « no robots.txt » ; « no sitemap ». Le build produit pourtant `sitemap-index.xml` dans `sites/terra-law-awwwards/dist` (écrit par `@astrojs/sitemap`) ; le contrôle de l'audit ne le voit pas dans `dist/terra-law/awwwards/`.

Le journal complet est dans `/home/user/KYW-test-restaurant/.logs/terra-law-awwwards-revue3-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh terra-law awwwards`)

Aucune ligne ALERTE, « à juger » ni « montant sur ».

Sorties relevées, sans étiquette d'alerte :
- Liens externes : `https://avocats.be/aide-juridique` → 200 ; `https://avocats.be/deontologie` → 200.
- Code de déontologie lié sur 6 page(s).
- Polices tierces : 0.
- 404 du site : `dist/terra-law/awwwards/404.html`.
- Ligne non étiquetée : « §9 : litiges lors de l’exécutionExpertise » (`<section `), à lire par le réviseur.

Journal : `/home/user/KYW-test-restaurant/.logs/terra-law-awwwards-revue3-metier.log`.
