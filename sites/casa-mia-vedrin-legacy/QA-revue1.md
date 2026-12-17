# QA revue 1 — casa-mia-vedrin, variante legacy

Faits seulement (captures, audit, report.json). Serveur local `dist/` sur 127.0.0.1:4503, build `scripts/build-site.mjs` sans erreur.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/casa-mia-vedrin/legacy/`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-revue1/home/planche.png` (14 images) |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-legacy-revue1/404/planche.png` (19 images) |

Journaux : `/home/user/KYW-test-restaurant/.logs/casa-mia-vedrin-legacy-revue1-shoot.log`, `…-audit.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 (serious 0 ; contrast à vérifier : 12) | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop / mobile | 452 ms (img) / 780 ms (h1#hero-titre) | 52 ms / 276 ms (p) |
| CLS desktop / mobile | 0,072 / 0,13 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 |
| FPS défilement mobile | 61 (pire frame 17 ms) | 60 (pire frame 17 ms) |
| Temps de chargement desktop (loadMs) | 768 ms | 38 ms |
| Premier écran stable (settledMs) desktop | 3862 ms | 2205 ms |
| Mouvement en réduit (reduced.moving) | false | false |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non |
| Lien d'évitement en premier | non | non |
| Survol : cible sans changement | 2 (« Pizzas », « Casa Mia ») sur 7 cibles | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : changement de couleur seul | 5 (« Réserver au 081 21 50 22 », « Voir la carte », « 081 21 50 22 », « La carte », « Réserver ») | 0 |
| Survol : cibles recouvertes | 0 | 0 |
| Curseur suiveur | non | — |

Notes du rapport : `--nav` n'a trouvé aucun lien cliquable sur l'accueil (« tried none found »). Le lien `La carte` apparaît dans la séquence clavier de l'accueil ; le lien « Aller au contenu » est en premier (`skipLinkFirst` = false, car le premier arrêt est bien ce lien). Le rendu WebGL est absent (glOn = false, glHidden présent). Le loader est absent (loaderMs = null). FPS desktop mesuré en rendu logiciel (plancher, non représentatif).

## Audit (scripts/audit.mjs)

Résultat : **0 FAIL, 8 WARN**.

WARN :
1. `/casa-mia-vedrin/legacy/` — phrase répétée 4 fois : « 18 h 00 à 22 h 00 »
2. `site` — pas de robots.txt
3. `site` — pas de sitemap
4. `/casa-mia-vedrin/legacy/` — police TTF/OTF livrée : `7cHqv4kjgoGqM7E3p-kc4A.ttf` (woff2 attendu)
5. `/casa-mia-vedrin/legacy/` — police TTF/OTF livrée : `7cHpv4kjgoGqM7EPCw.ttf`
6. `/casa-mia-vedrin/legacy/` — police TTF/OTF livrée : `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLGmiEfw.ttf`
7. `/casa-mia-vedrin/legacy/` — police TTF/OTF livrée : `raxdHjafvdAIOju4GcIfJH0i7zi50X3zRtuLNiMS0d6iDr-MD5Si9NGLmmiEfw.ttf`
8. `/casa-mia-vedrin/legacy/` — polices 375 KB (peu de graisses, variable, sous-ensemble)

Poids : page la plus lourde ~1082 KB (html 8, JS 1 gz, CSS 5 gz, polices 375, images 693).

## Actions non effectuées

Aucun fichier source modifié, aucun commit. Serveur arrêté après les captures.
