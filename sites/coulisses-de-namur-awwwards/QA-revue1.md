# QA revue 1 : coulisses-de-namur (awwwards)

Faits seulement (captures, mesures, audit). Build : `dist/coulisses-de-namur/awwwards/`, serveur local `http://127.0.0.1:4502/coulisses-de-namur/awwwards/` (arrêté). Aucun fichier source modifié, aucun commit.

Build : exit 0, 5 pages construites (1,39 s).

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /coulisses-de-namur/awwwards/ | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/home/planche.png` |
| Carte | /coulisses-de-namur/awwwards/carte/ (dossier nommé `coulisses-de-namur-item`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/coulisses-de-namur-item/planche.png` |
| 404 | /__shoot-missing-page-… (page introuvable) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-awwwards-revue1/404/planche.png` |

Les planches sont sorties à 1920 px de large (5280 px de haut, 19 images chacune). `planche.py` n'accepte pas `--colonnes` ni `--largeur` : ces options ont été lues comme des fichiers (lignes « ignoré 4 » et « ignoré 480 » dans les journaux), la mise en page par défaut a été utilisée.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe « needs review » (contraste) | 16 | 13 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| LCP bureau (ms) | 132 | 132 | 44 |
| LCP mobile (ms) | 2468 | 2300 | 256 |
| Élément LCP mobile | p | p | p |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Chargement bureau / mobile (ms) | 114 / 2085 | 90 / 1982 | n.d. |
| Hauteur bureau / mobile (px) | 6307 / 4660 | 4997 / 3889 | 900 / 844 |
| Débordement horizontal | aucun champ renvoyé | idem | idem |
| Éléments cachés (texte masqué) | 1 | 1 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : premier arrêt « Aller au contenu » | oui (12 arrêts) | oui (12 arrêts) | 3 arrêts |
| Survol : cibles / sans changement visuel | 7 / 5 | 6 / 4 | 2 / 2 |
| Mouvement réduit | moving = false | moving = false | moving = false |

Détail de la violation axe sur la 404 : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis), 2 nœuds.

Note sur le champ `skipLinkFirst` : il vaut `false` dans les trois rapports, alors que le premier arrêt clavier est bien le lien « Aller au contenu ». Le champ est à vérifier avant d'en tirer une conclusion.

## Audit (audit.mjs)

- 0 FAIL, 2 WARN :
  - site : no robots.txt
  - site : no sitemap
- 4 pages explorées (dont la 404), poids le plus lourd : /coulisses-de-namur/awwwards/ ~333 Ko (HTML 4, JS 61 gz, CSS 5 gz, polices 114, images 149).

Le build écrit pourtant `sitemap-index.xml` dans `dist/` ; le WARN indique l'absence d'un `sitemap` au chemin que l'audit contrôle.

## Journaux

Tous les journaux sont dans `/home/user/KYW-test-restaurant/.logs/` (`coulisses-de-namur-awwwards-revue1-*.log`).
