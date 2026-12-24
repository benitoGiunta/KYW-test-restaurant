# QA revue 1 — terra-law / awwwards

Build : `scripts/q.sh terra-law-awwwards-revue1-build` → exit 0, `dist/terra-law/awwwards/` (6 pages).
Serveur : `serve.mjs dist --port 5821`, journal « serving » OK, arrêté après capture.
Source des chiffres : `.shots-terra-law-awwwards-revue1/<dossier>/report.json`, journaux `.logs/terra-law-awwwards-revue1-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/terra-law/awwwards/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/home/planche.png` |
| Matières `/terra-law/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/terra-law-item/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/terra-law-item/planche.png` |
| 404 du site `/terra-law/awwwards/404.html` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/404-site/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/404-site/planche.png` |
| 404 racine de dist (restaurants, ignorée) | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-terra-law-awwwards-revue1/404/planche.png` |

Note : `scripts/planche.py` a ignoré `--colonnes 4 --largeur 480` (lus comme des fichiers, « ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec 19 images (14 pour la 404 du site) et leur mise en page par défaut.

## Pages du site non capturées par le crawl

- `/terra-law/awwwards/cabinet/`
- `/terra-law/awwwards/mentions/`
- `/terra-law/awwwards/rendez-vous/`

## Chiffres par page

| Mesure | Accueil | Matières | 404 du site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 0 |
| Contraste « à revoir » (axe) | 5 | 3 | 5 |
| CLS bureau / mobile | 0 / 0,015 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 88 | 1328 | 732 |
| LCP mobile, throttle (ms) | 812 | 2164 | 2308 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) | [] | [] | [] |
| FPS défilement bureau (pire trame ms) | 60 (17) | 60 (17) | 60 (17) |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | — |
| Clavier : lien d’évitement en premier (`skipLinkFirst`) | false | false | — |

Clavier, accueil : parcours = « Aller au contenu », « /terra-law/awwwards/ », « Matières », « Cabinet », « Prendre rendez-vous », trois noms d’avocats (numéros de téléphone), « Prendre rendez-vous », « Trouver ma matière », « Réalisé par », puis sortie de page. Le champ `skipLinkFirst` vaut false alors que le premier arrêt est le lien d’évitement : incohérence à vérifier dans le script de mesure.

Clavier, matières : mêmes valeurs (0 focus invisible, 0 sans focus visible, non bloqué).

Mouvement réduit (`reduced`) : champs `hiddenText` et `moving` présents dans les deux rapports ; survol (`hover`) : champs `colorOnly`, `covered`, `cursorFollower`, `noHoverChange`, `targets` présents. Valeurs détaillées non extraites.

Fichiers des rapports : accueil 39, matières 37, 404 racine 27, 404 du site 22.

## Lignes FAIL de l’audit

Aucune. Résultat : `0 FAIL, 10 WARN`.

## WARN de l’audit (10)

- Répétition de phrase (2x) : « Me Julien Bouillard 0496 17 79 92 », « Me Gautier Beaujean 0474 78 44 07 », « Me Sophie Baudoin 0473 76 42 05 » (accueil).
- Répétition de phrase (2x) : « Recours contre le permis d’un tiers devant le Conseil d’État », « Recours contre un refus de permis devant le Conseil d’État » (matières).
- Répétition de phrase : « Master en droit, Université catholique de Louvain » (2x), « Intervient dans le cadre de l’ aide juridique . » (6x), « Il collabore avec Me Julien Bouillard et Me Gautier Beaujean. » (2x) (cabinet, non capturée).
- Site : pas de `robots.txt`, pas de `sitemap`.

## Contrôle métier

Commande : `agents/avocat/v2/controle-metier.sh terra-law awwwards`, journal `.logs/terra-law-awwwards-revue1-metier.log`. Aucune ligne ALERTE, « à juger » ni « montant sur ».
Lignes du contrôle :
- `== terra-law/awwwards : 5 pages`
- `lien 200 https://avocats.be/aide-juridique`
- `lien 200 https://avocats.be/deontologie`
- `code de déontologie lié sur 6 page(s)`
- `polices tierces : 0`
- `404 du site : dist/terra-law/awwwards/404.html`
- `§9 :  litiges lors de l’exécutionExpertise  <section` (ligne sans statut affiché, à lire dans le journal complet)

## Autres constats de fait

- Le crawl a trouvé 3 pages : accueil, matières et la 404 racine de dist (ignorée ici). Le 404 du site a été capturé à part.
- Axe sur la 404 racine (hors site, ignorée) : 1 violation sérieuse `color-contrast`, 2 nœuds.
