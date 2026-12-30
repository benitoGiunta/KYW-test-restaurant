# QA revue 1 : brasserie-francois / raw-skills

Build : `scripts/q.sh brasserie-francois-raw-skills-revue1-build` (exit 0, 5 pages construites, `dist/brasserie-francois/raw-skills/`).
Serveur de test : `dist/` sur 127.0.0.1:4504 (arrêté après les captures).
Captures : `.shots-brasserie-francois-raw-skills-revue1/` (`shoot.mjs --crawl --nav`, 3 pages capturées).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-francois/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/home/planche.png` |
| La carte `/brasserie-francois/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/brasserie-francois-item/planche.png` |
| Page introuvable (404, `/__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/404/planche.png` |

Résumé agrégé : `/home/user/KYW-test-restaurant/.shots-brasserie-francois-raw-skills-revue1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| LCP desktop (ms) | 1104 (`img.anneau__img`) | 80 (`p.chapeau`) | 36 (`p`) |
| LCP mobile (ms, 4x CPU, 4G lente) | 1164 (`img.anneau__img`) | 872 (`p.chapeau`) | 228 (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile (pire image ms) | 61 (17) / 60 (17) | 60 (17) / 60 (17) | 61 (17) / 61 (17) |
| Stabilisation du premier écran desktop / mobile (ms) | 2630 / 3397 | 2339 / 3025 | 2156 / 2375 |
| Éléments cachés (GL, texte masqué en reduced motion) | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments en mouvement en reduced motion | non | non | non |
| Cibles tactiles petites (desktop / mobile) | 4 / 4 | 4 / 4 | 1 / 1 |
| Axe : violations serious | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| Axe : contraste à vérifier (needs review) | 29 | 43 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier bloqué / invisible | non / 0 | non / 0 | non / 0 |
| Arrêts clavier (tabulations) | 12 | 12 | 3 |
| Survol sans changement visuel | aucun | aucun | 2 liens (« la page d'accueil », « Réalisé par ») |
| Survol couvert par un autre élément | 0 | 0 | 0 |

Détail utile :
- 404, violation `color-contrast` : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- Accueil, cibles petites : « Place Saint-Aubain, 3 » (271x20), « 081 22 11 23 90 » (90x20), et deux autres.
- Accueil, premier arrêt clavier : « Aller au contenu » (lien d'évitement), puis « Brasserie François, accueil ».
- Fréquence des mesures desktop : rendu logiciel headless, valeur plancher seulement.

## Audit (audit.mjs)

- FAIL : aucun (0 FAIL).
- WARN (2) :
  - `site` : no robots.txt
  - `site` : no sitemap
- Résumé de l'audit : 4 pages explorées (`/brasserie-francois/raw-skills/`), page la plus lourde ~406 KB ; html 5, JS 1 (gz), CSS 7 (gz), polices 45, images 348.
- Journal : `/home/user/KYW-test-restaurant/.logs/brasserie-francois-raw-skills-revue1-audit.log`.

Note : le build a créé `sitemap-index.xml` (`sites/brasserie-francois-raw-skills/dist`) ; l'audit signale quand même l'absence de sitemap.
