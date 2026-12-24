# QA build : paermentier-avocate-portfolio (passe build, avocat-v1)

Site : `sites/paermentier-avocate-portfolio/` · build : `dist/paermentier-avocate/portfolio/` · serveur local port 4501 (arrêté après contrôle).
Build : exit 0, 12 pages construites (sitemap-index.xml généré).
Captures : 3 pages photographiées (crawl de 11 pages, `--nav`). Dossiers et planches :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/paermentier-avocate/portfolio/` | `.shots-paermentier-avocate-portfolio-build/home/` | `.shots-paermentier-avocate-portfolio-build/home/planche.png` |
| Les avocates `/paermentier-avocate/portfolio/avocats/` | `.shots-paermentier-avocate-portfolio-build/paermentier-avocate-item/` | `.shots-paermentier-avocate-portfolio-build/paermentier-avocate-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `.shots-paermentier-avocate-portfolio-build/404/` | `.shots-paermentier-avocate-portfolio-build/404/planche.png` |

Journaux : `.logs/paermentier-avocate-portfolio-build-{build,shoot,audit}.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Les avocates | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 : `color-contrast` (serious, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 5 | 0 |
| LCP desktop / mobile (ms) | 52 / 880 | 56 / 876 | 32 / 204 |
| CLS desktop / mobile | 0,008 / 0,004 | 0 / 0,161 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (texte réduit-mouvement) | 1 | 1 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement / couleur seule / recouvert | 1 / 2 / 1 | 1 / 1 / 0 | 2 / 0 / 0 |
| Chargement / stabilisation desktop (ms) | 2205 (load 68) | 2181 | 2121 |
| Stabilisation mobile (ms) | 3858 | 3999 | 2327 |
| H1 | « Christine Paermentier & Aline Comps » | « Deux avocates » | « Page introuvable » |

Notes du rapport : les FPS desktop sont ceux d'un GPU logiciel headless (plancher, pas une mesure réelle) ; les mesures mobiles (throttling 4x CPU, 4G lente) sont celles qui comptent.

Détail survol accueil : `noHoverChange` sur « Christine Paermentier & Aline Comps » (h-04) ; `colorOnly` sur « & Cabinet » (h-02) et « Droit civil » (h-03).
Détail clavier accueil : 12 arrêts, premier arrêt « Aller au contenu ».

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 3 WARN**. 11 pages crawlées ; page la plus lourde ~198 Ko (HTML 4, JS 62 Ko gz, CSS 5 Ko gz, polices 117, images 11).

- WARN `/paermentier-avocate/portfolio/matieres/reglement-collectif-de-dettes/` : titre de 71 caractères (limite 70).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml` ; le contrôle de l'audit ne le détecte pas).
