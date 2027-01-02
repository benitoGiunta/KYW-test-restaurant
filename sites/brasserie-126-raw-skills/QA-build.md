# QA build : brasserie-126 / raw-skills (passe build, phase test)

Faits mesurés, sans analyse de design.

## Build

- `scripts/build-site.mjs sites/brasserie-126-raw-skills` : exit 0, 5 pages construites, sitemap-index créé.
- Sortie : `dist/brasserie-126/raw-skills/`.
- Journal : `.logs/brasserie-126-raw-skills-build-build.log`.

## Captures et planches

Dossiers de captures (`report.json` dans chacun) et planches-contact (`planche.png`, 4 colonnes, 480 px) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-126/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/home/planche.png` |
| La maison `/brasserie-126/raw-skills/maison/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/brasserie-126-item/planche.png` |
| Page 404 (crawl, URL volontairement absente) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/404/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | La maison | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (`label-content-name-mismatch`, serious, `.entete__marque`) | 1 (idem) | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 29 | 21 | 0 |
| Bureau : CLS / LCP / chargement | 0 / 76 ms / 61 ms | 0 / 60 ms / 30 ms | 0 / 36 ms / 22 ms |
| Mobile : CLS / LCP / chargement | 0 / 792 ms / 970 ms | 0 / 716 ms / 891 ms | 0 / 252 ms / 426 ms |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments débordants (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés gl (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement premier | non | non | non |

Remarque : sur la page 404, le lien d'évitement et l'ordre de tabulation n'ont pas été relevés au même titre que sur les deux autres pages (page d'erreur volontaire du crawl).

## Audit (`audit.mjs`)

Journal : `.logs/brasserie-126-raw-skills-build-audit.log`.

- Lignes FAIL : aucune.
- Total : 0 FAIL, 5 WARN.
- WARN :
  1. `/brasserie-126/raw-skills/` : meta description de 186 caractères (cible 50 à 160).
  2. `/brasserie-126/raw-skills/` : phrase répétée 2 fois, « Du mardi au samedi, midi et soir ; le dimanche midi ; fermé le lundi. »
  3. `/brasserie-126/raw-skills/infos/` : 11 tirets cadratin ou demi-cadratin dans le texte visible.
  4. Site : pas de `robots.txt`.
  5. Site : pas de `sitemap`.

## Serveur

Serveur statique sur le port 4504 (PID 9074), arrêté en fin de passe.
