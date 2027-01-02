# QA revue 2 — le-mechoui / raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design.

Serveur : `dist` servi sur `http://127.0.0.1:4504/le-mechoui/raw-skills/` (PID 12175, arrêté).
Build : exit 0, 5 pages construites.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-mechoui/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`, crawl `le-mechoui-item`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/le-mechoui-item/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/le-mechoui-item/planche.png` |
| 404 (page manquante) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-revue2/404/planche.png` |

Rapports bruts : `report.json` dans chaque dossier.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrastes à revoir | 27 | 23 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 | 56 | 32 |
| LCP mobile (ms) | 1308 | 936 | 212 |
| LCP élément desktop / mobile | `img.scene__photo` / `img.scene__photo` | `h2#titre-vedette.vedette__titre` / idem | `p` / `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Texte caché (reduced motion) | 0 | 0 | 0 |

Notes : le LCP desktop vient d'un rendu logiciel headless (plancher, pas une mesure réelle). Le LCP mobile (4x CPU, 4G lente) est le chiffre de référence de l'outil.

## Audit (audit.mjs sur l'accueil)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap » (le build a pourtant créé `sitemap-index.xml` dans `sites/le-mechoui-raw-skills/dist`; l'audit n'a pas trouvé de sitemap à la racine servie).
- Poids de la page la plus lourde : ~221 KB, 4 HTML, 2 JS (gz), 6 CSS (gz), 60 polices, 150 images.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/le-mechoui-raw-skills-revue2-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/le-mechoui-raw-skills-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/le-mechoui-raw-skills-revue2-audit.log`
