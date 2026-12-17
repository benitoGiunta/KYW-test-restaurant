# QA build : le-myconos / awwwards

Serveur local : `dist/` sur http://127.0.0.1:4502 (arrêté après contrôle). Build : `scripts/build-site.mjs`, exit 0, 5 pages construites en 1,74 s.

Captures : `.shots-le-myconos-awwwards-build/` (`summary.json`, un dossier par page, `report.json` dans chacun).
Planches-contact (19 vignettes chacune, 1920 x 5280 px) :
- `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-build/home/planche.png`
- `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-build/le-myconos-item/planche.png` (URL `/carte/`)
- `/home/user/KYW-test-restaurant/.shots-le-myconos-awwwards-build/404/planche.png`

Note : `planche.py` n'accepte pas `--colonnes` ni `--largeur` (ces options sont lues comme fichiers, « ignoré »), la planche est sortie avec sa mise en page par défaut.
Note : la capture couvre 3 pages (accueil, carte, 404). La page `/reservation/`, relevée par l'audit, n'a pas été capturée par `shoot.mjs --crawl --nav`.

## Chiffres par page

| Mesure | Accueil `/` | Carte `/carte/` | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 règle : `color-contrast`, 2 nœuds (gravité serious) |
| axe serious | 0 | 0 | 1 |
| axe « contrast needs review » | 42 | 224 | 0 |
| LCP desktop | 72 ms | 136 ms | 68 ms |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (throttlé) | 1276 ms | 1144 ms | 248 ms |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| FPS scroll desktop / mobile | 60 / 59 | 60 / 60 | 60 / 60 |
| Cibles tactiles < 24 px desktop / mobile | 6 / 7 | 6 / 7 | 1 / 1 |
| Texte masqué (réduction de mouvement) | 0 | 0 | 0 |
| Mouvement en réduction de mouvement | non | non | non |
| Tabulations clavier (arrêts) | 12 | 12 | 3 |
| Focus non visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 (`la page d'accueil`, `Réalisé par`) |
| Réaction au survol | moves 4, pixels 3 | moves 7 | none 2 |
| H1 | « LE MYCONOS » | « LA CARTE » | « Page introuvable » |

Violation 404 : `.kyw-footer__note`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1 (2 nœuds).

Chiffres 404 : fond, cibles et LCP relevés sur la page de repli. Le contrôle de survol ne relève aucune réaction sur les deux liens.

## Audit (`audit.mjs`)

- Pages crawlées : 4 (`/`, `/carte/`, `/reservation/`, 404).
- FAIL : 0
- WARN : 5
  - `/le-myconos/awwwards/` : phrase répétée 2 fois, « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
  - `/le-myconos/awwwards/carte/` : phrase répétée 2 fois, « Spécialités du chef : poissons et crustacés »
  - `/le-myconos/awwwards/reservation/` : phrase répétée 2 fois, « Fermé les 23, 24, 25, 30 et 31 décembre et le 1er janvier 2027. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Poids de la page la plus lourde : ~527 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 61, images 395).

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU, en 4G lente.
