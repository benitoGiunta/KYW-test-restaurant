# QA revue 1 : le-felicien / raw-skills

Faits extraits des `report.json` de capture et du rapport d'audit. Aucune analyse de design.
Build : `sites/le-felicien-raw-skills` (5 pages construites), exit 0. Serveur statique `dist` sur le port 4504, arrêté après capture.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-felicien/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/home/planche.png` |
| Fiche carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/le-felicien-item/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/le-felicien-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-felicien-raw-skills-revue1/404/planche.png` |

Le crawl de l'audit a relevé 4 pages ; la capture en a photographié 3 (voir section audit).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte (`/carte/`) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 49 | 116 | 0 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop | 136 ms (`img.scene__photo`) | 84 ms (`img`) | 48 ms (`p`) |
| LCP mobile | 796 ms (`header.entete`) | 820 ms (`header.entete`) | 244 ms (`p`) |
| Débordement horizontal desktop | oui (offender : `img`) | non | non |
| Débordement horizontal mobile | non | non | non |
| Petites cibles tactiles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué (stuck) | non | non | non |
| Cibles de survol couvertes | 0 | 0 | non renseigné |

Parcours clavier, accueil : 12 arrêts, premier arrêt « Aller au contenu ». Parcours clavier, carte : 12 arrêts, sans anomalie. Parcours clavier, 404 : 2 arrêts puis sortie du body (« focus left the page »).

## Audit (`audit.mjs`, 4 pages crawlées)

Résultat : **0 FAIL, 10 WARN**.

WARN :
- `/le-felicien/raw-skills/` : 2 tirets cadratins/demi-cadratins dans le texte visible
- `/le-felicien/raw-skills/` : phrase répétée 2 fois « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) »
- `/le-felicien/raw-skills/carte/` : 2 tirets cadratins/demi-cadratins
- `/le-felicien/raw-skills/maison/` : meta description de 173 caractères (cible 50 à 160)
- `/le-felicien/raw-skills/maison/` : 2 tirets cadratins/demi-cadratins
- `/le-felicien/raw-skills/infos/` : 16 tirets cadratins/demi-cadratins
- `/le-felicien/raw-skills/infos/` : phrase répétée 2 fois « Avenue d'Ecolys 2 bte 3, 5020 Suarlée (Namur) »
- `/le-felicien/raw-skills/infos/` : phrase répétée 2 fois « Instagram (nouvel onglet) Facebook (nouvel onglet) »
- site : pas de robots.txt
- site : pas de sitemap

Poids de la page la plus lourde (accueil) : environ 441 Ko ; HTML 5, JS 1 (gz), CSS 3 (gz), polices 40, images 391.

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/le-felicien-raw-skills-revue1-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/le-felicien-raw-skills-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/le-felicien-raw-skills-revue1-audit.log`
