# QA build : sushi-world-namur / awwwards

Source : `dist/sushi-world-namur/awwwards/` servi sur `http://127.0.0.1:4502/sushi-world-namur/awwwards/` (5 pages construites, 4 crawlées, 3 dossiers de captures).

Dossiers de captures et planches (chemins absolus) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sushi-world-namur/awwwards/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/home/planche.png` |
| Carte `/sushi-world-namur/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/sushi-world-namur-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-build/404/planche.png` |

Chaque dossier contient 13 captures desktop (`d-*.png`) et 6 captures mobile (`m-*.png`), et un `report.json`.

## Chiffres par page (source : report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe serious | 1 (color-contrast, 4 nœuds) | 1 (color-contrast, 2 nœuds) | 1 (color-contrast, 2 nœuds) |
| Nœuds à revoir (contraste) | 23 | 5 | 0 |
| CLS desktop / mobile | 0 / 0,009 | 0,015 / 0,002 | 0 / 0 |
| LCP desktop (ms) | 88 (`span.tranche`) | 60 (`h2#t-nouveaute.display`) | 28 (`p`) |
| LCP mobile (ms) | 2540 (`span.tranche`) | 988 (`p.page-tete__sous`) | 208 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 2 / 3 | 1 / 2 | 1 / 1 |
| FPS scroll desktop (pire trame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | oui (« body: focus left the page » en fin de parcours) |
| Survol sans changement | 0 | 1 (`La carte`) | 2 (`la page d'accueil`, `Réalisé par`) |

Violation axe : `color-contrast` sur les pages Accueil, Carte et 404. Exemples relevés : `#14090f` sur `#e6007e` (4,33:1, requis 4,5:1) pour les liens de navigation et les entrées de menu ; `#3d0a24` sur `#e6007e` (3,68:1) pour `.hero__sous` ; `#6b787d` sur `#fbfaf8` (4,36:1) pour le pied de page de la 404.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/sushi-world-namur/awwwards/` : phrase répétée 2 fois, « Croquez la vie à plein sushi ! »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Crawl : 4 pages, page la plus lourde `/sushi-world-namur/awwwards/` (~521 Ko ; html 5, JS 61 gz, CSS 6 gz, polices 79, images 371).

## Notes

- Le build a réussi (exit 0), 5 pages construites.
- Le serveur local (port 4502) a été arrêté après les captures.
- Rien n'a été modifié dans les fichiers source, aucun commit.
- Le journal de capture contient les sorties complètes : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-awwwards-build-shoot.log`.
