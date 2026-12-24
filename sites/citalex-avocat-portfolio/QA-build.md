# QA build — citalex-avocat / portfolio (avocat-v1)

Faits uniquement, extraits des `report.json` de `shoot.mjs` et de la sortie de `audit.mjs`. Serveur local `dist/` sur le port 4501, chemin de base `/citalex-avocat/portfolio/`.

## Build

- `scripts/build-site.mjs sites/citalex-avocat-portfolio` : exit 0, 21 pages construites (journal `.logs/citalex-avocat-portfolio-build-build.log`).

## Captures et planches

Le crawl de `audit.mjs` a trouvé 20 pages, mais `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de captures (cf. `.shots-citalex-avocat-portfolio-build/summary.json`). Les 17 autres pages n'ont pas de capture dans ce run.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/portfolio/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/home/planche.png` |
| Matières `/citalex-avocat/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/citalex-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/citalex-avocat-item/planche.png` |
| 404 (chemin inexistant) | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-portfolio-build/404/planche.png` |

Chaque planche fait 1920 × 5280 px, 19 images (d-*, m-*), 4 colonnes de 480 px. `planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs des options sont lues comme fichiers, sans effet sur le résultat.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` (2 nœuds, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5 requis) |
| axe, à vérifier (contrastNeedsReview) | 203 | 71 | 0 |
| CLS bureau / mobile | 0 / 0,001 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 80 / 944 | 56 / 876 | 48 / 208 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Mouvement en mouvement réduit | non | non | non |
| Cibles tactiles trop petites (bureau) | 8 (§ 1 à § 7, 17×22 px) | 0 | 1 (lien d'accueil, 128×20) |
| Cibles tactiles trop petites (mobile) | 0 | 0 | 0 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 sur 8 | 1 sur 7 | 2 sur 2 |
| Animation au repos | non | non | non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 61 |

Source des FPS bureau : rendu logiciel headless, à prendre comme plancher.

Ordre de focus clavier, accueil : Aller au contenu, Dossier CITALEX, Matières, Avocats, Honoraires, Contact, téléphone, Prendre rendez-vous, puis § 1 à § 4. Le lien d'évitement est en premier, mais le rapport indique `skipLinkFirst: false` pour les trois pages : à vérifier.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 31 WARN** (journal complet : `.logs/citalex-avocat-portfolio-build-audit.log`). Crawl de 20 pages. Page la plus lourde : `/citalex-avocat/portfolio/avocats/`, ~315 Ko (html 3, JS 7 gz, CSS 5 gz, polices 142, images 158).

Décompte des WARN (grep du journal) :
- Phrase répétée « 10h30 à 12h00, 14h00 à 17h00 » : 1 occurrence par page sur 13 pages, plus 4 occurrences sur `/rendez-vous/`. Pages concernées : avocats/veronique-dancot, avocats/geraldine-ledoux, mentions, rendez-vous, et les pages matières (droit-civil, droit-commercial-societes, droit-des-biens, droit-de-la-construction, droit-familial, droit-immobilier-bail, droit-penal, administrations-provisoires, faillites, reglement-collectif-de-dettes, liquidation-de-societes).
- Phrase répétée 2 fois, « Durant les vacances scolaires, le cabinet travaille à bureau fermé les… » : `/rendez-vous/`.
- Titre de 71 caractères, au-delà de 70 : matières/droit-commercial-societes.
- Site : pas de `robots.txt`, pas de sitemap détecté par l'audit (le build génère `sitemap-index.xml`).

## Pièges

- `shoot.mjs --crawl` n'a capturé que 3 pages sur 20 crawlées.
- `planche.py` : options lues comme fichiers (sans effet sur le rendu).
- Sortie d'un `curl` brut refusée par le hook de sobriété : passer par `scripts/q.sh`.
