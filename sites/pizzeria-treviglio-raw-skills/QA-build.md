# QA build : pizzeria-treviglio / raw-skills

Faits seulement. Source : journaux `.logs/pizzeria-treviglio-raw-skills-build-*.log`, `report.json` de chaque dossier de captures.
Serveur de test : `dist` sur port 4504, URL `http://127.0.0.1:4504/pizzeria-treviglio/raw-skills/` (arrêté ensuite).

## Build

- `scripts/build-site.mjs` : exit 0, 5 pages construites en 811 ms. Sitemap créé.

## Pages captées

Dossiers dans `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-build/`. Chaque dossier contient `planche.png` et `report.json`.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-pizzeria-treviglio-raw-skills-build/home/` | `.shots-pizzeria-treviglio-raw-skills-build/home/planche.png` |
| Carte (`/carte/`) | `.shots-pizzeria-treviglio-raw-skills-build/pizzeria-treviglio-item/` | `.shots-pizzeria-treviglio-raw-skills-build/pizzeria-treviglio-item/planche.png` |
| Page 404 sonde (`/__shoot-missing-page-*`) | `.shots-pizzeria-treviglio-raw-skills-build/404/` | `.shots-pizzeria-treviglio-raw-skills-build/404/planche.png` |

Note : le dossier `404` est une sonde de page absente, pas une page du site.
Le `--crawl` n'a trouvé que 3 pages de la même arborescence dans le dossier de captures ; l'audit en a crawlé 4 (accueil, carte, four, infos).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 sonde |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 40 | 123 | 0 |
| LCP desktop (ms) | 72 | 64 | 32 |
| LCP mobile (ms) | 924 | 864 | 212 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop (min. worst frame) | 61 (17 ms) | 61 (17 ms) | 60 (17 ms) |
| FPS scroll mobile | 61 (17 ms) | 61 (17 ms) | 61 (17 ms) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop (nb) | 8 | 8 | 1 |
| Cibles tactiles trop petites mobile (nb) | 8 | 8 | 1 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | oui | oui | oui |
| Focus bloqué (clavier) | non | oui (9 arrêts) | non |
| Survol : couleur seule / recouvert / sans changement | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 2 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |

Cibles tactiles trop petites : accueil et carte, 8 liens chacun (ex. « Accueil » 53x19, « La carte » 57x19, « Facebook (nouvel onglet) » 87x19). Sur la sonde 404 : « la page d'accueil » 128x20.
Survol sans changement sur la sonde 404 : « la page d'accueil » et « Réalisé par ».

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 7 WARN.

- WARN accueil : 4 tirets em/en dans le texte visible.
- WARN carte : 2 tirets em/en.
- WARN four : 2 tirets em/en.
- WARN infos : 14 tirets em/en.
- WARN infos : phrase répétée 2 fois « Rue Georges Emmanuel 3, 5020 Flawinne (Namur) ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le sitemap est pourtant généré au build, voir ci-dessus ; à vérifier au déploiement).
