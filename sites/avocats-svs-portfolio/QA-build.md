# QA build : avocats-svs / portfolio (passe build, avocat-v1)

Serveur local : `dist/` sur http://127.0.0.1:4501/ (arrêté après les captures).
Dossier de captures : `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-build/`
Journaux : `.logs/avocats-svs-portfolio-build-{build,shoot,audit}.log`

Build : exit 0, 14 pages construites, sortie `dist/avocats-svs/portfolio/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/avocats-svs/portfolio/` (accueil) | `.shots-avocats-svs-portfolio-build/home/` | `.shots-avocats-svs-portfolio-build/home/planche.png` |
| `/avocats-svs/portfolio/avocats/` | `.shots-avocats-svs-portfolio-build/avocats-svs-item/` | `.shots-avocats-svs-portfolio-build/avocats-svs-item/planche.png` |
| page 404 | `.shots-avocats-svs-portfolio-build/404/` | `.shots-avocats-svs-portfolio-build/404/planche.png` |

Le shoot n'a couvert que ces 3 pages (summary.json, sans erreur de capture). L'audit a crawlé 13 pages.

## Chiffres par page (report.json)

| Indicateur | Accueil | Avocats | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (contrast à vérifier : 12) | 0 (contrast à vérifier : 5) | 1 sérieuse : color-contrast, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 64 ms | 60 ms | 28 ms |
| CLS desktop | 0,006 | 0 | 0 |
| LCP mobile | 956 ms | 892 ms | 240 ms |
| CLS mobile | 0,188 | 0,002 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 : « la page d'accueil » 128x20 (desktop et mobile) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 61 | 61 / 60 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement (noHoverChange) | 2 (voir `hover.noHoverChange` dans report.json) | non relevé en détail | 2 : « la page d'accueil », « Réalisé par » |
| Mouvement réduit : texte masqué / animation | 0 / non | 0 / non | 0 / non |

Note : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  - `/avocats-svs/portfolio/` : phrase répétée 7 fois « Appeler le 081 22 33 26 Lire la matière »
  - `/avocats-svs/portfolio/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  - `/avocats-svs/portfolio/contact/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  - `/avocats-svs/portfolio/rendez-vous/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap-index.xml est pourtant généré par le build : vérifier la sortie servie)
- Crawl : 13 pages. Page la plus lourde : `/avocats-svs/portfolio/`, environ 199 Ko (HTML 4, JS 62 gz, CSS 6 gz, polices 117, images 11).
