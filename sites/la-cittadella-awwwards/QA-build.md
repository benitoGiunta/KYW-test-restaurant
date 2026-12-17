# QA build : la-cittadella / awwwards

Passe build, phase test. Faits seulement, extraits des `report.json` et de l'audit.

Build : `scripts/q.sh la-cittadella-awwwards-build-build` : exit 0, 5 pages, `dist/la-cittadella/awwwards/`.
Serveur de test : `dist` sur `http://127.0.0.1:4502/la-cittadella/awwwards/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/awwwards/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/home/planche.png` |
| Carte `/la-cittadella/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/la-cittadella-item/planche.png` |
| Page 404 (sonde du crawl) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-awwwards-build/404/planche.png` |

Le crawl a relevé 4 pages (dont la sonde 404). Le shoot en a sauvegardé 3. Une planche fait 1920 px de large (4 colonnes de 480 px). `planche.py` affiche « ignoré 4 » et « ignoré 480 » : ses valeurs `--colonnes` et `--largeur` sont lues comme des fichiers ignorés, sans effet sur le résultat.

Journaux : `.logs/la-cittadella-awwwards-build-shoot.log`, `.logs/la-cittadella-awwwards-build-audit.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| Axe contrastNeedsReview | 21 | 20 | 0 |
| LCP desktop (ms) | 116 (h1#hero-titre) | 56 (p.page-tete__intro) | 44 (p) |
| LCP mobile (ms) | 1120 (p.hero__accroche) | 992 (p.page-tete__intro) | 212 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 2 / 2 | 1 / 1 | 1 / 1 |
| FPS scroll desktop (headless, plancher) | 52 (pire trame 50 ms) | 57 (pire trame 33 ms) | 61 (pire trame 17 ms) |
| FPS scroll mobile (4x CPU) | 60 (pire trame 33 ms) | 60 (pire trame 17 ms) | 61 (pire trame 17 ms) |
| Chargement desktop / mobile (ms) | 123 / 1928 | 85 / 1799 | 27 / 406 |
| WebGL activé | non | non | non |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol sans changement | 1 (h-05 « La Cittadella ») | 1 (h-02 « La Cittadella ») | 2 (h-01 « la page d'accueil », h-02 « Réalisé par ») |
| Survol couvert / couleur seule | 0 / 0 | 1 / 0 | 0 / 0 |
| Mouvement en réduit (reduced-motion) | non | non | non |
| Texte masqué en réduit | 0 | 0 | 0 |

Remarque : l'accueil n'a aucune violation axe, mais 21 contrastes à vérifier (`contrastNeedsReview`). La page 404 est une sonde de crawl (`/__shoot-missing-page-…`), pas une page du site.

## Audit (audit.mjs)

- 4 pages crawlées, page la plus lourde `/la-cittadella/awwwards/` (~260 KB).
- **FAIL : 0**
- **WARN : 9** (détail dans `.logs/la-cittadella-awwwards-build-audit.log`)
