# QA revue 1 : humblet-avocats, portfolio (avocat-v1)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 18 pages construites (sortie dans `dist/humblet-avocats/portfolio/`).
Serveur de contrôle : `127.0.0.1:4501`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers de pages. L'audit a crawlé 17 pages.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/home/planche.png` |
| Matières (fiche) | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/humblet-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/humblet-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-revue1/404/planche.png` |

Les planches font 1920 x 5280 px, 19 images chacune. `planche.py` a signalé « ignoré » pour les valeurs `4` et `480` des options `--colonnes` et `--largeur`, qui ont été traitées comme des fichiers d'entrée. La planche a été produite malgré tout.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières (fiche) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations serious | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, contrastNeedsReview | 243 | 60 | 0 |
| LCP desktop | 80 ms (h1) | 108 ms (h1) | 52 ms (p) |
| LCP mobile | 880 ms | 880 ms | 216 ms |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,024 | 0,001 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Éléments hors champ (offenders, mobile) | 0 | 0 | 0 |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Arrêts clavier / bloqué | 12 / non | 12 / non | 3 / non |

Le champ `reduced.hiddenText` vaut 0 sur les trois pages.

## Audit (audit.mjs)

Résultat : **0 FAIL, 13 WARN**, sur 17 pages crawlées. Plus lourde : `/humblet-avocats/portfolio/contact/`, environ 415 Ko.

Avertissements :
- Phrase répétée 7 fois sur `/humblet-avocats/portfolio/` : « § 1 § 2 § 3 § 4 § 5 § 6 § 7 ».
- Phrase répétée 2 fois sur `/humblet-avocats/portfolio/` : « En cas de litige, nous assurons votre défense avec conviction ; nous f… ».
- Phrase répétée 2 fois sur `/humblet-avocats/portfolio/` : « La médiation est un mode amiable de résolution des conflits. ».
- Horaires répétés 2 fois, `/humblet-avocats/portfolio/` (4 variantes : 8 h 30 à 12 h 30 avec 14 h à 18 h / 17 h 30 / 16 h 30 / 16 h).
- Horaires répétés 2 fois, `/humblet-avocats/portfolio/contact/` (3 variantes, mêmes plages).
- Absence de `robots.txt` et de `sitemap` au niveau du site.

## Notes

- Le port 4501 était partagé avec d'autres runs concurrents (paermentier, citalex). Les résultats ci-dessus viennent du serveur qui servait ce `dist/`, lancé par cette session.
- Aucun fichier source modifié. Aucun commit.
