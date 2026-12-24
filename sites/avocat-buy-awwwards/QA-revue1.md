# QA revue1 — avocat-buy-awwwards (Julien Buy, avocat fiscaliste)

Rôle : captures · Version : avocat-v1 · Build : `node scripts/build-site.mjs sites/avocat-buy-awwwards` (exit 0, 7 pages construites, dist/avocat-buy/awwwards/)
Serveur local : `dist/` sur 127.0.0.1:4502 (arrêté après contrôle). Captures : 3 pages, 13 captures bureau + 6 mobile chacune.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-buy/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/home/planche.png` |
| Fiche matière `/avocat-buy/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/avocat-buy-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-revue1/summary.json`. Journaux : `.logs/avocat-buy-awwwards-revue1-*.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe « contrast needs review » | 15 | 38 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 104 | 100 | 32 |
| LCP mobile throttlé (ms) | 900 | 860 | 200 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / saut « skip link » en premier / bloqué | 0 / 0 / faux / faux | 0 / 0 / faux / faux | 0 / 0 / faux / faux |
| Survol (cibles réactives) | oui (ex. « Prendre rendez-vous » : soulignement, taille de fond) | oui (ex. « Julien Buy » : couleur) | oui (« la page d'accueil » : aucun changement) |
| Hauteur de page bureau / mobile (px) | 3017 / 3612 | 2820 / 3470 | 900 / 844 |
| Titre | « Droit fiscal à Namur \| Julien Buy, avocat fiscaliste » | « Matières \| Julien Buy, avocat fiscaliste » | — |

Notes :
- Le premier arrêt clavier de l'accueil et de la fiche est « Aller au contenu », mais le drapeau `skipLinkFirst` vaut faux sur les trois pages.
- FPS de défilement : 60 sur les pages testées (bureau et mobile, pire trame 17 ms). Mesure bureau faite en rendu logiciel, indicative.
- Le GL est désactivé (`glOn` faux) sur les trois pages. Animation d'inactivité : active sur la fiche matière seulement.

## Audit (audit.mjs)

- 6 pages explorées depuis la racine.
- Lignes FAIL : 0.
- Lignes WARN : 2 (« no robots.txt », « no sitemap »). Le build a bien produit `sitemap-index.xml` dans `sites/avocat-buy-awwwards/dist`, que l'audit ne détecte pas au chemin racine servi.
- Page la plus lourde : `/avocat-buy/awwwards/`, ~280 Ko ; HTML 3, JS 60 (gz), CSS 4 (gz), polices 84, images 129.
