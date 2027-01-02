# QA revue 1 — li-micougni / raw-skills

Faits mesurés, sans analyse de design. Source : `.shots-li-micougni-raw-skills-revue1/<page>/report.json`, audit `scripts/q.sh` journal `.logs/li-micougni-raw-skills-revue1-audit.log`.
Serveur local : `dist/` sur 127.0.0.1:4504 (arrêté après la mesure). Build : exit 0, 5 pages construites.

## Pages

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/li-micougni/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/home/planche.png` |
| La carte `/li-micougni/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/li-micougni-item/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/li-micougni-item/planche.png` |
| Page inexistante (témoin 404) | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-revue1/404/planche.png` |

Crawl : 4 pages trouvées, 3 capturées (log `shoot`, ligne « 3 pages shot »).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe violations | 0 (31 contrastNeedsReview) | 0 (31 contrastNeedsReview) | 1 (serious, color-contrast, 2 nœuds) |
| LCP desktop (ms) / élément | 140 / img | 80 / h1 | 32 / p |
| LCP mobile (ms) / élément | 976 / img | 972 / h1 | 236 / p |
| CLS desktop / mobile | 0 / 0 | 0.001 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés WebGL (glHidden) desktop | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Scroll FPS desktop (headless) / mobile | 61 / 61 | 61 / 61 | 60 / 60 |
| Chargement (ms) desktop / mobile | 80 / 2620 | 57 / 1219 | 20 / 412 |

Page la plus lourde (audit) : `/li-micougni/raw-skills/carte/`, ~1122 KB ; HTML 7, JS 1 (gz), CSS 6 (gz), fonts 39, images 1069.

## Audit (scripts/audit.mjs)

- FAIL : aucun.
- WARN (2) :
  - site : no robots.txt
  - site : no sitemap (le build a pourtant produit `sitemap-index.xml` dans `dist`, log build)
- Total : 0 FAIL, 2 WARN.

## Notes

- Le FPS desktop est mesuré en headless sur GPU logiciel : plancher, pas mesure réelle (note du rapport).
- Le mobile est à 4x de ralentissement CPU, slow 4G.
