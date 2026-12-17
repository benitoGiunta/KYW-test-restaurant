# QA build : zorba-jambes / portfolio (faits)

Build : `scripts/build-site.mjs sites/zorba-jambes-portfolio` exit 0 (7 pages, `dist/zorba-jambes/portfolio/`).
Serveur local : `serve.mjs dist --port 4501`, arrêté après contrôle.
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page seulement (le crawl de `shoot.mjs` n'a produit que ces 3 dossiers, alors que l'audit a parcouru 6 pages).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/zorba-jambes/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/home/planche.png` |
| Carte (`/zorba-jambes/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/zorba-jambes-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-portfolio-build/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 0 | 1 (color-contrast, `.formule__prix` #1f1a17 sur #e8483a, 4,44:1, seuil 4,5) | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1) |
| Axe, à vérifier (contrastNeedsReview) | 22 | 12 | 0 |
| LCP desktop (ms) | 68 (`p.hero__slogan`) | 48 (`p.lead`) | 32 (`p`) |
| LCP mobile (ms) | 2852 (`img`) | 1048 (`p.lead`) | 212 (`p`) |
| CLS desktop | 0,011 | 0,003 | 0 |
| CLS mobile | 0,006 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 (desktop : logiciel headless, plancher) | 60 / 60 | 60 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible tactile (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments cachés au mouvement réduit | 0 | 0 | 0 |
| Mouvement persistant (reduced.moving) | non | non | non |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 (liens du 404) |
| Survol changement couleur seule | 0 | 1 | 0 |
| Éléments recouverts au survol | 0 | 0 | 0 |
| Lien d'évitement en premier | non (1er arrêt : « Aller au contenu ») | non (1er arrêt : « Aller au contenu ») | non |

Note : le rapport remonte `skipLinkFirst: false` sur les trois pages, alors que le premier arrêt clavier de l'accueil et de la carte est « Aller au contenu ».

Arrêts clavier, accueil : lien d'évitement, logo, Accueil, Carte, La maison, Terrasse, À emporter, Contact, RÉSERVER, RÉSERVER UNE TABLE, VOIR LA CARTE, puis bouton du parasol décoratif.
Arrêts clavier, carte : identiques jusqu'à Contact, puis RÉSERVER, RÉSERVER UNE TABLE, téléphone (+32 81 30 31 98), Facebook.
Arrêts clavier, 404 : lien « la page d'accueil », « Réalisé par », puis sortie du focus hors de la page.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 14 WARN.
- WARN répétitions de phrase (sur les 6 pages parcourues) : « Horaires du jour Midi et soir, fermé le mardi Avenue du Bourgmestre Je » (2 fois, sur chaque page) et « 11:30 à 14:00, 18:00 à 22:00 » (6 à 12 fois selon la page). 12 WARN de ce type.
- WARN site : pas de `robots.txt`, pas de `sitemap` (le `sitemap-index.xml` est produit par le build dans `dist/`, mais l'audit ne le trouve pas à la racine du site servi).
- Pages parcourues : 6. Poids de la page la plus lourde : `/zorba-jambes/portfolio/`, environ 708 Ko (HTML 7, JS 75 gz, CSS 7 gz, polices 69, images 550).

## Anomalies relevées

1. Accueil et carte : 22 et 12 contrastes « à vérifier » (non tranchés par axe).
2. Carte : contraste insuffisant sur `.formule__prix` (4,44:1 pour 4,5:1 requis) ; survol avec changement de couleur seule (1 cible).
3. 404 : contraste insuffisant sur le pied de page KYW (`.kyw-footer__note` et un `span`, 4,36:1) ; cible tactile de 128x20 px (« la page d'accueil ») sous le seuil ; deux liens sans changement visible au survol.
4. Captures : crawl de `shoot.mjs` limité à 3 dossiers de page (accueil, carte, 404) alors que l'audit a parcouru 6 pages.
