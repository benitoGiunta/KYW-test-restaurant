# QA revue 2 : gecko-thai, variante raw-skills

Build : `scripts/q.sh gecko-thai-raw-skills-revue2-build` : exit 0, 5 pages construites dans `dist/gecko-thai/raw-skills/`.
Serveur : `serve.mjs dist --port 4504`, arrêté après les captures.
Journaux : `.logs/gecko-thai-raw-skills-revue2-{build,shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/gecko-thai/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/home/planche.png` |
| Carte `/gecko-thai/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/gecko-thai-item/planche.png` |
| Page 404 (URL inexistante, test du shoot) | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-raw-skills-revue2/404/planche.png` |

Les planches font 1920 x 5280 px, 19 vignettes chacune (4 colonnes, 480 px de large).
L'audit a crawlé 4 pages, dont `/gecko-thai/raw-skills/infos/` qui n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast` x2, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contraste à vérifier | 21 | 16 | 0 |
| LCP desktop | 96 ms | 80 ms | 40 ms |
| LCP mobile (throttlé) | 892 ms | 940 ms | 216 ms |
| CLS desktop | 0 | 0,014 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Clavier : focus non visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| FPS défilement desktop / mobile | 60 / 61 | 60 / 60 | 60 / 61 |
| Mouvement réduit (texte caché / animé) | 0 / non | 0 / non | 0 / non |
| Cibles au survol sans changement | 0 | 1 (`masked` 1, `none` 1) | 2 (« la page d'accueil », « Réalisé par ») |

## Audit (audit.mjs)

- FAIL : 0
- WARN : 26 (décompte exact du journal)
  - 17 « sentence repeated 2x » sur `/carte/` ; 1 « repeated 3x » et 1 « repeated 4x » sur `/carte/` ; 3 « repeated 2x » sur l'accueil `/gecko-thai/raw-skills/`.
  - 1 sur `/carte/` : 35 tirets cadratins ou demi-cadratins dans le texte visible.
  - 1 sur `/infos/` : 21 tirets cadratins ou demi-cadratins dans le texte visible.
  - 2 sur le site : pas de `robots.txt`, pas de `sitemap`.
- Poids de la page la plus lourde (`/gecko-thai/raw-skills/`) : ~380 KB ; audit : images 337, polices 30 (unité non précisée par l'audit).
