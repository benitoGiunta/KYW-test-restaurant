# QA build : pizzeria-treviglio, variante awwwards

Build : `scripts/build-site.mjs sites/pizzeria-treviglio-awwwards` : exit 0, 5 pages construites, sitemap créé.
Serveur local (port 4502) : arrêté après les captures.
Première tentative de capture faite avant que le serveur réponde (ERR_CONNECTION_REFUSED) ; captures refaites sur serveur actif, seules celles-ci sont retenues.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-treviglio/awwwards/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/home/planche.png` |
| Carte `/pizzeria-treviglio/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/pizzeria-treviglio-item/planche.png` |
| 404 (sonde) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/404/planche.png` |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-awwwards-build/summary.json`.
L'audit a crawlé 4 pages ; la capture en a produit 3 dossiers (accueil, carte, 404).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (`color-contrast`, serious ; 184 nœuds) | 1 (`color-contrast`, serious ; 537 nœuds) | 1 (`color-contrast`, serious ; 243 nœuds) |
| Contrastes à vérifier | 8 | 3 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 76 (h1) | 56 (h1) | 36 (p) |
| LCP mobile, throttled (ms) | 992 (h1) | 956 (h1) | 236 (p) |
| Débordement horizontal bureau | oui (éléments svg, text, textpath) | non | non |
| Débordement horizontal mobile | non | non | non |
| Éléments de cible petits | 6 (liens téléphone, plan, réseaux, email, 17 px de haut) | idem | 1 (lien accueil, 20 px) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : cibles primaires | 7 (réaction pixels) | au moins 4 vues (couleur, aucune, déplacement) | 2 (aucun changement) |
| FPS défilement bureau | 60 (pire trame 17 ms) | 60 (pire trame 17 ms) | 61 |
| Titre | « Pizzeria Treviglio, pizzas au feu de bois à Flawinne » | « La carte | Pizzeria Treviglio » | « Page introuvable · KYW » |

Hauteur de page bureau : accueil 5191 px ; carte 7929 px ; 404 900 px.
Hauteur de page mobile : accueil 4988 px ; carte 10298 px ; 404 844 px.

## Audit (audit.mjs)

- Lignes FAIL : aucune (0 FAIL).
- Lignes WARN : 2, toutes au niveau du site : « no robots.txt », « no sitemap ».
- Poids de la page la plus lourde (carte) : environ 214 Ko ; HTML 7, JS 61 (gz), CSS 5 (gz), polices 64, images 77.
