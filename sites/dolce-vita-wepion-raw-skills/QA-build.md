# QA build — dolce-vita-wepion / raw-skills

Faits uniquement (mesures du run de capture et d'audit). Build : exit 0, 5 pages (dist/dolce-vita-wepion/raw-skills/).
Serveur local : port 4504, arrêté après capture.

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /dolce-vita-wepion/raw-skills/ | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/home/ | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/home/planche.png |
| Carte | /dolce-vita-wepion/raw-skills/carte/ | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/dolce-vita-wepion-item/ | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/dolce-vita-wepion-item/planche.png |
| 404 | /__shoot-missing-page-… | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/404/ | /home/user/KYW-test-restaurant/.shots-dolce-vita-wepion-raw-skills-build/404/planche.png |

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1 ; un `span` de même nature) |
| Axe contrastNeedsReview | 31 | 37 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 88 | 96 | 32 |
| LCP mobile (ms) | 868 | 1184 | 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (mobile) | 8 | 8 | 1 |
| Clavier : focus invisible | 0 | 1 (`input "INPUT"`) | 0 |
| Clavier : lien d'évitement en premier | non | non | non |

Exemples de cibles mobiles trop petites (accueil) : « Lire toute la carte » 147x22, « Horaires et accès » 144x22.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 4
  - /dolce-vita-wepion/raw-skills/infos/ : phrase répétée 2 fois « Chaussée de Dinant 1080 5100 Wépion (Namur) »
  - /dolce-vita-wepion/raw-skills/infos/ : phrase répétée 2 fois « Instagram (nouvel onglet) Facebook (nouvel onglet) »
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap-index.xml est pourtant généré dans dist/ au build)
- 4 pages explorées ; page la plus lourde : accueil, ~630 KB.

## Notes du rapport

- FPS desktop mesuré en headless sur GPU logiciel : plancher, pas une mesure matérielle.
- Mobile mesuré avec ralentissement CPU x4 et 4G lente.
