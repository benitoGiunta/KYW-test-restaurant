# QA revue 2 : bayti · raw-skills

Build : `sites/bayti-raw-skills` → `dist/bayti/raw-skills/` (exit 0, 5 pages, 983 ms).
Serveur local : `dist` sur `http://127.0.0.1:4504/` (arrêté après les captures).
Faits uniquement, sans analyse de design.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bayti/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/home/planche.png` (1920×5280, 4 colonnes × 480 px, 19 images) |
| Carte `/bayti/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/bayti-item/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/bayti-item/planche.png` (1920×5280, 19 images) |
| 404 | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bayti-raw-skills-revue2/404/planche.png` (1920×5280, 19 images) |

Les maisons et infos (`/maison/`, `/infos/`) sont listées par le crawl de l'audit mais n'ont pas de dossier de captures (le shoot n'a capturé que 3 pages).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (serious) |
| Axe : contraste à vérifier | 59 | 50 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 120 / 844 | 140 / 888 | 48 / 228 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animation active | 0 / non | 0 / non | 0 / non |
| FPS défilement desktop (fps / pire trame ms) | 60 / 17 | 60 / 17 | 61 / 17 |
| FPS défilement mobile (fps / pire trame ms) | 61 / 17 | 60 / 17 | 61 / 17 |

Note du rapport : FPS desktop mesurés en headless (GPU logiciel), donc un plancher ; mobile mesuré à 4× de ralentissement CPU sur 4G lente.

Violation axe relevée sur la 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

## Audit (audit.mjs sur la racine)

Crawl : 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`), poids le plus lourd `/` : ~1154 Ko.

- **0 FAIL**, **6 WARN**.
- WARN tirets cadratins/demi-cadratins dans le texte visible : `/` (5), `/carte/` (5), `/maison/` (2), `/infos/` (12).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Journal : `/home/user/KYW-test-restaurant/.logs/bayti-raw-skills-revue2-audit.log`.
