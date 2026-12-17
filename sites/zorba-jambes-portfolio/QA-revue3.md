# QA revue 3 : zorba-jambes / portfolio (faits)

Build : `scripts/q.sh zorba-jambes-portfolio-revue3-build` : exit 0, 7 pages, dist/zorba-jambes/portfolio/.
Serveur local : port 4501 (arrêté après contrôle). Captures : `shoot.mjs --crawl --nav`, exit 0.
Journaux : `.logs/zorba-jambes-portfolio-revue3-*.log`.

## Pages captures

Le dossier `zorba-jambes-item` contient en réalité `/zorba-jambes/portfolio/carte/`. Le dossier `404` contient une URL inexistante (`__shoot-missing-page-*`), pas une page du site.

| Dossier de captures | URL | Planche |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/home/` | `/zorba-jambes/portfolio/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/home/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/zorba-jambes-item/` | `/zorba-jambes/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/zorba-jambes-item/planche.png` |
| `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/404/` | URL inexistante | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-revue3/404/planche.png` |

Le crawl de l'audit a trouvé 6 pages (`/`, `/carte/`, `/histoire/`, `/terrasse/`, `/emporter/`, `/reservation/`). Le shoot n'a produit des captures que pour 2 pages du site plus la page 404.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 (URL inexistante) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « contrast needs review » | 23 | 13 | 0 |
| LCP desktop | 116 ms (`p.hero__slogan`) | 52 ms (`p.lead`) | 28 ms |
| LCP mobile | 1204 ms (`img`) | 1072 ms (`p.lead`) | 208 ms |
| CLS desktop | 0 | 0,01 | 0 |
| CLS mobile | 0,004 | 0 | 0 |
| Chargement load desktop / mobile | 104 ms / 2889 ms | 68 ms / 2074 ms | 15 ms / 396 ms |
| FPS scroll desktop / mobile (pire trame) | 59 (33 ms) / 60 (33 ms) | 60 (17 ms) / 60 (17 ms) | 60 (17 ms) / 60 (17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors gabarit (offenders) desktop / mobile | 0 / 0 | 0 / 0 | non relevé ici |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Titre H1 | « À table, à la grecque » | « La carte » | « Page introuvable » |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement premier | non (premier arrêt : « Aller au contenu ») | non (premier arrêt : « Aller au contenu ») | non |
| Mouvement en réduit : texte masqué / animation active | 0 / non | 0 / non | 0 / non |
| Survol (hover) | 5 | 5 | 5 |
| WebGL | non actif | non actif | non actif |

Remarque de l'outil : la mesure FPS desktop tourne en headless sur GPU logiciel ; la mesure mobile est faite à 4× de ralentissement CPU, slow 4G.

## Audit (audit.mjs)

- 6 pages crawlées ; page la plus lourde `/zorba-jambes/portfolio/` : ~708 Ko (HTML 7, JS 75 gz, CSS 7 gz, polices 69, images 550).
- **FAIL : 0.**
- **WARN : 14.**
  - 12 × « phrase répétée » : la phrase « Horaires du jour Midi et soir, fermé le mardi Avenue du Bourgmestre Je » (2 occurrences par page) et « 11:30 à 14:00, 18:00 à 22:00 » (6 à 12 occurrences par page), sur les 6 pages.
  - 1 × pas de `robots.txt` (site).
  - 1 × pas de `sitemap` (site). Le build a pourtant produit un `sitemap-index.xml` dans `sites/zorba-jambes-portfolio/dist`.

## Fichiers

Aucun fichier source modifié, aucun commit. Seuls ont été créés `QA-revue3.md` (ce fichier), les captures `.shots-zorba-jambes-portfolio-revue3/` et les journaux `.logs/`.
