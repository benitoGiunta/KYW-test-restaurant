# QA revue 2 : les-grignoux / raw-skills

Faits extraits des report.json (shoot.mjs --crawl --nav) et de l'audit (audit.mjs). Aucune analyse de design.

Build : `node scripts/build-site.mjs sites/les-grignoux-raw-skills` exit 0 (5 pages, 64 images). Serveur local : dist sur le port 4504, arrêté après captures.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-grignoux/raw-skills/` | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/home/ | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/home/planche.png |
| La carte `/les-grignoux/raw-skills/carte/` | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/les-grignoux-item/ | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/les-grignoux-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/404/ | /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/404/planche.png |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/summary.json`.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1) |
| Contraste à vérifier (needs review) | 21 | 8 | 0 |
| CLS desktop | 0 | 0 | 0 |
| LCP desktop (ms) | 92 | 60 | 44 |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms) | 960 | 868 | 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte caché) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 61 | 61 / 60 |
| Load desktop / mobile (ms) | 46 / 950 | 47 / 861 | 27 / 405 |
| Clavier : focus invisible | aucun | aucun | aucun |
| Clavier : focus non visible | aucun | aucun | aucun |
| Clavier : lien d'évitement premier | non | non | non |
| Clavier : piège de focus | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

Remarque : les FPS desktop sont ceux d'un rendu headless logiciel (plancher, pas une mesure matérielle). Le FPS mobile et le LCP mobile sont les valeurs de référence du rapport.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 3
  - `/les-grignoux/raw-skills/infos/` : 14 tirets em/en dans le texte visible
  - site : pas de robots.txt
  - site : pas de sitemap

Lignes du journal : `/home/user/KYW-test-restaurant/.logs/les-grignoux-raw-skills-revue2-audit.log`.

## Planches

- Accueil : /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/home/planche.png (40 images)
- Carte : /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/les-grignoux-item/planche.png (38 images)
- 404 : /home/user/KYW-test-restaurant/.shots-les-grignoux-raw-skills-revue2/404/planche.png (28 images)
