# QA revue 2 : coulisses-de-namur, variante legacy (phase test)

Build : `sites/coulisses-de-namur-legacy` → `dist/coulisses-de-namur/legacy/` (exit 0, 8 pages Astro).
Serveur local : `http://127.0.0.1:4503/coulisses-de-namur/legacy/` (arrêté après les captures).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/coulisses-de-namur/legacy/`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/home/planche.png` |
| Carte (`/carte/`, dossier `coulisses-de-namur-item`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/coulisses-de-namur-item/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/coulisses-de-namur-item/planche.png` |
| Page 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-coulisses-de-namur-legacy-revue2/404/planche.png` |

Le shoot a fait 3 dossiers de pages (accueil, carte, 404). L'audit a crawlé 7 pages (accueil, carte, menus, photos, take-away-noel, contact, etc.) ; seules 3 ont des captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 460 / 692 | 244 / 744 | 36 / 224 |
| CLS desktop / mobile | 0.032 / 0.044 | 0.018 / 0.005 | 0 / 0 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Petites cibles desktop / mobile | 4 / 0 | 3 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Cibles de survol testées | 7 | 5 | 2 |

Remarques du rapport : les FPS desktop tournent sans GPU réel (plancher, pas une mesure matérielle) ; les chiffres mobiles (4x ralentissement CPU, 4G lente) sont ceux qui comptent.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 69 WARN**.
- Les 16 WARN affichés dans la sortie sont tous `ttf/otf font shipped` (fontes non woff2) sur les pages menus, photos, take-away-noel et contact (4 polices par page). Les 53 autres WARN n'ont pas été vérifiés un par un ; le détail est dans `.logs/coulisses-de-namur-legacy-revue2-audit.log`.
- Poids de la page la plus lourde : `/coulisses-de-namur/legacy/photos/` (~578 Ko ; html 4, JS 1 gz, CSS 5 gz, fontes 244, images 325).

## Lignes FAIL

Aucune.
