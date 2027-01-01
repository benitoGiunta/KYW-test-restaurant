# QA build : grill-des-amis / raw-skills

Passe build, phase test. Faits extraits des `report.json` (captures et audit), sans analyse de design.

## Build

- `scripts/q.sh grill-des-amis-raw-skills-build-build node scripts/build-site.mjs sites/grill-des-amis-raw-skills` : exit 0, 5 pages construites (journal `/home/user/KYW-test-restaurant/.logs/grill-des-amis-raw-skills-build-build.log`).
- Serveur de prévisualisation sur le port 4504 (`dist`), arrêté après les captures.

## Captures et planches

| Page (dossier) | URL | Captures | Planche |
|---|---|---|---|
| accueil | `/grill-des-amis/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/home/` (13 d-*, 6 m-*, h-*, k-*, report.json) | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/home/planche.png` |
| carte (dossier `grill-des-amis-item`) | `/grill-des-amis/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/grill-des-amis-item/` (13 d-*, 6 m-*, report.json) | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/grill-des-amis-item/planche.png` |
| 404 (sonde de page absente) | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/404/` (13 d-*, 6 m-*, report.json) | `/home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-build/404/planche.png` |

Le crawl (`shoot.mjs --crawl --nav`) a listé 4 pages ; le dossier de captures n'a été créé que pour 3 entrées (accueil, carte, 404). Maison et infos sont présentes dans l'audit mais sans dossier de captures.

## Chiffres par page (report.json)

| Indicateur | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 1 (pageerror : « Transition was aborted because of invalid state. ViewTransition opt-in disabled », desktop) | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; contrast à vérifier : 19) | 0 (contrast à vérifier : 5) | 1 : `color-contrast`, impact serious (contrast à vérifier : 0) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 128 / 936 | 108 / 936 | 48 / 228 |
| Load desktop / mobile (ms) | 57 / 1355 | 66 / 1299 | 30 / 396 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cibles petites desktop / mobile | 5 / 5 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile (pire trame ms mobile) | 61 / 61 (17) | 60 / 60 (17) | 60 / 61 (17) |
| Éléments cachés (reduced-motion, texte masqué) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier / bloqué | 0 / 0 / non / non | 0 / 0 / non / non | 0 / 0 / non / non |
| Survol : colorOnly / covered / sans changement | 1 / 0 / 1 | 0 / 0 / 1 | 0 / 0 / 2 |

Détails utiles :
- Cibles petites accueil (desktop) : « APPELER LE 081 61 72 60 » 194x20 ; « DE LA PIÈCE BRUTE À L'AS » 269x20. Survol colorOnly accueil : `h-02 a "Appeler le 081 61 72 60"`.
- Cibles petites carte : 0 en desktop et mobile.
- Les FPS desktop sont mesurés en headless sur GPU logiciel ; le report les indique comme plancher, non comme mesure réelle.
- Les LCP mobile sont mesurés en ralentissement CPU x4 et 4G lente (voir note du report).
- LCP element accueil desktop et mobile : `img`.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 12

Liste des WARN :
- accueil : `missing twitter:card` ; 4 tirets em/en dans le texte visible ; phrase répétée 2x : « · 12 h–14 h et 18 h–21 h 30 »
- carte : `missing twitter:card` ; 2 tirets em/en
- maison : `missing twitter:card` ; 2 tirets em/en
- infos : `missing twitter:card` ; 2 tirets em/en ; phrase répétée 2x : « Lundi, jeudi, vendredi et samedi : de 12 h à 14 h et de 18 h à 21 h 30 »
- site : pas de `robots.txt` ; pas de `sitemap`

Poids de la page la plus lourde : `/grill-des-amis/raw-skills/maison/`, environ 496 KB (images 454 KB).
