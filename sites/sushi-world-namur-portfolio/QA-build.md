# QA build : sushi-world-namur, variante portfolio

Base : `dist/sushi-world-namur/portfolio/` servi sur `http://127.0.0.1:4501/sushi-world-namur/portfolio/` (serveur arrêté après les captures).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/sushi-world-namur/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/home/planche.png` |
| Carte (`/sushi-world-namur/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/sushi-world-namur-item/planche.png` |
| Page 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-build/404/planche.png` |

Remarque : l'audit a parcouru 5 pages, la capture en a enregistré 3 (accueil, carte, 404). Les pages `livraison`, `maison` et `reservation` ne sont pas dans les dossiers de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 1 / 1 | 1 / 1 | 1 / 1 |
| Règle en violation | color-contrast | color-contrast | color-contrast |
| Contrastes à vérifier (needs review) | 5 | 0 | 0 |
| LCP bureau (ms) | 120 | 60 | 28 |
| LCP mobile (ms) | 1072 | 1008 | 212 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement bureau / mobile (ms) | 148 / 2828 | 83 / 2489 | 158 / 403 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 61 | 60 / 61 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué au clavier | non | non | non |
| Changement au survol absent | 1 (lien « Accueil ») | 1 (lien « Nouveauté ») | 2 (liens « la page d'accueil », « Réalisé par ») |
| Survol uniquement par la couleur | 3 (« Menu », logo, « Réserver ») | 2 (logo, « Réserver ») | 0 |
| Mouvement en mouvement réduit / texte caché | non / 0 | non / 0 | non / 0 |

## Détail des violations axe

- Accueil : `p:nth-child(3) > .muted` (#4a4a46 sur #0b0b0b, 2,21:1, seuil 4,5:1), 1 nœud.
- Carte : même nœud et même ratio que l'accueil, 1 nœud.
- 404 : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1), 2 nœuds.

## Cibles tactiles trop petites (404)

Une cible par viewport (bureau et mobile) ; le détail est dans `report.json` (`desktop.smallTargets`, `mobile.smallTargets`).

## Audit (`audit.mjs`, 5 pages parcourues)

- FAIL : 0
- WARN : 4
  - Accueil : phrase répétée 2 fois « Croquez la vie à plein sushi ! »
  - Carte : phrase répétée 4 fois « Plateau de la carte (voir catégorie Les plateaux) »
  - Site : pas de `robots.txt`
  - Site : pas de `sitemap`
- Poids de la page la plus lourde (accueil) : environ 726 Ko ; HTML 5, JS 61 (gz), CSS 6 (gz), polices 56, images 598.

## Journaux

Journaux complets dans `/home/user/KYW-test-restaurant/.logs/` : `sushi-world-namur-portfolio-build-build.log`, `sushi-world-namur-portfolio-build-shoot.log`, `sushi-world-namur-portfolio-build-audit.log`, `sushi-world-namur-portfolio-build-plan-*.log`.
